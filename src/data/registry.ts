import {
  aboutMarkdown,
  changelogMarkdown,
  contactMarkdown,
  helpMarkdown,
} from './registry-base.js';
import { projectsPartA } from './registry-projects-a.js';
import { projectsPartB } from './registry-projects-b.js';
import { projectsPartC } from './registry-projects-c.js';

export {
  aboutMarkdown,
  changelogMarkdown,
  contactMarkdown,
  helpMarkdown,
};

export const allProjectMarkdowns: readonly string[] = [
  ...projectsPartA,
  ...projectsPartB,
  ...projectsPartC,
];
