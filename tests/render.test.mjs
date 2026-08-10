import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { projects } from '../dist-test/data/projects.js';
import { escapeHtml } from '../dist-test/ui/escape.js';
import { renderApp } from '../dist-test/ui/render.js';
import { renderProjectCard } from '../dist-test/ui/views.js';

test('project gallery cards retain repository-backed project details', () => {
  const html = renderProjectCard(projects[0]);
  assert.match(html, /class="project-card"/);
  assert.match(html, /DAWL/);
  assert.match(html, /github\.com\/mateusdcc\/dawl/);
  assert.match(html, /data-project-updated/);
  assert.match(html, /rel="noreferrer"/);
});

test('HTML escaping protects rendered text', () => {
  assert.equal(escapeHtml('<script>"x" & y</script>'), '&lt;script&gt;&quot;x&quot; &amp; y&lt;/script&gt;');
});

test('document links the gallery visual system', async () => {
  const html = await readFile('index.html', 'utf8');
  for (const name of ['base', 'layout', 'components', 'responsive']) {
    assert.match(html, new RegExp(`assets/styles/${name}\\.css`));
  }
  assert.doesNotMatch(html, /assets\/styles\/tree\.css/);
});

test('single page exposes topbar links and gallery sections', () => {
  const root = { innerHTML: '' };
  renderApp(root);
  assert.match(root.innerHTML, /class="top-navigation"/);
  assert.match(root.innerHTML, /MateusDCC Universe/);
  assert.match(root.innerHTML, /Software Engineer/);
  assert.match(root.innerHTML, /id="projects"/);
  assert.match(root.innerHTML, /class="project-grid"/);
  assert.match(root.innerHTML, /id="contact"/);
  assert.doesNotMatch(root.innerHTML, /help\.txt|HELP\.TXT|id="help"/);
  assert.doesNotMatch(root.innerHTML, /nvim-tree-panel/);
});
