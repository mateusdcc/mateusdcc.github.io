import type { NavigationAction } from '../domain/navigation.js';
import type { ViewId } from '../domain/types.js';

export type KeyIntent =
  | { readonly type: 'navigate'; readonly action: NavigationAction }
  | { readonly type: 'switch'; readonly view: ViewId }
  | { readonly type: 'toggleTree' }
  | { readonly type: 'command' }
  | { readonly type: 'escape' }
  | { readonly type: 'none' };

const numberViews: Readonly<Record<string, ViewId>> = {
  '1': 'about',
  '2': 'projects',
  '3': 'changes',
  '4': 'contact',
};

const navActions: Readonly<Record<string, KeyIntent>> = {
  j: { type: 'navigate', action: { type: 'move', delta: 1 } },
  k: { type: 'navigate', action: { type: 'move', delta: -1 } },
  g: { type: 'navigate', action: { type: 'first' } },
  G: { type: 'navigate', action: { type: 'last' } },
  e: { type: 'toggleTree' },
  E: { type: 'toggleTree' },
  ':': { type: 'command' },
  '/': { type: 'command' },
  Escape: { type: 'escape' },
};

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

export function keyIntent(key: string): KeyIntent {
  const view = numberViews[key];
  if (view) return { type: 'switch', view };
  return navActions[key] ?? { type: 'none' };
}
