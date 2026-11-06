/**
 * Provider selection, locality, coverage and benchmark/pull behaviour, run
 * against a disposable brain and an Ollama-protocol fixture on loopback.
 * Every test uses its own HOME and cwd; nothing touches a real brain.
 */
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { endpointLocality, normalizeBaseUrl, chooseModel, embeddingWidth, canEmbed } from '../cli.mjs';

const CLI = path.resolve(import.meta.dirname, '..', 'cli.mjs');
const temps = [];
after(() => { for (const dir of temps) fs.rmSync(dir, { recursive: true, force: true }); });

function tempDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tr-emb-fx-'));
  temps.push(dir);
  return dir;
}

/** Spawn asynchronously: the fixture server lives in this process's event loop. */
function run(args, { cwd, env = {} }) {
  const snippet = `
    const mod = await import(${JSON.stringify(CLI)});
    await mod.run(['node', 'total-recall', 'embeddings', ...${JSON.stringify(args)}]);
  `;
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ['--input-type=module', '-e', snippet], {
      cwd, env: { PATH: process.env.PATH, HOME: cwd, ...env },
    });
    let stdout = '', stderr = '';
    child.stdout.on('data', d => { stdout += d; });
    child.stderr.on('data', d => { stderr += d; });
    child.on('close', code => resolve({ stdout, stderr, code }));
  });
}

const vector = (n) => Array.from({ length: n }, (_, i) => (i % 7) / 7);

/** Ollama-protocol fixture: /api/tags, /api/show, /api/embed, /api/pull. */
async function fixtureServer({ models, embedDims = 768, pull = { status: 'success' }, redirectTags }) {
  const seen = [];
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      const json = body ? JSON.parse(body) : {};
      seen.push({ url: req.url, body: json });
      const send = (status, payload) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(payload)); };
      if (req.url === '/api/tags' && redirectTags) {
        res.writeHead(307, { Location: redirectTags });
        return res.end();
      }
      if (req.url === '/api/tags') return send(200, { models: models.map(m => ({ name: m.name, size: m.size, remote_model: m.remoteModel })) });
      if (req.url === '/api/show') {
        const m = models.find(x => x.name === json.model);
        if (!m) return send(404, { error: 'not found' });
        return send(200, { capabilities: m.caps, details: { family: m.family }, model_info: m.info, remote_host: m.remoteHost });
      }
      if (req.url === '/api/embed') return send(200, { model: json.model, embeddings: [vector(embedDims)] });
      if (req.url === '/api/pull') return pull.error ? send(500, { error: pull.error }) : send(200, pull);
      send(404, { error: 'unknown route' });
    });
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  after(() => server.close());
  return { url: `http://127.0.0.1:${server.address().port}`, seen };
}

const MODELS = [
  { name: 'chat-model:latest', size: 10, family: 'llama', caps: ['completion'], info: { 'llama.embedding_length': 768 } },
  // A name hint without the declared capability must not be selected.
  { name: 'fake-embed:latest', size: 1, family: 'bert', caps: ['completion'], info: { 'bert.embedding_length': 768 } },
  { name: 'wide-embed:latest', size: 2, family: 'bert', caps: ['embedding'], info: { 'bert.embedding_length': 1024 } },
  { name: 'big-embed:latest', size: 900, family: 'nomic-bert', caps: ['embedding'], info: { 'nomic-bert.embedding_length': 768 } },
  { name: 'small-embed:latest', size: 300, family: 'bert', caps: ['embedding'], info: { 'bert.embedding_length': 768 } },
];

function writeNode(vault, rel, frontmatter, body) {
  const file = path.join(vault, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `---\n${frontmatter}\n---\n${body}\n`);
}

const sha = (text) => crypto.createHash('sha256').update(text).digest('hex');

/**
 * A brain whose index holds one row of every kind. The expected hash text is
 * written out literally in core's nodeToEmbedText format, not derived from
 * the plugin under test.
 */
function brainWithIndex() {
  const root = tempDir();
  const brain = path.join(root, '.agent', 'skills', 'total-recall');
  const vault = path.join(brain, 'memory-vault');
  writeNode(vault, 'facts/alpha.md', 'type: memory\nslug: alpha\ntitle: Alpha\ncategory: facts\ntags: [a, b]', 'Alpha body');
  writeNode(vault, 'facts/beta.md', 'type: memory\nslug: beta\ntitle: Beta', 'Beta body');
  writeNode(vault, 'facts/gamma.md', 'type: memory\nslug: gamma\ntitle: Gamma', 'Gamma body');
  writeNode(vault, 'facts/delta.md', 'type: memory\nslug: delta\ntitle: Delta', 'Delta body');
  writeNode(vault, 'facts/epsilon.md', 'type: memory\nslug: epsilon\ntitle: Epsilon', 'Epsilon body');
  // Not vault nodes for core: a proposal, a non-memory document, a dot directory.
  writeNode(vault, 'proposals/p.md', 'type: memory\nslug: proposed', 'Proposed');
  writeNode(vault, 'facts/readme.md', 'type: doc\nslug: readme', 'Docs');
  writeNode(vault, '.trash/old.md', 'type: memory\nslug: old', 'Old');
  // Refused by core's parser: YAML tags request code.
  writeNode(vault, 'facts/bad.md', 'type: memory\nslug: bad\nx: !!js/function f', 'Bad');

  const derived = path.join(brain, 'memory-derived');
  fs.mkdirSync(derived, { recursive: true });
  const db = new DatabaseSync(path.join(derived, 'embeddings.db'));
  db.exec('CREATE TABLE vault_embeddings (slug TEXT PRIMARY KEY, model TEXT, generated_at TEXT, content_sha256 TEXT, embedding_json TEXT)');
  const insert = db.prepare('INSERT INTO vault_embeddings VALUES (?, ?, ?, ?, ?)');
  const now = new Date().toISOString();
  insert.run('alpha', 'small-embed:latest', now, sha('Title: Alpha\n\nCategory: facts\n\nTags: a, b\n\nBody: Alpha body'), JSON.stringify(vector(768)));
  insert.run('beta', 'small-embed:latest', now, sha('Title: Beta\n\nBody: an older body'), JSON.stringify(vector(768)));
  insert.run('gamma', 'openai/text-embedding-3-small', now, sha('Title: Gamma\n\nBody: Gamma body'), JSON.stringify(vector(1536)));
  insert.run('delta', 'small-embed:latest', now, null, JSON.stringify(vector(768)));
  insert.run('removed-node', 'small-embed:latest', now, sha('x'), JSON.stringify(vector(768)));
  db.close();
  return { root, brain, derived };
}

test('core selection rules: declared capability, family-scoped width, smallest viable, pin', () => {
  assert.equal(canEmbed({ capabilities: ['completion'] }), false);
  assert.equal(embeddingWidth({ details: { family: 'bert' }, model_info: { 'clip.embedding_length': 768 } }), null);
  const rows = [
    { name: 'big:latest', size: 900, compatible: true },
    { name: 'small:latest', size: 300, compatible: true },
    { name: 'wide:latest', size: 1, compatible: false },
  ];
  assert.equal(chooseModel(rows), 'small:latest');
  assert.equal(chooseModel(rows, 'big'), 'big:latest');
  assert.equal(chooseModel(rows, 'wide'), 'small:latest', 'an unusable pin falls through to discovery');
});

test('locality: only loopback endpoints keep text on this host', () => {
  assert.equal(endpointLocality('http://127.0.0.1:11434'), 'local');
  assert.equal(endpointLocality('http://localhost:11434'), 'local');
  assert.equal(endpointLocality('http://[::1]:11434'), 'local');
  assert.equal(endpointLocality('http://100.64.0.7:11434'), 'remote');
  assert.equal(endpointLocality('http://gpu-box.lan:11434'), 'remote');
  assert.equal(normalizeBaseUrl('https://localhost:443'), 'https://localhost');
  assert.equal(normalizeBaseUrl('http://user:password@localhost'), null);
});

test('an upstream model advertised through loopback is remote and is never benchmarked', async () => {
  const model = { ...MODELS[4], remoteModel: 'upstream-fixture', remoteHost: 'https://upstream.invalid' };
  const fx = await fixtureServer({ models: [model] });
  const opts = { cwd: tempDir(), env: { TR_OLLAMA_URL: fx.url } };
  const status = JSON.parse((await run(['status', '--json'], opts)).stdout);
  assert.equal(status.locality, 'remote');
  assert.equal(status.local, false);
  const bench = await run(['benchmark', '--count', '1', '--json'], opts);
  assert.equal(bench.code, 1);
  assert.match(JSON.parse(bench.stdout).reason, /local model/);
  const pull = await run(['pull', model.name, '--json'], opts);
  assert.equal(pull.code, 2);
  assert.equal(fx.seen.some(entry => ['/api/embed', '/api/pull'].includes(entry.url)), false);
});

test('pull fails on the selected target without contacting a second configured endpoint', async () => {
  const fx = await fixtureServer({ models: MODELS });
  const result = await run(['pull', MODELS[4].name, '--json'], {
    cwd: tempDir(), env: { TR_OLLAMA_URL: 'http://127.0.0.1:9', OLLAMA_HOST: fx.url },
  });
  assert.equal(result.code, 1);
  assert.equal(fx.seen.length, 0);
});

test('pull never follows an Ollama endpoint redirect', async () => {
  const second = await fixtureServer({ models: MODELS });
  const first = await fixtureServer({ models: [], redirectTags: `${second.url}/api/tags` });
  const result = await run(['pull', MODELS[4].name, '--json'], {
    cwd: tempDir(), env: { TR_OLLAMA_URL: first.url },
  });
  assert.equal(result.code, 1);
  assert.deepEqual(first.seen.map(entry => entry.url), ['/api/tags']);
  assert.equal(second.seen.length, 0);
});

test('status selects what core would and reports it as local', async () => {
  const fx = await fixtureServer({ models: MODELS });
  const { root } = brainWithIndex();
  const { stdout, code } = await run(['status', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(code, 0);
  const s = JSON.parse(stdout);
  assert.equal(s.provider, 'ollama');
  assert.equal(s.endpoint, fx.url);
  assert.equal(s.selected_model, 'small-embed:latest');
  assert.equal(s.locality, 'local');
  assert.equal(s.local, true);
  assert.equal(s.hosted_fallback, 'not-used');
  assert.equal(s.hosted_fallback_keys, undefined, 'never infer hosted availability from env names');
  assert.equal(s.brain.embedded, 1);
});

test('TR_OLLAMA_EMBED_MODEL pins a viable model', async () => {
  const fx = await fixtureServer({ models: MODELS });
  const root = tempDir();
  const { stdout } = await run(['status', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url, TR_OLLAMA_EMBED_MODEL: 'big-embed' } });
  assert.equal(JSON.parse(stdout).selected_model, 'big-embed:latest');
});

test('an endpoint with no 768-dim embedder is a hosted fallback of unknown locality', async () => {
  const fx = await fixtureServer({ models: MODELS.filter(m => !['big-embed:latest', 'small-embed:latest'].includes(m.name)) });
  const root = tempDir();
  const { stdout, code } = await run(['status', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(code, 0);
  const s = JSON.parse(stdout);
  assert.equal(s.provider, 'hosted-fallback');
  assert.equal(s.locality, 'unknown');
  assert.equal(s.local, false);
  assert.equal(s.hosted_fallback, 'unknown');
  assert.match(s.reason, /768 dims/);
});

test('TR_EMBEDDINGS_DISABLED reports disabled without probing', async () => {
  const root = tempDir();
  const { stdout } = await run(['status', '--json'], { cwd: root, env: { TR_EMBEDDINGS_DISABLED: '1' } });
  const s = JSON.parse(stdout);
  assert.equal(s.provider, 'disabled');
  assert.equal(s.local, false);
  assert.deepEqual(s.attempts, []);
});

test('coverage counts only current, correct-width vectors for active nodes', async () => {
  const { root } = brainWithIndex();
  const { stdout, code } = await run(['coverage', '--json'], { cwd: root });
  assert.equal(code, 0);
  const c = JSON.parse(stdout);
  assert.equal(c.state, 'ok');
  assert.equal(c.vault_nodes, 5, 'proposals, non-memory docs and dot directories are excluded');
  assert.equal(c.parse_errors, 1);
  assert.equal(c.rows, 5);
  assert.equal(c.embedded, 1);
  assert.equal(c.stale, 2, 'changed content and a missing hash are both stale');
  assert.equal(c.mismatched, 1);
  assert.equal(c.orphaned, 1);
  assert.equal(c.missing, 1);
  assert.equal(c.percent, 20);
  assert.equal(c.model, 'small-embed:latest');
});

test('coverage with no index reports no-index, every node missing', async () => {
  const { root, derived } = brainWithIndex();
  fs.rmSync(path.join(derived, 'embeddings.db'));
  const { stdout, code } = await run(['coverage', '--json'], { cwd: root });
  assert.equal(code, 0);
  const c = JSON.parse(stdout);
  assert.equal(c.state, 'no-index');
  assert.equal(c.embedded, null);
  assert.equal(c.percent, null);
  assert.equal(c.missing, 5);
});

test('an unreadable index fails closed with exit 1 and leaves the file intact', async () => {
  const { root, derived } = brainWithIndex();
  const dbPath = path.join(derived, 'embeddings.db');
  fs.writeFileSync(dbPath, 'not a database');
  const { stdout, code } = await run(['coverage', '--json'], { cwd: root });
  assert.equal(code, 1);
  const c = JSON.parse(stdout);
  assert.equal(c.state, 'unreadable');
  assert.equal(c.percent, null);
  assert.equal(fs.readFileSync(dbPath, 'utf8'), 'not a database');
});

test('benchmark verifies vector width on /api/embed and names the backend', async () => {
  const fx = await fixtureServer({ models: MODELS });
  const root = tempDir();
  const { stdout, code } = await run(['benchmark', '--count', '2', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(code, 0);
  const b = JSON.parse(stdout);
  assert.equal(b.ok, true);
  assert.equal(b.samples, 2);
  assert.equal(b.url, fx.url);
  assert.equal(b.model, 'small-embed:latest');
  const embeds = fx.seen.filter(r => r.url === '/api/embed');
  assert.equal(embeds.length, 2);
  assert.ok(!/High Life|336-/.test(embeds[0].body.input), 'benchmark input is neutral');
});

test('benchmark fails when the served vector has the wrong width', async () => {
  const fx = await fixtureServer({ models: MODELS, embedDims: 512 });
  const root = tempDir();
  const { stdout, code } = await run(['benchmark', '--count', '1', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(code, 1);
  assert.match(JSON.parse(stdout).reason, /512 dims/);
});

test('benchmark rejects an unbounded sample count', async () => {
  const root = tempDir();
  const { code } = await run(['benchmark', '--count', '5000', '--json'], { cwd: root, env: { TR_EMBEDDINGS_DISABLED: '1' } });
  assert.equal(code, 2);
});

test('pull requires an explicit model and targets the resolved endpoint', async () => {
  const root = tempDir();
  const missing = await run(['pull', '--json'], { cwd: root, env: { TR_EMBEDDINGS_DISABLED: '1' } });
  assert.equal(missing.code, 2);
  assert.match(JSON.parse(missing.stdout).reason, /model required/);

  const fx = await fixtureServer({ models: MODELS });
  const ok = await run(['pull', 'some-model', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(ok.code, 0);
  assert.equal(JSON.parse(ok.stdout).url, fx.url);
  assert.deepEqual(fx.seen.find(r => r.url === '/api/pull').body, { model: 'some-model', stream: false });
});

test('a failed pull exits 1 with the endpoint error', async () => {
  const fx = await fixtureServer({ models: MODELS, pull: { error: 'pull model manifest: file does not exist' } });
  const root = tempDir();
  const { stdout, code } = await run(['pull', 'nope', '--json'], { cwd: root, env: { TR_OLLAMA_URL: fx.url } });
  assert.equal(code, 1);
  assert.match(JSON.parse(stdout).reason, /does not exist/);
});

test('the manifest declares timeouts that cover pull and benchmark deadlines', () => {
  const manifest = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '..', 'plugin.json'), 'utf8'));
  const sub = (n) => manifest.cli.subcommands.find(s => s.name === n);
  assert.equal(sub('pull').timeout_ms, 600000);
  assert.equal(sub('benchmark').timeout_ms, 300000);
});
