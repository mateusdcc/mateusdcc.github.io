import assert from 'node:assert/strict';
import test from 'node:test';

import { changes } from '../dist-test/data/changelog.js';
import { profile } from '../dist-test/data/profile.js';
import { projects } from '../dist-test/data/projects.js';
import { loadWhoIsMeProfile, WHO_IS_ME_ENDPOINT } from '../dist-test/data/who-is-me.js';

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

test('who-is-me endpoint supplies the rendered profile fields', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    assert.equal(input, WHO_IS_ME_ENDPOINT);
    return {
      ok: true,
      json: async () => ({
        schema: 'mateusdcc.who-is-me', version: 1, id: 'mateusdcc', name: 'MateusDCC',
        role: 'Software Engineer', avatar: 'https://github.com/mateusdcc.png',
        summary: 'remote summary', bio: 'remote bio', website: 'https://mateusdcc.github.io',
        links: [{ id: 'portfolio', label: '[Me] Portfolio', url: 'https://mateusdcc.github.io' }],
        context: { title: 'MateusDCC Universe', description: 'remote context' },
      }),
    };
  };
  try {
    const loaded = await loadWhoIsMeProfile(profile);
    assert.equal(loaded.summary, 'remote summary');
    assert.equal(loaded.context.description, 'remote context');
    assert.equal(loaded.links[0].url, 'https://mateusdcc.github.io');
  } finally {
    globalThis.fetch = originalFetch;
  }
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
