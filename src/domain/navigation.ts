import type { ViewId } from './types.js';

export interface AppState {
  readonly view: ViewId;
  readonly selectedRow: number;
  readonly rowCount: number;
  readonly status: string;
  readonly projectsOpen: boolean;
  readonly changelodOpen: boolean;
  readonly treeVisible: boolean;
  readonly bioOpen: boolean;
  readonly dockPosition: 'left' | 'right';
}

export type NavigationAction =
  | { readonly type: 'switch'; readonly view: ViewId; readonly rowCount: number }
  | { readonly type: 'move'; readonly delta: number }
  | { readonly type: 'first' }
  | { readonly type: 'last' }
  | { readonly type: 'status'; readonly message: string }
  | { readonly type: 'toggleFolder'; readonly folder: 'projects' | 'changelod' }
  | { readonly type: 'toggleTree' }
  | { readonly type: 'toggleDock' }
  | { readonly type: 'toggleBio' };

export function createState(
  view: ViewId = 'about',
  rowCount = 1,
  projectsOpen = true,
  changelodOpen = true,
  treeVisible = true,
  bioOpen = false,
  dockPosition: 'left' | 'right' = 'left',
): AppState {
  return {
    view,
    selectedRow: 0,
    rowCount: Math.max(1, rowCount),
    status: '',
    projectsOpen,
    changelodOpen,
    treeVisible,
    bioOpen,
    dockPosition,
  };
}

function moveRow(state: AppState, delta: number): AppState {
  const target = state.selectedRow + delta;
  const selectedRow = Math.max(0, Math.min(state.rowCount - 1, target));
  return { ...state, selectedRow, status: '' };
}

function switchView(state: AppState, action: Extract<NavigationAction, { type: 'switch' }>): AppState {
  return createState(
    action.view,
    action.rowCount,
    state.projectsOpen,
    state.changelodOpen,
    state.treeVisible,
    state.bioOpen,
    state.dockPosition,
  );
}

function toggleFolder(state: AppState, folder: 'projects' | 'changelod'): AppState {
  if (folder === 'projects') return { ...state, projectsOpen: !state.projectsOpen };
  return { ...state, changelodOpen: !state.changelodOpen };
}

function toggleDock(state: AppState): AppState {
  const nextDock = state.dockPosition === 'left' ? 'right' : 'left';
  return { ...state, dockPosition: nextDock };
}

function reduceToggle(state: AppState, action: NavigationAction): AppState {
  if (action.type === 'toggleFolder') return toggleFolder(state, action.folder);
  if (action.type === 'toggleTree') return { ...state, treeVisible: !state.treeVisible };
  if (action.type === 'toggleDock') return toggleDock(state);
  if (action.type === 'toggleBio') return { ...state, bioOpen: !state.bioOpen };
  return state;
}

export function reduceNavigation(state: AppState, action: NavigationAction): AppState {
  if (action.type === 'switch') return switchView(state, action);
  if (action.type === 'move') return moveRow(state, action.delta);
  if (action.type === 'first') return { ...state, selectedRow: 0, status: '' };
  if (action.type === 'last') return { ...state, selectedRow: state.rowCount - 1, status: '' };
  if (action.type === 'status') return { ...state, status: action.message };
  return reduceToggle(state, action);
}
