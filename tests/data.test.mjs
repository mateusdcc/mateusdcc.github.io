import assert from 'node:assert/strict';
import test from 'node:test';

import { projects } from '../dist-test/data/projects.js';

test('projects expose repository-backed evidence', () => {
  for (const project of projects) {
    assert.ok(project.title);
    assert.match(project.repository, /^https:\/\/github\.com\/mateusdcc\//);
    assert.ok(project.summary.length > 40);
    assert.ok(project.evidence.length >= 2);
  }
});
