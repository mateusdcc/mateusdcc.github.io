import { changes } from '../data/changelog.js';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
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

function renderAbout(): RenderedView {
  const focus = profile.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return {
    title: profile.name,
    fileName: 'about.md',
    lines: [
      `<section class="intro"><p class="eyebrow">@${profile.handle}</p><h1>${profile.positioning}</h1></section>`,
      `<section><h2>working set</h2><ul class="plain-list">${focus}</ul></section>`,
      '<section><h2>operating principle</h2><p>Show the mechanism, the constraints, and the evidence. Let the repository make the claim.</p></section>',
      '<section><h2>current output</h2><p><button class="inline-link" type="button" data-view="projects">Browse the projects buffer</button> or inspect the chronological changes log.</p></section>',
    ],
  };
}

function projectLinks(project: Project): string {
  return project.links.map((link) => externalLink(link.label, link.url)).join(' · ');
}

function renderProject(project: Project): string {
  const evidence = project.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const technologies = project.technologies.map(escapeHtml).join(' / ');
  return `<article class="project-card" id="${project.slug}"><header><span>${project.status}</span><h2>${escapeHtml(project.title)}</h2></header><p>${escapeHtml(project.summary)}</p><p class="problem"><strong>problem:</strong> ${escapeHtml(project.problem)}</p><ul>${evidence}</ul><footer><code>${technologies}</code><span>${projectLinks(project)}</span></footer></article>`;
}

function renderProjects(): RenderedView {
  return {
    title: 'Selected systems',
    fileName: 'projects/',
    lines: projects.map(renderProject),
  };
}

function projectName(slug: string): string {
  return projects.find((project) => project.slug === slug)?.title ?? slug;
}

function renderChange(change: ChangeEntry): string {
  const label = `${change.date}  ${change.kind.padEnd(11)} ${projectName(change.project)}`;
  return `<article class="change-entry"><header><code>${escapeHtml(label)}</code></header><p>${escapeHtml(change.summary)}</p>${externalLink('commit', change.url)}</article>`;
}

function renderChanges(): RenderedView {
  return {
    title: 'Material changes',
    fileName: 'changes.log',
    lines: changes.map(renderChange),
  };
}

function renderContact(): RenderedView {
  const email = escapeHtml(profile.email);
  return {
    title: 'Contact',
    fileName: 'contact.txt',
    lines: [
      '<section><h1>Direct channel.</h1><p>No form, delivery queue, or silent backend failure.</p></section>',
      `<section class="contact-row"><a href="mailto:${email}" data-email>${email}</a><button type="button" data-copy-email>copy</button></section>`,
      `<section><p>${externalLink('github.com/mateusdcc', profile.github)}</p></section>`,
    ],
  };
}

function renderHelp(): RenderedView {
  return {
    title: 'Key map',
    fileName: 'help.txt',
    lines: [
      '<dl class="key-map"><dt>j / k</dt><dd>move through lines</dd><dt>g / G</dt><dd>first / last line</dd></dl>',
      '<dl class="key-map"><dt>1 2 3 4</dt><dd>about / projects / changes / contact</dd></dl>',
      '<dl class="key-map"><dt>: or /</dt><dd>focus command line</dd><dt>Esc</dt><dd>leave command line</dd></dl>',
      '<p>Commands: :about, :projects, :changes, :contact, :help, :q</p>',
    ],
  };
}

export function renderView(view: ViewId): RenderedView {
  switch (view) {
    case 'about': return renderAbout();
    case 'projects': return renderProjects();
    case 'changes': return renderChanges();
    case 'contact': return renderContact();
    case 'help': return renderHelp();
  }
}
