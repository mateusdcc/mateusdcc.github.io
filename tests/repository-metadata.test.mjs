import assert from 'node:assert/strict';
import test from 'node:test';
import { fetchRepositoryMetadata, formatRepositoryUpdatedAt } from '../dist-test/data/repository-metadata.js';

test('repository metadata uses the GitHub repository endpoint', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    assert.equal(input, 'https://api.github.com/repos/mateusdcc/dawl');
    return { ok: true, json: async () => ({ stargazers_count: 4, updated_at: '2026-08-10T07:18:44Z' }) };
  };
  try {
    assert.deepEqual(await fetchRepositoryMetadata('https://github.com/mateusdcc/dawl'), { stars: 4, updatedAt: '2026-08-10T07:18:44Z' });
    assert.equal(formatRepositoryUpdatedAt('2026-08-10T07:18:44Z'), 'Aug 10, 2026');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('invalid repository URLs do not trigger metadata requests', async () => {
  assert.equal(await fetchRepositoryMetadata('https://example.com/project'), null);
});
