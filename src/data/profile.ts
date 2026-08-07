import type { Profile } from '../domain/types.js';
import { loadProfileFromMarkdown } from './loader.js';

export const profile: Profile = loadProfileFromMarkdown();
