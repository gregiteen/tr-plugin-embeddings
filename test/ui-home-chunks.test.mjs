import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '@gregiteen/ssss-cli/frontmatter';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const chunkDir = path.join(root, 'ui', 'chunks');
const operations = manifest.cli.subcommands.map(s => s.name);

// JSON paths each operation actually emits with --json (cli.mjs:339-352, 375, 383, 395-425, 475-482, 500).
const VERIFIED = {
  status: ['/provider', '/endpoint', '/locality', '/local', '/selected_model', '/embedding_dims', '/hosted_fallback', '/reason', '/attempts', '/configured_urls', '/brain',
    '/brain/dir', '/brain/state', '/brain/reason', '/brain/vault_nodes', '/brain/parse_errors', '/brain/rows', '/brain/embedded', '/brain/stale', '/brain/mismatched',
    '/brain/orphaned', '/brain/missing', '/brain/percent', '/brain/model', '/brain/models', '/brain/db_bytes'],
  models: ['/url', '/reachable', '/locality', '/vault_dims', '/selected', '/models', '/attempts'],
  coverage: ['/ok', '/brain', '/state', '/reason', '/vault_nodes', '/parse_errors', '/rows', '/embedded', '/stale', '/mismatched', '/orphaned', '/missing', '/percent', '/model', '/models', '/db_bytes'],
  benchmark: ['/ok', '/reason', '/url', '/locality', '/model', '/dims', '/samples', '/ms_per_embedding', '/min_ms', '/max_ms', '/vault_nodes', '/projected_minutes', '/completed'],
  pull: ['/ok', '/model', '/url', '/locality', '/reason', '/status'],
};

function readChunk(file) {
  const raw = fs.readFileSync(path.join(chunkDir, file), 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  assert.ok(m, `${file}: YAML frontmatter delimited by --- lines`);
  return { data: parseFrontmatter(m[1], { strict: true }), body: m[2] };
}

test('manifest declares the native Home, design tokens and the Auth owner', () => {
  assert.equal(typeof manifest.ui.home, 'string');
  const home = manifest.ui.elements.find(e => e.id === manifest.ui.home);
  assert.ok(home, 'ui.home names a declared element');
  assert.notEqual(home.kind, 'card');
  assert.equal(home.tag, 'tr-embeddings-home');
  assert.equal(manifest.card, undefined);
  assert.ok(manifest.ui.elements.every(element => element.kind !== 'card'));
  assert.equal(manifest.ui.design_tokens, 'DESIGN.md');
  assert.deepEqual(manifest.auth, { plugin: 'auth', methods: ['passkey', 'google-oauth2'], session_verification: true });
  assert.ok(pkg.files.includes('DESIGN.md') && pkg.files.includes('ui/'), 'package ships DESIGN.md and ui/');
});

test('DESIGN.md carries its tokens in YAML frontmatter', () => {
  const raw = fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n/.exec(raw);
  assert.ok(m, 'frontmatter present');
  const tokens = parseFrontmatter(m[1], { strict: true });
  for (const group of ['colors', 'typography', 'rounded', 'spacing', 'components']) assert.ok(tokens[group], `declares ${group}`);
});

test('every declared operation has exactly one well-formed chunk', () => {
  const files = fs.readdirSync(chunkDir).filter(f => f.endsWith('.md')).sort();
  assert.deepEqual(files.map(f => f.replace(/\.md$/, '')), [...operations].sort());
  for (const file of files) {
    const { data, body } = readChunk(file);
    const stem = file.replace(/\.md$/, '');
    assert.equal(data.type, 'ui-chunk:chunk', `${file}: type`);
    assert.equal(data.plugin, manifest.id, `${file}: plugin`);
    assert.equal(data.id, stem, `${file}: id is the filename stem`);
    assert.ok(typeof data.title === 'string' && data.title.length > 0 && data.title.length <= 60, `${file}: short title`);
    assert.ok(typeof data.description === 'string' && data.description.length > 0, `${file}: description`);
    assert.equal(data.timestamp, '2026-11-08T08:12:00Z', `${file}: timestamp`);
    assert.ok(Array.isArray(data.intents) && data.intents.length > 0 && data.intents.every(i => typeof i === 'string' && i), `${file}: intents`);
    assert.deepEqual(data.surfaces, ['page'], `${file}: surfaces`);
    assert.ok(Array.isArray(data.operations) && data.operations.length > 0, `${file}: operations`);
    for (const op of data.operations) assert.ok(operations.includes(op), `${file}: ${op} is a manifest command`);
    for (const key of ['schema_version', 'created', 'updated']) assert.ok(!(key in data), `${file}: no ${key}`);
    if (data.panel !== undefined) {
      const el = manifest.ui.elements.find(e => e.id === data.panel);
      assert.ok(el && el.kind !== 'card', `${file}: panel is a native non-card element`);
    }
    if (data.data !== undefined) {
      assert.ok(Array.isArray(data.data) && data.data.length <= 24, `${file}: at most 24 data paths`);
      for (const entry of data.data) {
        const [op, ...rest] = String(entry).split(':');
        assert.ok(data.operations.includes(op), `${file}: ${entry} names a chunk operation`);
        assert.ok(VERIFIED[op]?.includes(rest.join(':')), `${file}: ${entry} is a verified output path`);
      }
    }
    assert.ok(body.startsWith('<'), `${file}: body is raw HTML`);
    assert.ok(!body.includes('```'), `${file}: no fenced code`);
    assert.ok(!/<script|<form|<input|<button|<select|<textarea|\son[a-z]+=/i.test(body), `${file}: scriptless, no inert controls`);
    assert.ok(!/data-(bind|field|model|source|value)\b/i.test(body), `${file}: no fake data bindings`);
    assert.ok(body.includes('data-design-component='), `${file}: names a design recipe`);
  }
});

test('Home reads real JSON operations and runs mutations only on a click', () => {
  const source = fs.readFileSync(path.join(root, 'ui', 'home.js'), 'utf8');
  assert.ok(source.includes("customElements.define('tr-embeddings-home'"));
  assert.ok(source.includes("this.read('status', ['--json'])"));
  assert.ok(source.includes("this.read('models', ['--json'])"));
  assert.ok(source.includes("'pull', [model, '--json']"));
  assert.ok(/addEventListener\('click', \(\) => this\.runPull\(\)\)/.test(source), 'pull is bound to a click');
  assert.ok(/addEventListener\('click', \(\) => this\.runBenchmark\(\)\)/.test(source), 'benchmark is bound to a click');
  const load = source.slice(source.indexOf('async load()'), source.indexOf('async act('));
  assert.ok(!/pull|benchmark/.test(load), 'load runs no benchmark or pull');
  assert.ok(source.includes('No Total Recall host is connected'), 'explicit unavailable state');
});

test('Home uses observed provider and benchmark fields', () => {
  const source = fs.readFileSync(path.join(root, 'ui', 'home.js'), 'utf8');
  for (const s of ['nomic-embed-text', 'Strict Local Engine', 'Strictly On-Device', 'On-Device GGUF', 'latency_ms']) {
    assert.ok(!source.includes(s), `Home avoids the assumed value "${s}"`);
  }
  assert.ok(source.includes('ms_per_embedding'), 'Home reads the benchmark field the CLI emits');
});
