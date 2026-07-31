import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

async function read(path) {
  return readFile(path, 'utf8');
}

test('daily agent contract requires evidence and bounded updates', async () => {
  const [agents, guide] = await Promise.all([
    read('AGENTS.md'),
    read('docs/DAILY_PORTFOLIO_AGENT.md'),
  ]);
  const text = `${agents}\n${guide}`;
  assert.match(text, /src\/data\/projects\.ts/);
  assert.match(text, /src\/data\/changelog\.ts/);
  assert.match(text, /at most one changelog entry per project per day/i);
  assert.match(text, /never invent/i);
  assert.match(text, /npm test/);
  assert.match(text, /npm run check/);
  assert.match(text, /npm run build/);
});

test('setup defaults to a private repository without embedded credentials', async () => {
  const setup = await read('SETUP.sh');
  assert.match(setup, /VISIBILITY=\$\{VISIBILITY:-private\}/);
  assert.match(setup, /mateusdcc/);
  assert.match(setup, /gh repo create/);
  assert.match(setup, /git push/);
  assert.doesNotMatch(setup, /ghp_[A-Za-z0-9]+|github_pat_[A-Za-z0-9_]+/);
});
