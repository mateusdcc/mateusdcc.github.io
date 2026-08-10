import assert from 'node:assert/strict';
import test from 'node:test';

import { changes } from '../dist-test/data/changelog.js';
import { profile } from '../dist-test/data/profile.js';
import { projects } from '../dist-test/data/projects.js';

const banned = /advanced|expert|mastery|passionate|crafting elegant|% skilled/i;

test('profile is synchronized with the who-is-me identity', () => {
  assert.equal(profile.name, 'MateusDCC');
  assert.equal(profile.role, 'Software Engineer');
  assert.equal(profile.handle, 'mateusdcc');
  assert.equal(profile.summary, 'MateusDCC is a software engineer creating modern web systems, developer tools, and technical architecture articles.');
  assert.equal(profile.operatingPrinciple, 'meta-everything as a productive excuse for improductive procastination');
  assert.equal(profile.links.length, 3);
  assert.equal(profile.context.title, 'MateusDCC Universe');
  assert.match(profile.email, /^[^@]+@[^@]+$/);
  assert.doesNotMatch(profile.positioning, banned);
});

test('projects expose repository-backed evidence', () => {
  for (const project of projects) {
    assert.ok(project.title);
    assert.match(project.repository, /^https:\/\/github\.com\/mateusdcc\//);
    assert.ok(project.summary.length > 40);
    assert.ok(project.evidence.length >= 2);
    assert.doesNotMatch(JSON.stringify(project), banned);
  }
});

test('project slugs are unique', () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('changes are reverse chronological and resolvable', () => {
  const slugs = new Set(projects.map((project) => project.slug));
  const dates = changes.map((change) => change.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  changes.forEach((change) => assert.ok(slugs.has(change.project)));
});
