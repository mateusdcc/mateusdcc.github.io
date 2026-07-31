import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const roots = ['src', 'scripts', 'tests'];
const extensions = new Set(['.ts', '.mjs', '.css', '.sh']);
const maxLines = 199;
const maxFunctionLines = 20;
const maxBranches = 8;
const namedFunction = /^(export\s+)?(async\s+)?function\s+\w+/;
const arrowFunction = /^(export\s+)?const\s+\w+\s*=.*=>\s*\x7b/;
const methodFunction = /^\w+\(.*\)\s*\x7b/;
const branchPattern = new RegExp('\\b(if|for|while|case|catch)\\b|&&|\\|\\||\\?', 'g');

async function directoryFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => entryFiles(directory, entry)));
  return files.flat();
}

async function entryFiles(directory, entry) {
  const path = join(directory, entry.name);
  if (entry.isDirectory()) return directoryFiles(path);
  return extensions.has(extname(path)) ? [path] : [];
}

async function existingRootFiles(root) {
  try {
    return await directoryFiles(root);
  } catch (error) {
    return error.code === 'ENOENT' ? [] : Promise.reject(error);
  }
}

function beginsFunction(line) {
  const text = line.trim();
  return namedFunction.test(text)
    || arrowFunction.test(text)
    || methodFunction.test(text);
}

function codeOnly(line) {
  return line.replace(/(['"`])(?:\\.|(?!\1).)*\1/g, '');
}

function braceDelta(line) {
  const code = codeOnly(line);
  return (code.match(/\{/g) ?? []).length - (code.match(/\}/g) ?? []).length;
}

function functionEnd(lines, start) {
  let depth = 0;
  for (let index = start; index < lines.length; index += 1) {
    depth += braceDelta(lines[index] ?? '');
    if (depth === 0 && index > start) return index;
  }
  return lines.length - 1;
}

function branchCount(lines) {
  const text = lines.map(codeOnly).join('\n');
  const matches = text.match(branchPattern);
  return matches ? matches.length : 0;
}

function functionProblems(path, lines) {
  const problems = [];
  for (let index = 0; index < lines.length; index += 1) {
    if (!beginsFunction(lines[index] ?? '')) continue;
    const end = functionEnd(lines, index);
    const body = lines.slice(index, end + 1);
    if (body.length > maxFunctionLines) problems.push(`${path}:${index + 1} function has ${body.length} lines`);
    if (branchCount(body) > maxBranches) problems.push(`${path}:${index + 1} function exceeds complexity ${maxBranches}`);
    index = end;
  }
  return problems;
}

async function inspectFile(path) {
  const lines = (await readFile(path, 'utf8')).split('\n');
  const problems = functionProblems(path, lines);
  if (lines.length > maxLines) problems.push(`${path} has ${lines.length} lines`);
  return problems;
}

async function checkQuality() {
  const groups = await Promise.all(roots.map(existingRootFiles));
  const problems = (await Promise.all(groups.flat().map(inspectFile))).flat();
  if (problems.length === 0) return console.log('quality checks passed');
  problems.forEach((problem) => console.error(problem));
  process.exitCode = 1;
}

await checkQuality();
