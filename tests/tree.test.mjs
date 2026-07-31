import assert from 'node:assert/strict';
import test from 'node:test';

import { formatAge, formatRelativeTime } from '../dist-test/domain/age.js';
import { buildFileTree } from '../dist-test/domain/tree.js';
import { renderNvimTree } from '../dist-test/ui/tree.js';
import { renderView } from '../dist-test/ui/views.js';

test('buildFileTree constructs projects and changelod folders', () => {
  const tree = buildFileTree();
  const projectsFolder = tree.find((n) => n.id === 'folder:projects');
  const changelodFolder = tree.find((n) => n.id === 'folder:changelod');

  assert.ok(projectsFolder);
  assert.equal(projectsFolder.label, 'projects/');
  assert.equal(projectsFolder.children?.length, 4);

  assert.ok(changelodFolder);
  assert.equal(changelodFolder.label, 'changelod/');
  assert.equal(changelodFolder.children?.length, 4);
});

test('renderNvimTree renders sidebar structure', () => {
  const state = {
    view: 'about',
    selectedRow: 0,
    rowCount: 4,
    status: '',
    projectsOpen: true,
    changelodOpen: true,
    treeVisible: true,
  };
  const html = renderNvimTree(state);
  assert.match(html, /NVIM-TREE/);
  assert.match(html, /projects\//);
  assert.match(html, /changelod\//);
  assert.match(html, /code-sentinel\.md/);
});

test('project card header displays description, repository link, stars, and age', () => {
  const view = renderView('project:code-sentinel');
  const html = view.lines.join(' ');

  assert.match(html, /Code Sentinel/);
  assert.match(html, /A deterministic repository quality/);
  assert.match(html, /https:\/\/github\.com\/mateusdcc\/code-sentinel/);
  assert.match(html, /1 star/);
  assert.match(html, /2 days old/);
});

test('formatAge calculates age relative to reference date', () => {
  assert.equal(formatAge('2026-07-29', '2026-07-31'), '2 days old');
  assert.equal(formatAge('2026-07-30', '2026-07-31'), '1 day old');
  assert.equal(formatAge('2026-07-31', '2026-07-31'), 'today');
});
