import type { ViewId } from '../domain/types.js';

export type CommandAction =
  | { readonly type: 'switch'; readonly view: ViewId }
  | { readonly type: 'toggleTree' }
  | { readonly type: 'toggleDock' }
  | { readonly type: 'toggleBio' }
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

const toggleCommands: Readonly<Record<string, CommandAction>> = {
  tree: { type: 'toggleTree' },
  nvimtree: { type: 'toggleTree' },
  e: { type: 'toggleTree' },
  explorer: { type: 'toggleTree' },
  dock: { type: 'toggleDock' },
  side: { type: 'toggleDock' },
  whois: { type: 'toggleBio' },
  bio: { type: 'toggleBio' },
  profile: { type: 'toggleBio' },
};

function toggleCommand(command: string): CommandAction | null {
  return toggleCommands[command] ?? null;
}

export function parseCommand(input: string): CommandAction {
  const command = normalizeCommand(input);
  const view = viewCommands[command];
  if (view) return { type: 'switch', view };
  if (command === 'q' || command === 'quit') return quitAction();
  return toggleCommand(command) ?? { type: 'status', message: `Not an editor command: ${command}` };
}
