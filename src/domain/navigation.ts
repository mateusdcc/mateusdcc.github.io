import type { ViewId } from './types.js';

export interface AppState {
  readonly view: ViewId;
  readonly selectedRow: number;
  readonly rowCount: number;
  readonly status: string;
  readonly projectsOpen: boolean;
  readonly changelodOpen: boolean;
  readonly treeVisible: boolean;
}

export type NavigationAction =
  | { readonly type: 'switch'; readonly view: ViewId; readonly rowCount: number }
  | { readonly type: 'move'; readonly delta: number }
  | { readonly type: 'first' }
  | { readonly type: 'last' }
  | { readonly type: 'status'; readonly message: string }
  | { readonly type: 'toggleFolder'; readonly folder: 'projects' | 'changelod' }
  | { readonly type: 'toggleTree' };

export function createState(
  view: ViewId = 'about',
  rowCount = 1,
  projectsOpen = true,
  changelodOpen = true,
  treeVisible = true,
): AppState {
  return {
    view,
    selectedRow: 0,
    rowCount: Math.max(1, rowCount),
    status: '',
    projectsOpen,
    changelodOpen,
    treeVisible,
  };
}

function moveRow(state: AppState, delta: number): AppState {
  const target = state.selectedRow + delta;
  const selectedRow = Math.max(0, Math.min(state.rowCount - 1, target));
  return { ...state, selectedRow, status: '' };
}

function switchView(state: AppState, action: Extract<NavigationAction, { type: 'switch' }>): AppState {
  return createState(action.view, action.rowCount, state.projectsOpen, state.changelodOpen, state.treeVisible);
}

function toggleFolder(state: AppState, folder: 'projects' | 'changelod'): AppState {
  if (folder === 'projects') return { ...state, projectsOpen: !state.projectsOpen };
  return { ...state, changelodOpen: !state.changelodOpen };
}

export function reduceNavigation(state: AppState, action: NavigationAction): AppState {
  switch (action.type) {
    case 'switch': return switchView(state, action);
    case 'move': return moveRow(state, action.delta);
    case 'first': return { ...state, selectedRow: 0, status: '' };
    case 'last': return { ...state, selectedRow: state.rowCount - 1, status: '' };
    case 'status': return { ...state, status: action.message };
    case 'toggleFolder': return toggleFolder(state, action.folder);
    case 'toggleTree': return { ...state, treeVisible: !state.treeVisible };
  }
}
