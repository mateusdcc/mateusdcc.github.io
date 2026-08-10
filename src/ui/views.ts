import { changes } from '../data/changelog.js';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { formatAge, formatRelativeTime } from '../domain/age.js';
import type { ChangeEntry, Project, ViewId } from '../domain/types.js';
import { escapeHtml } from './escape.js';

export interface RenderedView {
  readonly title: string;
  readonly fileName: string;
  readonly lines: readonly string[];
}

function externalLink(label: string, url: string): string {
  const safeLabel = escapeHtml(label);
  const safeUrl = escapeHtml(url);
  return `<a href="${safeUrl}" target="_blank" rel="noreferrer">${safeLabel}</a>`;
}

function projectLinks(project: Project): string {
  return project.links.map((link) => externalLink(link.label, link.url)).join(' · ');
}

export function renderProjectCard(project: Project): string {
  const evidence = project.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const technologies = project.technologies.map(escapeHtml).join(' / ');
  const age = formatAge(project.createdAt);
  const starsLabel = `${project.stars} ${project.stars === 1 ? 'star' : 'stars'}`;

  return `<article class="project-card panel-block" id="${project.slug}"><header class="project-header"><div class="project-meta-bar"><span class="status-badge status-${project.status}">${project.status}</span><span class="meta-stars" title="${starsLabel}">★ ${starsLabel}</span><span class="meta-age" title="Created on ${project.createdAt}">⏳ ${age}</span></div><h2 class="panel-title">${escapeHtml(project.title)}</h2><p class="project-summary">${escapeHtml(project.summary)}</p><div class="project-links">${projectLinks(project)}</div></header><div class="project-body panel-card"><p class="problem"><strong>problem:</strong> ${escapeHtml(project.problem)}</p><ul>${evidence}</ul></div><footer><code>${technologies}</code><span>${projectLinks(project)}</span></footer></article>`;
}

function renderSingleProjectView(slug: string): RenderedView {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Not Found', fileName: 'projects/', lines: ['<p>Project not found.</p>'] };
  return {
    title: project.title,
    fileName: `projects/${project.slug}.md`,
    lines: [renderProjectCard(project)],
  };
}

function renderProjects(): RenderedView {
  return {
    title: 'Selected systems',
    fileName: 'projects/',
    lines: projects.map(renderProjectCard),
  };
}

function projectName(slug: string): string {
  return projects.find((project) => project.slug === slug)?.title ?? slug;
}

function renderChange(change: ChangeEntry): string {
  const label = `${change.date}  ${change.kind.padEnd(11)} ${projectName(change.project)}`;
  return `<article class="change-entry panel-card"><header><code>${escapeHtml(label)}</code></header><p>${escapeHtml(change.summary)}</p>${externalLink('commit', change.url)}</article>`;
}

function renderSingleChangeView(indexStr: string): RenderedView {
  const index = parseInt(indexStr, 10);
  const change = changes[index];
  if (!change) return { title: 'Not Found', fileName: 'changelod/', lines: ['<p>Change entry not found.</p>'] };
  const age = formatRelativeTime(change.date);
  return {
    title: `Change: ${change.project} (${change.date})`,
    fileName: `changelod/${change.date}-${change.project}.log`,
    lines: [
      `<article class="change-entry single-change panel-block"><header><div class="change-meta-bar"><span class="kind-badge kind-${change.kind}">${change.kind}</span><span class="meta-age">⏳ ${age} (${change.date})</span></div><h2 class="panel-title">${escapeHtml(change.project)} - ${change.kind}</h2></header><p class="change-summary">${escapeHtml(change.summary)}</p><div class="change-links">${externalLink('commit', change.url)}</div></article>`,
    ],
  };
}

function renderChanges(): RenderedView {
  return {
    title: 'Material changes',
    fileName: 'changelod/',
    lines: changes.map(renderChange),
  };
}

function renderAbout(): RenderedView {
  const focus = profile.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return {
    title: profile.name,
    fileName: 'about.md',
    lines: [
      `<section class="intro"><p class="eyebrow">@${profile.handle}</p><h1>${profile.positioning}</h1></section>`,
      `<section class="panel-block"><h2 class="panel-title">working set</h2><ul class="plain-list">${focus}</ul></section>`,
      '<section class="panel-block"><h2 class="panel-title">operating principle</h2><p>Show the mechanism, the constraints, and the evidence. Let the repository make the claim.</p></section>',
      '<section class="panel-block"><h2 class="panel-title">current output</h2><p><button class="inline-link" type="button" data-view="projects">Browse the projects buffer</button> or inspect the chronological changes log.</p></section>',
    ],
  };
}

function renderContact(): RenderedView {
  const email = escapeHtml(profile.email);
  return {
    title: 'Contact',
    fileName: 'contact.txt',
    lines: [
      '<section class="panel-block"><h2 class="panel-title">Direct channel</h2><p>No form, delivery queue, or silent backend failure.</p></section>',
      `<section class="contact-row panel-card"><a href="mailto:${email}" data-email>${email}</a><button type="button" data-copy-email>copy</button></section>`,
      `<section><p>${externalLink('github.com/mateusdcc', profile.github)}</p></section>`,
    ],
  };
}

function renderHelp(): RenderedView {
  return {
    title: 'Key map',
    fileName: 'help.txt',
    lines: [
      '<dl class="key-map panel-card"><dt>j / k</dt><dd>move through lines</dd><dt>g / G</dt><dd>first / last line</dd></dl>',
      '<dl class="key-map panel-card"><dt>1 2 3 4</dt><dd>about / projects / changelod / contact</dd></dl>',
      '<dl class="key-map panel-card"><dt>:tree / Ctrl+N</dt><dd>toggle nvim-tree sidebar</dd></dl>',
      '<dl class="key-map panel-card"><dt>:dock / :whois</dt><dd>toggle sidebar dock / bio modal</dd></dl>',
      '<p>Commands: :about, :projects, :changes, :contact, :help, :tree, :dock, :whois, :q</p>',
    ],
  };
}

export function renderView(view: ViewId): RenderedView {
  if (view.startsWith('project:')) return renderSingleProjectView(view.slice(8));
  if (view.startsWith('change:')) return renderSingleChangeView(view.slice(7));
  switch (view) {
    case 'about': return renderAbout();
    case 'projects': return renderProjects();
    case 'changes': return renderChanges();
    case 'contact': return renderContact();
    case 'help': return renderHelp();
    default: return renderAbout();
  }
}
