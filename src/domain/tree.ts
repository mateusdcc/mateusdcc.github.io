import { changes } from '../data/changelog.js';
import { projects } from '../data/projects.js';
import type { ViewId } from './types.js';

export interface TreeNode {
  readonly id: string;
  readonly label: string;
  readonly type: 'file' | 'folder';
  readonly view: ViewId;
  readonly path: string;
  readonly children?: readonly TreeNode[];
}

export function buildProjectNodes(): readonly TreeNode[] {
  return projects.map((p) => ({
    id: `project:${p.slug}`,
    label: `${p.slug}.md`,
    type: 'file',
    view: `project:${p.slug}` as ViewId,
    path: `projects/${p.slug}.md`,
  }));
}

export function buildChangeNodes(): readonly TreeNode[] {
  return changes.map((c, index) => ({
    id: `change:${index}`,
    label: `${c.date}-${c.project}.log`,
    type: 'file',
    view: `change:${index}` as ViewId,
    path: `changelod/${c.date}-${c.project}.log`,
  }));
}

function rootFiles(): readonly TreeNode[] {
  return [
    { id: 'file:about', label: 'about.md', type: 'file', view: 'about', path: 'about.md' },
    { id: 'file:contact', label: 'contact.txt', type: 'file', view: 'contact', path: 'contact.txt' },
    { id: 'file:help', label: 'help.txt', type: 'file', view: 'help', path: 'help.txt' },
  ];
}

function projectFolderNode(): TreeNode {
  return {
    id: 'folder:projects',
    label: 'projects/',
    type: 'folder',
    view: 'projects',
    path: 'projects/',
    children: buildProjectNodes(),
  };
}

function changeFolderNode(): TreeNode {
  return {
    id: 'folder:changelod',
    label: 'changelod/',
    type: 'folder',
    view: 'changes',
    path: 'changelod/',
    children: buildChangeNodes(),
  };
}

export function buildFileTree(): readonly TreeNode[] {
  return [projectFolderNode(), changeFolderNode(), ...rootFiles()];
}
