import assert from 'node:assert/strict';
import test from 'node:test';

import { contentType, safeAssetPath } from '../scripts/serve.mjs';

test('static server maps browser asset content types', () => {
  assert.equal(contentType('index.html'), 'text/html; charset=utf-8');
  assert.equal(contentType('main.js'), 'text/javascript; charset=utf-8');
  assert.equal(contentType('base.css'), 'text/css; charset=utf-8');
});

test('static server contains paths inside dist', () => {
  assert.equal(safeAssetPath('/'), 'dist/index.html');
  assert.equal(safeAssetPath('/assets/js/main.js'), 'dist/assets/js/main.js');
  assert.equal(safeAssetPath('/../../etc/passwd'), null);
});
