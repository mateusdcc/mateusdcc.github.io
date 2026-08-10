import {
  aboutMarkdown,
  changelogMarkdown,
  contactMarkdown,
} from './registry-base.js';
import { generatedProjectMarkdowns } from './registry-projects.generated.js';

export {
  aboutMarkdown,
  changelogMarkdown,
  contactMarkdown,
};

export const allProjectMarkdowns: readonly string[] = generatedProjectMarkdowns;
