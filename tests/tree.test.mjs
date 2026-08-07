import assert from 'node:assert/strict';
import test from 'node:test';

import { changes } from '../dist-test/data/changelog.js';
import { projects } from '../dist-test/data/projects.js';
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
  assert.equal(projectsFolder.children?.length, projects.length);

  assert.ok(changelodFolder);
  assert.equal(changelodFolder.label, 'changelod/');
  assert.equal(changelodFolder.children?.length, changes.length);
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
  assert.match(html, /dawl\.md/);
});

test('project card header displays description, repository link, stars, and age', () => {
  const view = renderView('project:dawl');
  const html = view.lines.join(' ');

  assert.match(html, /DAWL/);
  assert.match(html, /A deterministic agent workflow language/);
  assert.match(html, /https:\/\/github\.com\/mateusdcc\/dawl/);
  assert.match(html, /0 stars/);
  assert.match(html, /today|day old/);
});

test('formatAge calculates age relative to reference date', () => {
  assert.equal(formatAge('2026-07-29', '2026-07-31'), '2 days old');
  assert.equal(formatAge('2026-07-30', '2026-07-31'), '1 day old');
  assert.equal(formatAge('2026-07-31', '2026-07-31'), 'today');
});
