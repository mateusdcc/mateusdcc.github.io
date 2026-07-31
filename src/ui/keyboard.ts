import type { NavigationAction } from '../domain/navigation.js';
import type { ViewId } from '../domain/types.js';

export type KeyIntent =
  | { readonly type: 'navigate'; readonly action: NavigationAction }
  | { readonly type: 'switch'; readonly view: ViewId }
  | { readonly type: 'command' }
  | { readonly type: 'escape' }
  | { readonly type: 'none' };

const numberViews: Readonly<Record<string, ViewId>> = {
  '1': 'about',
  '2': 'projects',
  '3': 'changes',
  '4': 'contact',
};

export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
}

export function keyIntent(key: string): KeyIntent {
  const view = numberViews[key];
  if (view) return { type: 'switch', view };
  if (key === 'j') return { type: 'navigate', action: { type: 'move', delta: 1 } };
  if (key === 'k') return { type: 'navigate', action: { type: 'move', delta: -1 } };
  if (key === 'g') return { type: 'navigate', action: { type: 'first' } };
  if (key === 'G') return { type: 'navigate', action: { type: 'last' } };
  if (key === ':' || key === '/') return { type: 'command' };
  if (key === 'Escape') return { type: 'escape' };
  return { type: 'none' };
}
