import type { ViewId } from './types.js';

export interface AppState {
  readonly view: ViewId;
  readonly selectedRow: number;
  readonly rowCount: number;
  readonly status: string;
}

export type NavigationAction =
  | { readonly type: 'switch'; readonly view: ViewId; readonly rowCount: number }
  | { readonly type: 'move'; readonly delta: number }
  | { readonly type: 'first' }
  | { readonly type: 'last' }
  | { readonly type: 'status'; readonly message: string };

export function createState(view: ViewId = 'about', rowCount = 1): AppState {
  return { view, selectedRow: 0, rowCount: Math.max(1, rowCount), status: '' };
}

function moveRow(state: AppState, delta: number): AppState {
  const target = state.selectedRow + delta;
  const selectedRow = Math.max(0, Math.min(state.rowCount - 1, target));
  return { ...state, selectedRow, status: '' };
}

function switchView(action: Extract<NavigationAction, { type: 'switch' }>): AppState {
  return createState(action.view, action.rowCount);
}

export function reduceNavigation(state: AppState, action: NavigationAction): AppState {
  switch (action.type) {
    case 'switch': return switchView(action);
    case 'move': return moveRow(state, action.delta);
    case 'first': return { ...state, selectedRow: 0, status: '' };
    case 'last': return { ...state, selectedRow: state.rowCount - 1, status: '' };
    case 'status': return { ...state, status: action.message };
  }
}
