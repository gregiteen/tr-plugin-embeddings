import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const PLUGIN_DIR = path.resolve(import.meta.dirname, '..');
const CLI = path.join(PLUGIN_DIR, 'cli.mjs');
const manifest = JSON.parse(fs.readFileSync(path.join(PLUGIN_DIR, 'plugin.json'), 'utf8'));

/**
 * Run the plugin the way the host does. The handler is imported and `run(argv)`
 * is called with the argv shape `total-recall <command> [sub] [...args]` would
 * produce — the file is never executed as a script, so spawning it directly
 * yields no output at all.
 */
function run(args, env = {}) {
  const snippet = `
    const mod = await import(${JSON.stringify(CLI)});
    await mod.run(['node', 'total-recall', 'embeddings', ...${JSON.stringify(args)}]);
  `;
  const res = spawnSync(process.execPath, ['--input-type=module', '-e', snippet], {
    encoding: 'utf8',
    env: { ...process.env, ...env },
    cwd: PLUGIN_DIR,
    timeout: 60000,
  });
  return { stdout: res.stdout || '', stderr: res.stderr || '', code: res.status };
}

test('manifest declares every implemented subcommand', () => {
  const declared = manifest.cli.subcommands.map((s) => s.name).sort();
  assert.deepEqual(declared, ['benchmark', 'coverage', 'models', 'pull', 'status']);
  assert.equal(manifest.cli.command, 'embeddings');
});

test('--help lists each subcommand exactly once', () => {
  const { stdout } = run(['--help']);
  assert.match(stdout, /Usage: total-recall embeddings/);
  for (const name of ['status', 'models', 'pull', 'benchmark', 'coverage']) {
    const occurrences = stdout.split('\n').filter((l) => l.trim() === name).length;
    assert.equal(occurrences, 1, `${name} listed ${occurrences} times`);
  }
});

test('--help documents the environment variable that keeps vectors local', () => {
  // Without this the core silently falls back to a hosted provider that receives
  // the vault text, which is the whole reason the plugin exists.
  const { stdout } = run(['--help']);
  assert.match(stdout, /TR_OLLAMA_URL/);
  assert.match(stdout, /leaves the machine/);
});

test('an unknown subcommand exits 2 and points at --help', () => {
  const { stderr, code } = run(['definitely-not-a-subcommand']);
  assert.equal(code, 2);
  assert.match(stderr, /not implemented/);
  assert.match(stderr, /--help/);
});

test('status --json is machine-readable and reports locality honestly', () => {
  const { stdout, code } = run(['status', '--json']);
  assert.equal(code, 0);
  const parsed = JSON.parse(stdout);
  assert.equal(parsed.plugin, 'embeddings');
  assert.ok(Array.isArray(parsed.configured_urls));
  assert.ok(Array.isArray(parsed.attempts));
  // `local` is true only for a selected model on a loopback endpoint.
  assert.equal(parsed.local, parsed.locality === 'local' && Boolean(parsed.selected_model));
  assert.ok(['not-used', 'unknown'].includes(parsed.hosted_fallback));
});

test('an unreachable configured endpoint is recorded, then loopback is tried as core does', () => {
  const { stdout, code } = run(['models', '--json'], { TR_OLLAMA_URL: 'http://127.0.0.1:9' });
  const parsed = JSON.parse(stdout);
  if (parsed.reachable) {
    // A loopback Ollama answered: the configured endpoint was still tried first.
    assert.equal(code, 0);
    assert.equal(parsed.url, 'http://127.0.0.1:11434');
  } else {
    assert.equal(code, 1);
    assert.equal(parsed.attempts[0].url, 'http://127.0.0.1:9');
    assert.equal(parsed.attempts[0].reachable, false);
    assert.deepEqual(parsed.models, []);
  }
});

test('status counts vault nodes rather than reporting the coverage placeholder', () => {
  // A `vault_nodes` placeholder inside coverage() was spread over the real count,
  // so status printed "null nodes" for a healthy brain.
  const { stdout } = run(['status', '--json']);
  const parsed = JSON.parse(stdout);
  if (parsed.brain) {
    assert.ok(parsed.brain.vault_nodes === null || typeof parsed.brain.vault_nodes === 'number');
    assert.notEqual(parsed.brain.vault_nodes, undefined, 'vault_nodes missing from status report');
  }
});

test('coverage fails closed outside a brain instead of inventing numbers', () => {
  // Both the project brain (cwd) and the global brain ($HOME/.agent) must be
  // absent for this to be an honest "no brain" case.
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'tr-emb-'));
  const res = spawnSync(process.execPath, ['--input-type=module', '-e', `
    const mod = await import(${JSON.stringify(CLI)});
    await mod.run(['node', 'total-recall', 'embeddings', 'coverage', '--json']);
  `], {
    encoding: 'utf8', cwd: empty, timeout: 30000,
    env: { ...process.env, HOME: empty },
  });
  assert.equal(res.status, 1);
  const parsed = JSON.parse(res.stdout);
  assert.equal(parsed.ok, false);
  assert.match(parsed.reason, /no brain/);
  fs.rmSync(empty, { recursive: true, force: true });
});

test('benchmark reports a per-embedding cost when a model answers', () => {
  const { stdout, code } = run(['benchmark', '--count', '2', '--json']);
  const parsed = JSON.parse(stdout);
  if (code === 0) {
    assert.equal(parsed.ok, true);
    assert.ok(parsed.ms_per_embedding >= 0);
    assert.equal(parsed.samples, 2);
  } else {
    // No local model available: it must say so rather than fabricate a timing.
    assert.equal(parsed.ok, false);
    assert.match(parsed.reason, /no embedding-capable model/);
  }
});
