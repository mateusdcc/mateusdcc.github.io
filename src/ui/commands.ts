import type { ViewId } from '../domain/types.js';

export type CommandAction =
  | { readonly type: 'switch'; readonly view: ViewId }
  | { readonly type: 'toggleTree' }
  | { readonly type: 'status'; readonly message: string };

const viewCommands: Readonly<Record<string, ViewId>> = {
  about: 'about',
  a: 'about',
  projects: 'projects',
  p: 'projects',
  changes: 'changes',
  ch: 'changes',
  contact: 'contact',
  c: 'contact',
  help: 'help',
  h: 'help',
};

function normalizeCommand(input: string): string {
  return input.trim().replace(/^:/, '').toLowerCase();
}

function quitAction(): CommandAction {
  return {
    type: 'status',
    message: 'This buffer lives in your browser. Use the tab close command.',
  };
}

export function parseCommand(input: string): CommandAction {
  const command = normalizeCommand(input);
  const view = viewCommands[command];
  if (view) return { type: 'switch', view };
  if (command === 'q' || command === 'quit') return quitAction();
  if (command === 'tree' || command === 'nvimtree' || command === 'e' || command === 'explorer') {
    return { type: 'toggleTree' };
  }
  return { type: 'status', message: `Not an editor command: ${command}` };
}
