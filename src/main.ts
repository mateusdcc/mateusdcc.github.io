import { profile } from './data/profile.js';
import { createState, reduceNavigation, type NavigationAction } from './domain/navigation.js';
import type { ViewId } from './domain/types.js';
import { copyText, selectElementText } from './ui/clipboard.js';
import { parseCommand, type CommandAction } from './ui/commands.js';
import { isEditableTarget, keyIntent } from './ui/keyboard.js';
import { renderApp } from './ui/render.js';
import { renderView } from './ui/views.js';

const root = document.querySelector<HTMLElement>('#app');
let state = createState('about', rowCount('about'));

function rowCount(view: ViewId): number {
  return renderView(view).lines.length;
}

function draw(): void {
  if (!root) return;
  renderApp(root, state);
  document.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
}

function apply(action: NavigationAction): void {
  state = reduceNavigation(state, action);
  draw();
}

function switchView(view: ViewId): void {
  apply({ type: 'switch', view, rowCount: rowCount(view) });
}

function applyCommand(action: CommandAction): void {
  if (action.type === 'switch') return switchView(action.view);
  apply(action);
}

function focusCommand(prefix = ''): void {
  const input = document.querySelector<HTMLInputElement>('#command-input');
  input?.focus();
  if (input) input.value = prefix;
}

async function copyEmail(button: HTMLElement): Promise<void> {
  const copied = await copyText(profile.email);
  const email = document.querySelector<HTMLElement>('[data-email]');
  if (!copied && email) selectElementText(email);
  button.textContent = copied ? 'copied' : 'selected';
}

function clickTarget(event: MouseEvent): HTMLElement | null {
  return event.target instanceof HTMLElement ? event.target : null;
}

function handleFolderClick(target: HTMLElement | null): boolean {
  if (!target) return false;
  const btn = target.closest<HTMLElement>('[data-toggle-folder]');
  if (!btn || !btn.dataset.toggleFolder) return false;
  apply({ type: 'toggleFolder', folder: btn.dataset.toggleFolder as 'projects' | 'changelod' });
  return true;
}

function handleControlsClick(target: HTMLElement | null): boolean {
  if (!target) return false;
  if (target.closest('[data-toggle-tree]')) {
    apply({ type: 'toggleTree' });
    return true;
  }
  if (target.closest('[data-toggle-dock]')) {
    apply({ type: 'toggleDock' });
    return true;
  }
  if (target.closest('[data-toggle-bio]') || target.classList.contains('bio-modal-overlay')) {
    apply({ type: 'toggleBio' });
    return true;
  }
  return false;
}

function handleClick(event: MouseEvent): void {
  const target = clickTarget(event);
  if (handleFolderClick(target) || handleControlsClick(target)) return;
  const tab = target ? target.closest<HTMLElement>('[data-view]') : null;
  const copy = target ? target.closest<HTMLElement>('[data-copy-email]') : null;
  if (tab && tab.dataset.view) switchView(tab.dataset.view as ViewId);
  if (copy) void copyEmail(copy);
}

function handleSubmit(event: SubmitEvent): void {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  const input = form.elements.namedItem('command');
  if (input instanceof HTMLInputElement) applyCommand(parseCommand(input.value));
}

function handleIntent(key: string): boolean {
  const intent = keyIntent(key);
  if (intent.type === 'none') return false;
  if (intent.type === 'command') focusCommand(key);
  if (intent.type === 'switch') switchView(intent.view);
  if (intent.type === 'toggleTree') apply({ type: 'toggleTree' });
  if (intent.type === 'navigate') apply(intent.action);
  if (intent.type === 'escape') {
    if (state.bioOpen) apply({ type: 'toggleBio' });
    else (document.activeElement as HTMLElement | null)?.blur();
  }
  return true;
}

function handleKeydown(event: KeyboardEvent): void {
  if (isEditableTarget(event.target) && event.key !== 'Escape') return;
  if (handleIntent(event.key)) event.preventDefault();
}

function initialize(): void {
  if (!root) throw new Error('Missing #app root');
  root.addEventListener('click', handleClick);
  root.addEventListener('submit', handleSubmit);
  document.addEventListener('keydown', handleKeydown);
  draw();
}

initialize();
