import assert from 'node:assert/strict';
import test from 'node:test';

import { changes } from '../dist-test/data/changelog.js';
import { projects } from '../dist-test/data/projects.js';
import { escapeHtml } from '../dist-test/ui/escape.js';
import { renderView } from '../dist-test/ui/views.js';

test('about view states the engineering focus directly', () => {
  const view = renderView('about');
  const html = view.lines.join(' ');
  assert.match(html, /deterministic tools/i);
  assert.match(html, /agent workflow languages/i);
  assert.doesNotMatch(html, /passionate|expert|mastery/i);
  assert.match(html, /data-view="projects"/);
  assert.doesNotMatch(html, /href="#projects"/);
});

test('projects view includes evidence and safe repository links', () => {
  const view = renderView('projects');
  const html = view.lines.join(' ');
  assert.equal(view.lines.length, projects.length);
  assert.match(html, /DAWL/);
  assert.match(html, /CVT-MAP-Elites/);
  assert.match(html, /rel="noreferrer"/);
  assert.match(html, /github\.com\/mateusdcc\/cuboidify/);
});

test('changes view renders dates and commit links', () => {
  const view = renderView('changes');
  const html = view.lines.join(' ');
  assert.match(html, /2026-08-06/);
  assert.match(html, /commit\/f40fdb2/);
  assert.equal(view.lines.length, changes.length);
});

test('contact view uses direct email instead of a form', () => {
  const view = renderView('contact');
  const html = view.lines.join(' ');
  assert.match(html, /mailto:mateusdc@proton\.me/);
  assert.match(html, /data-copy-email/);
  assert.doesNotMatch(html, /<form/i);
});

test('HTML escaping protects rendered text', () => {
  assert.equal(escapeHtml('<script>"x" & y</script>'), '&lt;script&gt;&quot;x&quot; &amp; y&lt;/script&gt;');
});

import { readFile } from 'node:fs/promises';
import { createState } from '../dist-test/domain/navigation.js';
import { renderApp } from '../dist-test/ui/render.js';

test('document links the complete visual system', async () => {
  const html = await readFile('index.html', 'utf8');
  for (const name of ['base', 'layout', 'components', 'responsive']) {
    assert.match(html, new RegExp(`assets/styles/${name}\\.css`));
  }
});

test('workspace exposes tabs, buffer, and command landmarks', () => {
  const root = { innerHTML: '' };
  renderApp(root, createState('about', 4));
  assert.match(root.innerHTML, /class="tab-line"/);
  assert.match(root.innerHTML, /id="buffer"/);
  assert.match(root.innerHTML, /class="command-line"/);
});
