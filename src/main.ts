import { profile } from './data/profile.js';
import { loadWhoIsMeProfile } from './data/who-is-me.js';
import { copyText, selectElementText } from './ui/clipboard.js';
import { renderApp } from './ui/render.js';
import { hydrateProjectMetadata } from './ui/project-metadata.js';

const root = document.querySelector<HTMLElement>('#app');

function bioElements(): [HTMLElement | null, HTMLButtonElement | null] {
  const overlay = document.querySelector<HTMLElement>('[data-bio-overlay]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-toggle-bio]:not(.bio-modal-close)');
  return [overlay, toggle];
}

function setBioOpen(open: boolean): void {
  const [overlay, toggle] = bioElements();
  if (overlay) overlay.hidden = !open;
  toggle?.setAttribute('aria-expanded', String(open));
}

async function copyEmail(button: HTMLElement): Promise<void> {
  const copied = await copyText(profile.email);
  const email = document.querySelector<HTMLElement>('[data-email]');
  if (!copied && email) selectElementText(email);
  button.textContent = copied ? 'copied' : 'selected';
}

function target(event: Event): HTMLElement | null {
  return event.target instanceof HTMLElement ? event.target : null;
}

function handleClick(event: MouseEvent): void {
  const clicked = target(event);
  if (!clicked) return;
  if (clicked.closest('[data-toggle-bio]')) setBioOpen(Boolean(document.querySelector('[data-bio-overlay]')?.hasAttribute('hidden')));
  if (clicked.matches('[data-bio-overlay]')) setBioOpen(false);
  const copy = clicked.closest<HTMLElement>('[data-copy-email]');
  if (copy) void copyEmail(copy);
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') setBioOpen(false);
}

async function initialize(): Promise<void> {
  if (!root) throw new Error('Missing #app root');
  const currentProfile = await loadWhoIsMeProfile(profile);
  renderApp(root, currentProfile);
  void hydrateProjectMetadata();
  root.addEventListener('click', handleClick);
  document.addEventListener('keydown', handleKeydown);
}

void initialize();
