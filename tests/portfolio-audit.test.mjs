import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { integrateCandidates, prepareCandidates } from '../scripts/run-portfolio-audit.mjs';

const card = (slug) => ({
  slug,
  title: 'Audited project',
  summary: 'A repository-backed project with a concrete inspectable result.',
  problem: 'Reviewers need evidence for a public engineering project.',
  technologies: ['Node.js'],
  repository: `https://github.com/mateusdcc/${slug}`,
  status: 'maintained',
  createdAt: '2026-01-01',
  evidence: ['A documented implementation is available.', 'Tests specify the supported behavior.'],
});

async function fixture() {
  const root = await mkdtemp(join(process.cwd(), '.portfolio-audit-'));
  await mkdir(join(root, 'content/projects/.hidden'), { recursive: true });
  await mkdir(join(root, 'content/projects/.candidates'), { recursive: true });
  await mkdir(join(root, 'src/data'), { recursive: true });
  await writeFile(join(root, 'content/projects/.hidden/private.md'), '---\nslug: hidden-project\nhidden: true\n---\n');
  return root;
}

test('prepare writes accepted cards and returns structured rejections', async () => {
  const root = await fixture();
  try {
    const result = await prepareCandidates({ root, records: [{ card: card('accepted-project') }, { card: { ...card('rejected-project'), evidence: [] } }, { card: card('hidden-project') }] });
    assert.equal(result.accepted.length, 1);
    assert.equal(result.rejected.length, 2);
    assert.match(result.rejected[0].reason + result.rejected[1].reason, /insufficient_evidence|hidden_project/);
    assert.match(await readFile(join(root, 'content/projects/.candidates/accepted-project.md'), 'utf8'), /slug: accepted-project/);
    assert.equal(await readFile(join(root, 'content/projects/.hidden/private.md'), 'utf8'), '---\nslug: hidden-project\nhidden: true\n---\n');
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('metadata and root hidden flags reject without staging files', async () => {
  const root = await fixture();
  try {
    await writeFile(join(root, 'content/projects/root-hidden.md'), '---\nslug: root-hidden\nhidden: true\n---\n');
    const valid = card('root-hidden');
    const result = await prepareCandidates({ root, records: [{ card: { ...valid, slug: 'root-hidden' } }, { card: { ...valid, slug: 'forked' }, isFork: true }, { card: { ...valid, slug: 'archived' }, isArchived: true }] });
    assert.equal(result.accepted.length, 0);
    assert.equal(result.rejected.length, 3);
    assert.deepEqual(await readdir(join(root, 'content/projects/.candidates')), []);
  } finally { await rm(root, { recursive: true, force: true }); }
});

test('integration revalidates candidates and syncs canonical registry', async () => {
  const root = await fixture();
  try {
    await writeFile(join(root, 'content/projects/.candidates/valid-project.md'), ['---', 'slug: valid-project', 'title: Audited project', 'summary: A repository-backed project with a concrete inspectable result.', 'problem: Reviewers need evidence for a public engineering project.', 'technologies: Node.js', 'repository: https://github.com/mateusdcc/valid-project', 'status: maintained', 'createdAt: 2026-01-01', '---', '', '- A documented implementation is available.', '- Tests specify the supported behavior.', ''].join('\n'));
    await writeFile(join(root, 'content/projects/.candidates/bad-project.md'), '---\nslug: bad-project\ntitle: Bad\nrepository: https://example.com/bad\n---\n- only one\n');
    const result = await integrateCandidates({ root });
    assert.deepEqual(result.accepted.map((item) => item.slug), ['valid-project']);
    assert.equal(result.rejected.length, 1);
    assert.match(await readFile(join(root, 'content/projects/valid-project.md'), 'utf8'), /slug: valid-project/);
    const registry = await readFile(join(root, 'src/data/registry-projects.generated.ts'), 'utf8');
    assert.match(registry, /valid-project/);
    assert.doesNotMatch(registry, /bad-project|private\.md|\.candidates/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
