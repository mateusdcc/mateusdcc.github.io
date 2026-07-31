import assert from 'node:assert/strict';
import test from 'node:test';

import { createState, reduceNavigation } from '../dist-test/domain/navigation.js';
import { parseCommand } from '../dist-test/ui/commands.js';

test('commands resolve views and aliases', () => {
  assert.deepEqual(parseCommand(':projects'), { type: 'switch', view: 'projects' });
  assert.deepEqual(parseCommand('ch'), { type: 'switch', view: 'changes' });
  assert.deepEqual(parseCommand(':h'), { type: 'switch', view: 'help' });
});

test('unknown commands return a status action', () => {
  assert.deepEqual(parseCommand(':deploy'), {
    type: 'status',
    message: 'Not an editor command: deploy',
  });
});

test('quit command explains browser behavior', () => {
  assert.deepEqual(parseCommand(':q'), {
    type: 'status',
    message: 'This buffer lives in your browser. Use the tab close command.',
  });
});

test('row movement remains within bounds', () => {
  const initial = createState('projects', 4);
  const lower = reduceNavigation(initial, { type: 'move', delta: 20 });
  const upper = reduceNavigation(lower, { type: 'move', delta: -20 });
  assert.equal(lower.selectedRow, 3);
  assert.equal(upper.selectedRow, 0);
});

test('first, last, and switch actions update state', () => {
  const state = createState('about', 2);
  const last = reduceNavigation(state, { type: 'last' });
  const first = reduceNavigation(last, { type: 'first' });
  const switched = reduceNavigation(first, {
    type: 'switch',
    view: 'changes',
    rowCount: 8,
  });
  assert.equal(last.selectedRow, 1);
  assert.equal(first.selectedRow, 0);
  assert.deepEqual(switched, createState('changes', 8));
});
