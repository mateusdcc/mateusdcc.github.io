import type { ChangeEntry, Profile, ProfileLink, Project } from '../domain/types.js';
export interface FrontmatterResult {
  readonly data: Record<string, string | Array<Record<string, string>>>;
  readonly body: string;
}
function parseYamlValue(val: string): string {
  return val.trim().replace(/^['"]|['"]$/g, '');
}
function extractFrontmatterBlocks(text: string): { rawYaml: string; body: string } {
  const normalized = text.replace(/\r\n/g, '\n').trim();
  if (!normalized.startsWith('---')) return { rawYaml: '', body: normalized };
  const endIdx = normalized.indexOf('\n---', 3);
  if (endIdx === -1) return { rawYaml: '', body: normalized };
  return {
    rawYaml: normalized.slice(3, endIdx).trim(),
    body: normalized.slice(endIdx + 4).trim(),
  };
}
function parseArrayItem(line: string, array: Array<Record<string, string>>): Record<string, string> | null {
  const trimmed = line.trim();
  const colon = trimmed.slice(2).indexOf(':');
  if (colon === -1) return null;
  const key = trimmed.slice(2, colon + 2).trim();
  const val = parseYamlValue(trimmed.slice(colon + 3));
  const obj = { [key]: val };
  array.push(obj);
  return obj;
}
function parseKeyValue(line: string): { key: string; val: string } | null {
  const cleanLine = line.trim().replace(/^- /, '');
  const colon = cleanLine.indexOf(':');
  if (colon === -1) return null;
  return {
    key: cleanLine.slice(0, colon).trim(),
    val: parseYamlValue(cleanLine.slice(colon + 1)),
  };
}

interface LoopState {
  currentKey: string;
  currentArray: Array<Record<string, string>> | null;
  currentObj: Record<string, string> | null;
}
function handleTopLevelLine(line: string, data: Record<string, any>, state: LoopState): void {
  if (state.currentArray && state.currentKey) data[state.currentKey] = state.currentArray;
  state.currentArray = null;
  const kv = parseKeyValue(line);
  if (!kv) return;
  state.currentKey = kv.key;
  if (kv.val) {
    data[kv.key] = kv.val;
  } else {
    state.currentArray = [];
    data[kv.key] = state.currentArray;
  }
}
function processYamlLine(line: string, data: Record<string, any>, state: LoopState): void {
  if (!line.trim()) return;
  if (line.startsWith('  - ') && state.currentArray) {
    state.currentObj = parseArrayItem(line, state.currentArray);
  } else if (line.startsWith('    ') && state.currentObj) {
    const kv = parseKeyValue(line);
    if (kv) state.currentObj[kv.key] = kv.val;
  } else {
    handleTopLevelLine(line, data, state);
  }
}
export function parseFrontmatter(text: string): FrontmatterResult {
  const { rawYaml, body } = extractFrontmatterBlocks(text);
  if (!rawYaml) return { data: {}, body };
  const data: Record<string, string | Array<Record<string, string>>> = {};
  const state: LoopState = { currentKey: '', currentArray: null, currentObj: null };

  for (const line of rawYaml.split('\n')) {
    processYamlLine(line, data, state);
  }
  if (state.currentArray && state.currentKey && !(state.currentKey in data)) {
    data[state.currentKey] = state.currentArray;
  }
  return { data, body };
}

export function extractListItems(markdown: string): string[] {
  const items: string[] = [];
  for (const line of markdown.split('\n')) {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      items.push(trimmed.slice(2).trim());
    }
  }
  return items;
}

function strProp(data: Record<string, any>, key: string, fallback = ''): string {
  const val = data[key];
  return typeof val === 'string' ? val : fallback;
}

function numProp(data: Record<string, any>, key: string, fallback = 0): number {
  const val = data[key];
  if (typeof val === 'number') return val;
  const parsed = Number(val);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function projectLinksFromData(data: Record<string, any>): Array<{ label: string; url: string }> {
  const rawLinks = Array.isArray(data.links) ? data.links : [];
  const repo = strProp(data, 'repository');
  return rawLinks.map((link) => ({
    label: strProp(link, 'label', 'source'),
    url: strProp(link, 'url', repo),
  }));
}

function profileLinksFromData(data: Record<string, any>): ProfileLink[] {
  const rawLinks = Array.isArray(data.links) ? data.links : [];
  return rawLinks.map((link) => ({
    id: strProp(link, 'id'),
    label: strProp(link, 'label'),
    url: strProp(link, 'url'),
  }));
}

function parseTechList(techStr: unknown): string[] {
  if (typeof techStr !== 'string') return [];
  return techStr.split(',').map((t) => t.trim()).filter(Boolean);
}

function boolProp(data: Record<string, any>, key: string): boolean {
  const val = data[key];
  return val === true || val === 'true';
}

function buildProjectObject(data: Record<string, any>, body: string): Project {
  return {
    slug: strProp(data, 'slug'),
    title: strProp(data, 'title'),
    summary: strProp(data, 'summary'),
    problem: strProp(data, 'problem'),
    evidence: extractListItems(body),
    technologies: parseTechList(data.technologies),
    repository: strProp(data, 'repository'),
    links: projectLinksFromData(data),
    status: strProp(data, 'status', 'active') as Project['status'],
    createdAt: strProp(data, 'createdAt'),
    stars: numProp(data, 'stars'),
    hidden: boolProp(data, 'hidden'),
  };
}

export function parseProjectMarkdown(markdown: string): Project {
  const { data, body } = parseFrontmatter(markdown);
  return buildProjectObject(data, body);
}

export function parseProfileMarkdown(markdown: string): Profile {
  const { data, body } = parseFrontmatter(markdown);
  const firstBlock = body.split('\n\n')[0];
  const positioning = firstBlock ? firstBlock.replace(/^#\s*/, '').trim() : '';
  return {
    schema: strProp(data, 'schema'), version: numProp(data, 'version'), id: strProp(data, 'id'),
    name: strProp(data, 'name'), handle: strProp(data, 'handle'),
    role: strProp(data, 'role'), avatar: strProp(data, 'avatar'),
    summary: strProp(data, 'summary'), bio: strProp(data, 'bio'),
    operatingPrinciple: strProp(data, 'operatingPrinciple'), website: strProp(data, 'website'),
    links: profileLinksFromData(data), context: { title: strProp(data, 'contextTitle'), description: strProp(data, 'contextDescription') },
    positioning, focus: extractListItems(body), email: strProp(data, 'email'), github: strProp(data, 'github'),
  };
}

function parseSingleChangelogEntry(block: string): ChangeEntry | null {
  const text = block.trim();
  if (!text) return null;
  const { data } = parseFrontmatter(`---\n${text}\n---`);
  if (!data.date || !data.project) return null;
  return {
    date: strProp(data, 'date'),
    project: strProp(data, 'project'),
    kind: strProp(data, 'kind', 'feature') as ChangeEntry['kind'],
    summary: strProp(data, 'summary'),
    url: strProp(data, 'url'),
  };
}

export function parseChangelogYaml(yamlText: string): ChangeEntry[] {
  const entries: ChangeEntry[] = [];
  const blocks = yamlText.split(/\n(?=- date:)/);
  for (const block of blocks) {
    const entry = parseSingleChangelogEntry(block);
    if (entry) entries.push(entry);
  }
  return entries;
}
