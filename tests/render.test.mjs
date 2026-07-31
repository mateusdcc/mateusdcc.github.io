import assert from 'node:assert/strict';
import test from 'node:test';

import { escapeHtml } from '../dist-test/ui/escape.js';
import { renderView } from '../dist-test/ui/views.js';

test('about view states the engineering focus directly', () => {
  const view = renderView('about');
  const html = view.lines.join(' ');
  assert.match(html, /deterministic tools/i);
  assert.match(html, /repository analysis/i);
  assert.doesNotMatch(html, /passionate|expert|mastery/i);
});

test('projects view includes evidence and safe repository links', () => {
  const view = renderView('projects');
  const html = view.lines.join(' ');
  assert.equal(view.lines.length, 4);
  assert.match(html, /Code Sentinel/);
  assert.match(html, /CVT-MAP-Elites/);
  assert.match(html, /rel="noreferrer"/);
  assert.match(html, /github\.com\/mateusdcc\/cuboidify/);
});

test('changes view renders dates and commit links', () => {
  const view = renderView('changes');
  const html = view.lines.join(' ');
  assert.match(html, /2026-07-30/);
  assert.match(html, /commit\/fd37cda/);
  assert.equal(view.lines.length, 4);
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
