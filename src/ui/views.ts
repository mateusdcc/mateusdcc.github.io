import { formatRelativeTime } from '../domain/age.js';
import type { ChangeEntry, Project } from '../domain/types.js';
import { escapeHtml } from './escape.js';

function externalLink(label: string, url: string): string {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

function projectLinks(project: Project): string {
  return project.links.map((link) => externalLink(link.label, link.url)).join(' · ');
}

export function renderProjectCard(project: Project): string {
  const technologies = project.technologies.map(escapeHtml).join(' / ');
  const stars = `${project.stars} ${project.stars === 1 ? 'star' : 'stars'}`;
  const slug = escapeHtml(project.slug);
  return `<article class="project-card" id="project-${slug}" data-project-slug="${slug}"><header><div class="project-meta"><span>${project.status}</span><span data-project-stars>★ ${stars}</span><span data-project-updated>updated unavailable</span></div><h3>${escapeHtml(project.title)}</h3></header><p>${escapeHtml(project.summary)}</p><p class="project-problem"><strong>PROBLEM</strong> ${escapeHtml(project.problem)}</p><footer><code>${technologies}</code><span>${projectLinks(project)}</span></footer></article>`;
}

export function renderChange(change: ChangeEntry, projectTitle: string): string {
  const label = `${change.date}  ${change.kind}  ${projectTitle}`;
  return `<article class="change-entry"><code>${escapeHtml(label)}</code><p>${escapeHtml(change.summary)}</p><footer><span>${formatRelativeTime(change.date)}</span>${externalLink('commit', change.url)}</footer></article>`;
}
