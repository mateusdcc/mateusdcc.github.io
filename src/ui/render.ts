import { changes } from '../data/changelog.js';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { escapeHtml } from './escape.js';
import { renderChange, renderProjectCard } from './views.js';

function navLink(href: string, label: string): string {
  return `<a href="#${href}">${label}</a>`;
}

function externalLink(label: string, url: string): string {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

function projectTitle(slug: string): string {
  return projects.find((project) => project.slug === slug)?.title ?? slug;
}

function renderNavigation(): string {
  const links = [
    navLink('about', 'about.md'),
    navLink('projects', 'projects/'),
    navLink('changes', 'changelod/'),
    navLink('contact', 'contact.txt'),
  ];
  return `<nav class="top-navigation" aria-label="Portfolio sections">${links.join('')}</nav>`;
}

function renderAbout(): string {
  const focus = profile.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return `<section class="page-section intro-section" id="about"><p class="eyebrow">@${escapeHtml(profile.handle)}</p><h1>${escapeHtml(profile.summary)}</h1><div class="intro-grid"><section class="panel-block"><h2>POSITIONING</h2><p>${escapeHtml(profile.positioning)}</p><h2>WORKING SET</h2><ul>${focus}</ul></section><section class="panel-block"><h2>OPERATING PRINCIPLE</h2><p>${escapeHtml(profile.operatingPrinciple)}</p></section></div></section>`;
}

function renderProjects(): string {
  return `<section class="page-section" id="projects"><header class="section-header"><h2># PROJECT GALLERY</h2><span>${projects.length} SYSTEMS</span></header><div class="project-grid">${projects.map(renderProjectCard).join('')}</div></section>`;
}

function renderChanges(): string {
  const items = changes.map((change) => renderChange(change, projectTitle(change.project))).join('');
  return `<section class="page-section" id="changes"><header class="section-header"><h2># CHANGELOG</h2><span>REPOSITORY-BACKED</span></header><div class="changes-list">${items}</div></section>`;
}

function renderContact(): string {
  const email = escapeHtml(profile.email);
  const github = escapeHtml(profile.github);
  return `<section class="page-section" id="contact"><header class="section-header"><h2># CONTACT.TXT</h2><span>DIRECT CHANNEL</span></header><div class="contact-block"><p>No form, delivery queue, or silent backend failure.</p><div><a href="mailto:${email}" data-email>${email}</a><button type="button" data-copy-email>copy</button></div><a href="${github}" target="_blank" rel="noreferrer">github.com/mateusdcc</a></div></section>`;
}

function renderProfileLinks(): string {
  return profile.links.map((link) => externalLink(link.label, link.url)).join(' · ');
}

function renderBioModal(): string {
  const email = escapeHtml(profile.email);
  const avatar = `<img class="profile-avatar" src="${escapeHtml(profile.avatar)}" alt="${escapeHtml(profile.name)} avatar">`;
  return `<div class="bio-modal-overlay" data-bio-overlay hidden><div class="bio-modal-window" role="dialog" aria-modal="true" aria-labelledby="bio-title"><header class="bio-modal-header"><span id="bio-title">:whois profile buffer</span><button type="button" class="bio-modal-close" data-toggle-bio aria-label="Close bio modal">[X] Close</button></header><div class="bio-modal-body"><div class="profile-identity-area">${avatar}<div class="profile-details"><div class="profile-name">${escapeHtml(profile.name)}</div><div class="profile-role">${escapeHtml(profile.role)} · @${escapeHtml(profile.handle)}</div><div class="profile-description">${escapeHtml(profile.summary)}</div></div></div><section class="panel-block"><h2>BIO</h2><p>${escapeHtml(profile.bio)}</p></section><section class="panel-block"><h2>OPERATING PRINCIPLE</h2><p>${escapeHtml(profile.operatingPrinciple)}</p></section><section class="panel-block"><h2>CONTEXT</h2><p><strong>${escapeHtml(profile.context.title)}</strong><br>${escapeHtml(profile.context.description)}</p></section><section class="panel-block"><h2>LINKS</h2><p>${renderProfileLinks()}</p></section><section class="panel-block"><h2>DIRECT CONTACT</h2><a href="mailto:${email}">${email}</a></section></div><footer class="bio-modal-footer"><span>Press Esc or [X] Close to dismiss</span><span>:q</span></footer></div></div>`;
}

export function renderApp(root: HTMLElement): void {
  root.innerHTML = `<section class="portfolio-shell"><header class="editor-title"><a class="brand" href="#about">mateus://portfolio</a>${renderNavigation()}<div class="editor-header-controls"><button type="button" class="bio-toggle-btn" data-toggle-bio aria-expanded="false">:WHOIS</button><span>utf-8</span></div></header><main class="gallery-page">${renderAbout()}${renderProjects()}${renderChanges()}${renderContact()}</main>${renderBioModal()}</section>`;
}
