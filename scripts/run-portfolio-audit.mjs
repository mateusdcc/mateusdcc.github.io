import { execFile } from 'node:child_process';
import { readFile, readdir, mkdir, writeFile, realpath, lstat } from 'node:fs/promises';
import { promisify } from 'node:util';
import { dirname, join, resolve, relative, sep } from 'node:path';

const exec = promisify(execFile);
const MAX_REPOS = 100;
const MAX_README_BYTES = 200_000;
const MAX_EVIDENCE = 8;
const OWNER_PATTERN = /^[A-Za-z0-9-]+$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REPOSITORY_PATTERN = /^https:\/\/github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+)\/?$/;
const ALLOWED_GH_OPERATIONS = new Set(['repo:list', 'api:readme']);
const paths = { projects: 'content/projects', candidates: 'content/projects/.candidates', generated: 'src/data/registry-projects.generated.ts' };

function safePath(root, child) {
  const workspace = resolve(root); const target = resolve(workspace, child);
  if (target !== workspace && !target.startsWith(`${workspace}${sep}`)) throw new Error(`path escapes workspace: ${child}`);
  return target;
}

async function safeExisting(root, child) {
  const workspace = resolve(root); const target = safePath(workspace, child); const actual = await realpath(target);
  if (actual !== workspace && !actual.startsWith(`${workspace}${sep}`)) throw new Error(`symlink escapes workspace: ${child}`);
  return target;
}
async function safeWritable(root, child) {
  const target = safePath(root, child); await mkdir(dirname(target), { recursive: true });
  await safeExisting(root, dirname(relative(root, target)));
  try { if ((await lstat(target)).isSymbolicLink()) throw new Error(`symlink target is not writable: ${child}`); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  return target;
}
function assertWorkspace(root) {
  for (const path of ['content/projects', 'src/data']) safePath(root, path);
}

function text(value) { return typeof value === 'string' ? value.replace(/[\u0000\r\n]+/g, ' ').trim() : ''; }
function list(value) { return Array.isArray(value) ? value.map(text).filter(Boolean) : typeof value === 'string' ? value.split(',').map(text).filter(Boolean) : []; }
function slugify(value) { return text(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

function optionValue(argv, index) {
  const value = argv[index + 1];
  return value?.startsWith('--') ? true : (value ?? true);
}
function setOption(args, argv, index) {
  const key = argv[index]; if (!key?.startsWith('--')) return false;
  const name = key.slice(2); args[name] = optionValue(argv, index); return args[name] !== true;
}
function parseArgs(argv) {
  const phase = argv[0]?.startsWith('-') ? 'prepare' : (argv[0] ?? 'prepare'); const args = { phase };
  for (let index = phase === argv[0] ? 1 : 0; index < argv.length; index += 1) if (setOption(args, argv, index)) index += 1;
  return args;
}

const firstText = (...values) => values.map(text).find(Boolean) ?? '';
const evidenceFor = (source, record) => list(source.evidence?.length ? source.evidence : bullets(record.readme));
const technologiesFor = (source, record) => list(source.technologies || source.primaryLanguage?.name || record.primaryLanguage?.name || record.language);
function cardFromRecord(record) {
  const source = record.card || record;
  const evidence = evidenceFor(source, record);
  const technologies = technologiesFor(source, record);
  return { slug: firstText(source.slug, slugify(source.name ?? record.name)), title: firstText(source.title, source.name), summary: firstText(source.summary, source.description), problem: text(source.problem), technologies, repository: firstText(source.repository, source.url, source.html_url), status: firstText(source.status, 'maintained'), createdAt: firstText(source.createdAt, source.created_at), stars: Number(firstText(source.stars, source.stargazers_count, '0')), evidence: evidence.slice(0, MAX_EVIDENCE) };
}

const bullets = (readme) => text(readme).split('  ').flatMap((part) => part.split('\n')).map((line) => line.replace(/^\s*[-*]\s+/, '').trim()).filter((line) => line.length > 20).slice(0, MAX_EVIDENCE);
const slugReason = (card) => SLUG_PATTERN.test(card.slug) ? '' : 'invalid_slug';
const ownerReason = (match, owner) => !match ? 'invalid_repository' : match[1].toLowerCase() === owner.toLowerCase() ? '' : 'repository_owner_mismatch';
const statusReason = (card) => ['active', 'maintained', 'archive'].includes(card.status) ? '' : 'invalid_status';
const contentReasons = (card) => [card.evidence.length < 2 ? 'insufficient_evidence' : '', card.technologies.length ? '' : 'missing_technologies'];
function validateCard(card, owner, hidden = new Set()) {
  const required = ['slug', 'title', 'summary', 'problem', 'repository', 'createdAt'];
  const missing = required.filter((key) => !text(card[key])).map((key) => `missing_${key}`);
  const match = REPOSITORY_PATTERN.exec(text(card.repository));
  const hiddenReason = hidden.has(card.slug) || text(card.hidden).toLowerCase() === 'true' ? 'hidden_project' : '';
  return [...missing, slugReason(card), ownerReason(match, owner), statusReason(card), ...contentReasons(card), hiddenReason].filter(Boolean);
}

function renderCard(card) {
  const lines = ['---', `slug: ${card.slug}`, `title: ${card.title}`, `summary: ${card.summary}`, `problem: ${card.problem}`, `technologies: ${card.technologies.join(', ')}`, `repository: ${card.repository}`, `status: ${card.status}`, `createdAt: ${card.createdAt}`, `stars: ${Number.isFinite(card.stars) ? card.stars : 0}`, 'links:', '  - label: source', `    url: ${card.repository}`, '---', '', ...card.evidence.map((item) => `- ${item}`), ''];
  return `${lines.join('\n')}`;
}

async function hiddenEntries(root, directory) {
  try { await safeExisting(root, directory); return await readdir(directory, { withFileTypes: true }); } catch (error) { if (error.code === 'ENOENT') return []; throw error; }
}
async function hiddenSlugs(root) {
  const locations = [`${paths.projects}/.hidden`, paths.projects]; const slugs = new Set();
  for (const location of locations) { const directory = safePath(root, location); const entries = await hiddenEntries(root, directory); const files = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md'));
    for (const entry of files) { const body = await readFile(join(directory, entry.name), 'utf8'); const fileSlug = entry.name.slice(0, -3); const slug = body.match(/^slug:\s*([^\s]+)$/m)?.[1] || fileSlug; if (location.endsWith('.hidden') || /^hidden:\s*true$/m.test(body)) slugs.add(slug); }
  }
  return slugs;
}

async function gh(args, root) {
  const operation = args[0] === 'repo' && args[1] === 'list' ? 'repo:list' : args[0] === 'api' && /^repos\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/readme$/.test(args[1] ?? '') ? 'api:readme' : '';
  if (!ALLOWED_GH_OPERATIONS.has(operation)) throw new Error('tool command is not allowlisted');
  return (await exec('gh', args, { cwd: root, maxBuffer: MAX_README_BYTES })).stdout;
}

async function retry(task, attempts = 2) {
  let failure;
  for (let count = 0; count < attempts; count += 1) try { return await task(); } catch (error) { failure = error; }
  throw failure;
}

async function discover(owner, root) {
  const args = ['repo', 'list', owner, '--visibility', 'public', '--limit', String(MAX_REPOS), '--json', 'nameWithOwner,name,url,description,pushedAt,createdAt,primaryLanguage,isFork,isArchived'];
  const data = JSON.parse(await retry(() => gh(args, root)));
  return data.slice(0, MAX_REPOS).filter((repo) => repo.nameWithOwner?.split('/')[0].toLowerCase() === owner.toLowerCase());
}

async function enrich(repo, root, owner) {
  if (repo.card || repo.evidence || repo.readme) return repo;
  const full = text(repo.nameWithOwner || `${owner}/${repo.name}`);
  if (!/^([A-Za-z0-9-]+)\/([A-Za-z0-9_.-]+)$/.test(full)) throw new Error('invalid repository identifier');
  const raw = await retry(() => gh(['api', `repos/${full}/readme`, '--jq', '.content'], root));
  return { ...repo, readme: Buffer.from(raw.trim(), 'base64').toString('utf8').slice(0, MAX_README_BYTES) };
}

function resultBase(phase, owner) { return { contract: 'portfolio-audit/v1', phase, owner, inspected: 0, accepted: [], rejected: [], filesModified: [] }; }

function auditFailure(repo, error) { const source = repo.card || repo; return { repository: firstText(source.repository, source.url, source.nameWithOwner, source.name, repo.name), reason: error.code ?? 'audit_failed', detail: text(error.message) }; }
function repositoryKey(record) { const source = record.card || record; return text(source.repository || source.url || source.html_url || source.nameWithOwner).toLowerCase().replace(/\/$/, ''); }
function metadataReasons(repo) {
  const checks = [['fork', repo.isFork || repo.fork], ['shallow', repo.shallow || repo.isShallow], ['abandoned', repo.abandoned || repo.isAbandoned || repo.isArchived], ['unsupported', repo.unsupported || repo.supported === false || repo.supportStatus === 'unsupported']];
  return checks.filter(([, invalid]) => invalid).map(([reason]) => reason);
}
async function auditRecord(repo, root, owner, hidden) {
  const metadata = metadataReasons(repo); if (metadata.length) throw Object.assign(new Error(metadata.join(',')), { code: metadata.join(',') });
  const card = cardFromRecord(await enrich(repo, root, owner)); const reasons = validateCard(card, owner, hidden);
  if (reasons.length) throw Object.assign(new Error(reasons.join(',')), { code: reasons.join(',') });
  return card;
}
async function stageCard(root, card, dryRun, result) {
  const child = `${paths.candidates}/${card.slug}.md`; const path = safePath(root, child); if (dryRun) return relative(root, path);
  await safeWritable(root, child); await writeFile(path, renderCard(card)); result.filesModified.push(relative(root, path)); return relative(root, path);
}
export async function prepareCandidates({ root = process.cwd(), owner = 'mateusdcc', records, dryRun = false } = {}) {
  assertWorkspace(root); if (!OWNER_PATTERN.test(owner)) throw new Error('invalid owner');
  const repos = records ?? await discover(owner, root); const hidden = await hiddenSlugs(root); const result = resultBase('prepare', owner); const seen = new Set();
  for (const repo of repos.slice(0, MAX_REPOS)) { result.inspected += 1; try { const key = repositoryKey(repo); if (key && seen.has(key)) throw Object.assign(new Error('duplicate'), { code: 'duplicate' }); if (key) seen.add(key); const card = await auditRecord(repo, root, owner, hidden); const path = await stageCard(root, card, dryRun, result); result.accepted.push({ repository: card.repository, slug: card.slug, path }); } catch (error) { result.rejected.push(auditFailure(repo, error)); } }
  return result;
}

function parseCard(markdown) {
  const fields = Object.fromEntries([...markdown.matchAll(/^([a-zA-Z][\w]*):\s*(.+)$/gm)].map((match) => [match[1], match[2].trim()]));
  const evidence = markdown.split('\n').filter((line) => /^[-*]\s+/.test(line)).map((line) => line.replace(/^[-*]\s+/, '').trim());
  return { ...fields, technologies: list(fields.technologies), evidence, stars: Number(fields.stars ?? 0) };
}

async function candidateFiles(root) {
  const directory = safePath(root, paths.candidates); let entries = [];
  try { await safeExisting(root, paths.candidates); entries = await readdir(directory, { withFileTypes: true }); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md')).map((entry) => entry.name).sort();
}

async function promoteCandidate(root, owner, hidden, name, seen) {
  const child = `${paths.candidates}/${name}`; const candidate = await safeExisting(root, child); const card = parseCard(await readFile(candidate, 'utf8'));
  const reasons = validateCard(card, owner, hidden); if (slugify(name.slice(0, -3)) !== card.slug) reasons.push('filename_slug_mismatch');
  if (seen.has(card.slug)) reasons.push('duplicate');
  if (reasons.length) throw Object.assign(new Error(reasons.join(',')), { code: reasons.join(',') });
  seen.add(card.slug); const targetChild = `${paths.projects}/${card.slug}.md`; const target = await safeWritable(root, targetChild); await writeFile(target, renderCard(card));
  return { slug: card.slug, path: relative(root, target) };
}
export async function integrateCandidates({ root = process.cwd(), owner = 'mateusdcc' } = {}) {
  assertWorkspace(root); const hidden = await hiddenSlugs(root); const result = resultBase('integrate', owner); const seen = new Set();
  for (const name of await candidateFiles(root)) { result.inspected += 1; try { const item = await promoteCandidate(root, owner, hidden, name, seen); result.accepted.push(item); result.filesModified.push(item.path); } catch (error) { result.rejected.push({ path: `${paths.candidates}/${name}`, reason: error.code ?? 'invalid_candidate', detail: text(error.message) }); } }
  await syncCanonicalRegistry(root); result.filesModified.push(paths.generated); return result;
}

export async function syncCanonicalRegistry(root = process.cwd()) {
  assertWorkspace(root); const directory = safePath(root, paths.projects); const entries = await readdir(directory, { withFileTypes: true }); const names = entries.filter((entry) => entry.isFile() && entry.name.endsWith('.md')).map((entry) => entry.name).sort(); const markdowns = await Promise.all(names.map((name) => readFile(safePath(root, `${paths.projects}/${name}`), 'utf8'))); const source = `// Generated by scripts/run-portfolio-audit.mjs. Do not edit manually.\nexport const generatedProjectMarkdowns: readonly string[] = ${JSON.stringify(markdowns, null, 2)};\n`; const target = await safeWritable(root, paths.generated); await writeFile(target, source); return names;
}

async function loadRecords(root, input) { const path = safePath(root, input); const data = JSON.parse(await readFile(path, 'utf8')); return Array.isArray(data) ? data : data.repositories ?? []; }
function resultPath(root, path) {
  const target = safePath(root, path); const hidden = safePath(root, `${paths.projects}/.hidden`); const changelog = safePath(root, 'content/changelog.md');
  if (target === changelog || target.startsWith(`${hidden}${sep}`)) throw new Error('results path is protected');
  return target;
}
async function writeResult(root, path, result) { if (!path) return; const target = resultPath(root, path); await safeWritable(root, relative(root, target)); await writeFile(target, `${JSON.stringify(result, null, 2)}\n`); }
function helpText() { return 'Usage: run-portfolio-audit.mjs [audit|prepare|integrate|run|sync] [--input file.json] [--results file.json]'; }

export async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv); const root = process.cwd(); const owner = text(args.owner) || 'mateusdcc';
  if (args.help) return helpText();
  if (args.phase === 'sync') return { contract: 'portfolio-audit/v1', phase: 'sync', filesModified: [paths.generated], projects: await syncCanonicalRegistry(root) };
  if (args.phase === 'integrate') return integrateCandidates({ root, owner });
  const records = args.input ? await loadRecords(root, args.input) : undefined; const prepared = await prepareCandidates({ root, owner, records, dryRun: args.phase === 'audit' || args['dry-run'] === true });
  if (args.phase !== 'run') return prepared;
  const integrated = await integrateCandidates({ root, owner }); return { contract: 'portfolio-audit/v1', phase: 'run', prepared, integrated };
}

if (import.meta.url === `file://${process.argv[1]}`) main().then(async (result) => { await writeResult(process.cwd(), parseArgs(process.argv.slice(2)).results, result); console.log(JSON.stringify(result, null, 2)); }).catch((error) => { console.error(JSON.stringify({ contract: 'portfolio-audit/v1', error: text(error.message) })); process.exitCode = 1; });
