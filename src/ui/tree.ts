import type { AppState } from '../domain/navigation.js';
import { buildFileTree, type TreeNode } from '../domain/tree.js';
import { escapeHtml } from './escape.js';

function isNodeActive(node: TreeNode, currentView: string): boolean {
  return node.view === currentView;
}

function renderFileNode(node: TreeNode, activeView: string): string {
  const active = isNodeActive(node, activeView) ? ' is-active' : '';
  const icon = node.path.endsWith('.md') ? '📄' : node.path.endsWith('.log') ? '📜' : '📁';
  return `<li class="tree-item file-item${active}"><button type="button" data-view="${node.view}" data-tree-path="${node.path}"><span class="tree-icon" aria-hidden="true">${icon}</span><span class="tree-label">${escapeHtml(node.label)}</span></button></li>`;
}

function renderFolderChildren(node: TreeNode, activeView: string, isOpen: boolean): string {
  if (!isOpen || !node.children) return '';
  const childrenHtml = node.children.map((child) => renderFileNode(child, activeView)).join('');
  return `<ul class="tree-children">${childrenHtml}</ul>`;
}

function renderFolderNode(node: TreeNode, activeView: string, state: AppState): string {
  const isOpen = node.id === 'folder:projects' ? state.projectsOpen : state.changelodOpen;
  const folderKey = node.id === 'folder:projects' ? 'projects' : 'changelod';
  const arrow = isOpen ? '▾' : '▸';
  const folderIcon = isOpen ? '📂' : '📁';
  const active = node.view === activeView ? ' is-active-folder' : '';
  const childrenHtml = renderFolderChildren(node, activeView, isOpen);

  return `<li class="tree-item folder-item${active}"><div class="folder-header"><button type="button" class="folder-toggle" data-toggle-folder="${folderKey}" aria-label="Toggle ${node.label}"><span class="tree-arrow" aria-hidden="true">${arrow}</span><span class="tree-icon" aria-hidden="true">${folderIcon}</span></button><button type="button" class="folder-label-btn" data-view="${node.view}"><span class="tree-label">${escapeHtml(node.label)}</span></button></div>${childrenHtml}</li>`;
}

function renderTreeNode(node: TreeNode, activeView: string, state: AppState): string {
  if (node.type === 'folder') return renderFolderNode(node, activeView, state);
  return renderFileNode(node, activeView);
}

export function renderNvimTree(state: AppState): string {
  if (!state.treeVisible) return '';
  const tree = buildFileTree();
  const nodesHtml = tree.map((node) => renderTreeNode(node, state.view, state)).join('');
  const dockLabel = state.dockPosition === 'left' ? 'DOCK▶' : '◀DOCK';
  return `<aside class="nvim-tree-panel" aria-label="NvimTree File Explorer"><header class="nvim-tree-header"><span>NVIM-TREE</span><div class="tree-header-controls"><button type="button" class="tree-dock-btn" data-toggle-dock aria-label="Toggle tree dock position">${dockLabel}</button><button type="button" class="tree-close-btn" data-toggle-tree aria-label="Close tree">✕</button></div></header><div class="nvim-tree-body"><div class="tree-root-label">mateusdcc/</div><ul class="tree-root-list">${nodesHtml}</ul></div></aside>`;
}
