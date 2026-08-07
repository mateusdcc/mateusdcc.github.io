import type { ChangeEntry } from '../domain/types.js';
import { loadChangelogFromMarkdown } from './loader.js';

export const changes: readonly ChangeEntry[] = loadChangelogFromMarkdown();
