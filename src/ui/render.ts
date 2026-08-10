import { changes } from '../data/changelog.js';
import { profile as fallbackProfile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import type { Profile, ProfileLink } from '../domain/types.js';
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

function renderAbout(currentProfile: Profile): string {
  const focus = currentProfile.focus.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  return `<section class="page-section intro-section" id="about"><p class="eyebrow">@${escapeHtml(currentProfile.handle)}</p><h1>${escapeHtml(currentProfile.summary)}</h1><div class="intro-grid"><section class="panel-block"><h2>POSITIONING</h2><p>${escapeHtml(currentProfile.positioning)}</p><h2>WORKING SET</h2><ul>${focus}</ul></section><section class="panel-block"><h2>OPERATING PRINCIPLE</h2><p>${escapeHtml(currentProfile.operatingPrinciple)}</p></section></div></section>`;
}

function renderProjects(): string {
  return `<section class="page-section" id="projects"><header class="section-header"><h2># PROJECT GALLERY</h2><span>${projects.length} SYSTEMS</span></header><div class="project-grid">${projects.map(renderProjectCard).join('')}</div></section>`;
}

function renderChanges(): string {
  const items = changes.map((change) => renderChange(change, projectTitle(change.project))).join('');
  return `<section class="page-section" id="changes"><header class="section-header"><h2># CHANGELOG</h2><span>REPOSITORY-BACKED</span></header><div class="changes-list">${items}</div></section>`;
}

function renderContact(currentProfile: Profile): string {
  const email = escapeHtml(currentProfile.email);
  const github = escapeHtml(currentProfile.github);
  return `<section class="page-section" id="contact"><header class="section-header"><h2># CONTACT.TXT</h2><span>DIRECT CHANNEL</span></header><div class="contact-block"><p>No form, delivery queue, or silent backend failure.</p><div><a href="mailto:${email}" data-email>${email}</a><button type="button" data-copy-email>copy</button></div><a href="${github}" target="_blank" rel="noreferrer">github.com/mateusdcc</a></div></section>`;
}

function profileHost(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

function renderProfileLink(link: ProfileLink): string {
  return `<a class="whois-link-card" href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer"><strong>-&gt; ${escapeHtml(link.label)}</strong><span>${escapeHtml(profileHost(link.url))}</span></a>`;
}

function renderBioModal(currentProfile: Profile): string {
  const avatar = `<img class="profile-avatar" src="${escapeHtml(currentProfile.avatar)}" alt="${escapeHtml(currentProfile.name)} avatar">`;
  const links = currentProfile.links.map(renderProfileLink).join('');
  const id = escapeHtml(currentProfile.id.toUpperCase());
  const schema = escapeHtml(`${currentProfile.schema} v${currentProfile.version}`);
  return `<div class="bio-modal-overlay" data-bio-overlay hidden><div class="bio-modal-window" role="dialog" aria-modal="true" aria-labelledby="bio-title"><header class="bio-modal-header"><strong id="bio-title">:buffer whois-${escapeHtml(currentProfile.id)}</strong><span class="whois-state">FLOATING BUFFER</span><button type="button" class="bio-modal-close" data-toggle-bio aria-label="Close bio modal">[X] Close</button></header><div class="bio-modal-body"><section class="whois-profile-summary"><aside class="whois-identity">${avatar}<strong>${escapeHtml(currentProfile.name)}</strong><span>${escapeHtml(currentProfile.role)}</span></aside><div class="whois-summary"><h2># PROFILE &amp; SUMMARY</h2><p>${escapeHtml(currentProfile.summary)}</p><p class="whois-muted">${escapeHtml(currentProfile.context.description)}</p></div></section><div class="whois-info-grid"><section class="whois-panel"><h2># WHO IS ${id}?</h2><p>${escapeHtml(currentProfile.bio)}</p></section><section class="whois-panel"><h2># WHAT IS THIS WEBSITE?</h2><p><strong>${escapeHtml(currentProfile.context.title)}</strong><br>${escapeHtml(currentProfile.context.description)}</p></section></div><section class="whois-panel"><h2># DIRECT URL INDEX</h2><div class="whois-links">${links}</div></section><section class="whois-panel"><h2># SEO &amp; STANDARDS</h2><p>${schema} profile data rendered with semantic HTML for accessible search indexing.</p></section></div><footer class="bio-modal-footer"><span>Press :q or click close to exit</span><button type="button" data-toggle-bio>:q [Close window]</button></footer></div></div>`;
}

export function renderApp(root: HTMLElement, currentProfile: Profile = fallbackProfile): void {
  root.innerHTML = `<section class="portfolio-shell"><header class="editor-title"><a class="brand" href="#about">mateus://portfolio</a>${renderNavigation()}<div class="editor-header-controls"><button type="button" class="bio-toggle-btn" data-toggle-bio aria-expanded="false">:WHOIS</button><span>utf-8</span></div></header><main class="gallery-page">${renderAbout(currentProfile)}${renderProjects()}${renderChanges()}${renderContact(currentProfile)}</main>${renderBioModal(currentProfile)}</section>`;
}
