import { profile } from '../data/profile.js';
import type { AppState } from '../domain/navigation.js';
import type { ViewId } from '../domain/types.js';
import { escapeHtml } from './escape.js';
import { renderNvimTree } from './tree.js';
import { renderView } from './views.js';

const tabs: readonly [ViewId, string][] = [
  ['about', 'about.md'],
  ['projects', 'projects/'],
  ['changes', 'changelod/'],
  ['contact', 'contact.txt'],
];

function isTabActive(tabView: ViewId, activeView: ViewId): boolean {
  if (tabView === activeView) return true;
  if (tabView === 'projects' && activeView.startsWith('project:')) return true;
  if (tabView === 'changes' && activeView.startsWith('change:')) return true;
  return false;
}

function renderTab([view, label]: readonly [ViewId, string], active: ViewId): string {
  const selected = isTabActive(view, active) ? ' aria-current="page"' : '';
  return `<button type="button" data-view="${view}"${selected}>${label}</button>`;
}

function renderLine(html: string, index: number, selected: number): string {
  const active = index === selected ? ' is-selected' : '';
  const line = String(index + 1).padStart(2, '0');
  return `<div class="buffer-line${active}" data-row-index="${index}"><span class="line-number" aria-hidden="true">${line}</span><div class="line-content">${html}</div></div>`;
}

function renderBuffer(state: AppState): string {
  const view = renderView(state.view);
  const lines = view.lines.map((line, index) => renderLine(line, index, state.selectedRow));
  return `<main class="buffer" id="buffer" tabindex="-1" aria-label="${escapeHtml(view.title)}">${lines.join('')}</main>`;
}

function renderStatus(state: AppState): string {
  const view = renderView(state.view);
  const position = `${state.selectedRow + 1}/${state.rowCount}`;
  const message = state.status || 'NORMAL';
  return `<div class="status-line"><div class="status-mode"><span class="mode-badge">NORMAL</span><strong>${escapeHtml(message)}</strong></div><span>${view.fileName}</span><span>${position}</span></div>`;
}

function renderCommand(): string {
  return '<form class="command-line" data-command-form><label for="command-input">:</label><input id="command-input" name="command" autocomplete="off" spellcheck="false" aria-label="Vim command"><button type="submit">run</button></form>';
}

function renderBioModal(): string {
  const email = escapeHtml(profile.email);
  const focusHtml = profile.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return `<div class="bio-modal-overlay" data-close-bio-overlay><div class="bio-modal-window" role="dialog" aria-modal="true" aria-labelledby="bio-title"><header class="bio-modal-header"><span id="bio-title">:whois profile buffer</span><button type="button" class="bio-modal-close" data-toggle-bio aria-label="Close bio modal">[X] Close</button></header><div class="bio-modal-body"><div class="profile-identity-area"><div class="profile-avatar">MC</div><div class="profile-details"><div class="profile-name">${escapeHtml(profile.name)}</div><div class="profile-role">Systems Engineer @mateusdcc</div><div class="profile-description">${escapeHtml(profile.positioning)}</div></div></div><div class="panel-block"><div class="panel-title">FOCUS AREAS</div><ul class="plain-list">${focusHtml}</ul></div><div class="panel-block"><div class="panel-title">DIRECT CONTACT</div><div class="contact-row"><a href="mailto:${email}">${email}</a> · <a href="${escapeHtml(profile.github)}" target="_blank" rel="noreferrer">github.com/mateusdcc</a></div></div></div><footer class="bio-modal-footer"><span>Press Esc or [X] Close to dismiss</span><span>:q</span></footer></div></div>`;
}

export function renderApp(root: HTMLElement, state: AppState): void {
  const tabHtml = tabs.map((tab) => renderTab(tab, state.view)).join('');
  const treeHtml = renderNvimTree(state);
  const toggleLabel = state.treeVisible ? '◀ tree' : '▶ tree';
  const treeToggleBtn = `<button type="button" class="tree-toggle-btn" data-toggle-tree aria-label="Toggle NvimTree">${toggleLabel}</button>`;
  const bioToggleBtn = `<button type="button" class="bio-toggle-btn" data-toggle-bio aria-label="Toggle bio modal">:WHOIS</button>`;
  const bioModalHtml = state.bioOpen ? renderBioModal() : '';
  const dockClass = state.dockPosition === 'right' ? ' dock-right' : '';

  root.innerHTML = `<section class="editor-shell"><header class="editor-title"><span>mateus://portfolio</span><div class="editor-header-controls">${bioToggleBtn}${treeToggleBtn}<span>utf-8</span></div></header><nav class="tab-line" aria-label="Portfolio buffers">${tabHtml}</nav><div class="editor-workspace${dockClass}">${treeHtml}${renderBuffer(state)}</div>${renderStatus(state)}${renderCommand()}${bioModalHtml}</section>`;
}
