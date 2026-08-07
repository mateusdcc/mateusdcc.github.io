import type { Project } from '../domain/types.js';
import { loadProjectsFromMarkdown } from './loader.js';

export const projects: readonly Project[] = loadProjectsFromMarkdown();
