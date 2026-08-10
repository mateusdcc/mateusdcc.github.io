import { projects } from '../data/projects.js';
import { fetchRepositoryMetadata, formatRepositoryUpdatedAt } from '../data/repository-metadata.js';

function updateCard(slug: string, stars: number, updatedAt: string): void {
  const card = document.querySelector<HTMLElement>(`[data-project-slug="${slug}"]`);
  card?.querySelector<HTMLElement>('[data-project-stars]')?.replaceChildren(`★ ${stars} ${stars === 1 ? 'star' : 'stars'}`);
  card?.querySelector<HTMLElement>('[data-project-updated]')?.replaceChildren(`updated ${formatRepositoryUpdatedAt(updatedAt)}`);
}

export async function hydrateProjectMetadata(): Promise<void> {
  const metadata = await Promise.all(projects.map(async (project) => [project, await fetchRepositoryMetadata(project.repository)] as const));
  metadata.forEach(([project, value]) => value && updateCard(project.slug, value.stars, value.updatedAt));
}
