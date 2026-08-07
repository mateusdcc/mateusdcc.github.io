import type { ChangeEntry, Profile, Project } from '../domain/types.js';
import {
  parseChangelogYaml,
  parseProfileMarkdown,
  parseProjectMarkdown,
} from './parser.js';
import {
  aboutMarkdown,
  allProjectMarkdowns,
  changelogMarkdown,
  contactMarkdown,
  helpMarkdown,
} from './registry.js';

export function loadProfileFromMarkdown(): Profile {
  return parseProfileMarkdown(aboutMarkdown);
}

export function loadProjectsFromMarkdown(): Project[] {
  return allProjectMarkdowns.map(parseProjectMarkdown).filter((p) => !p.hidden);
}

export function loadChangelogFromMarkdown(): ChangeEntry[] {
  return parseChangelogYaml(changelogMarkdown);
}

export function loadContactMarkdown(): string {
  return contactMarkdown;
}

export function loadHelpMarkdown(): string {
  return helpMarkdown;
}
