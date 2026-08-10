export interface RepositoryMetadata {
  readonly stars: number;
  readonly updatedAt: string;
}

function repositoryPath(repository: string): string | null {
  const match = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/.exec(repository);
  return match ? `${match[1]}/${match[2]}` : null;
}

function parseMetadata(value: unknown): RepositoryMetadata | null {
  if (!value || typeof value !== 'object') return null;
  const data = value as { stargazers_count?: unknown; updated_at?: unknown };
  return typeof data.stargazers_count === 'number' && typeof data.updated_at === 'string'
    ? { stars: data.stargazers_count, updatedAt: data.updated_at }
    : null;
}

export function formatRepositoryUpdatedAt(isoDate: string): string {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? 'unavailable' : new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

export async function fetchRepositoryMetadata(repository: string): Promise<RepositoryMetadata | null> {
  const path = repositoryPath(repository);
  if (!path) return null;
  try {
    const response = await fetch(`https://api.github.com/repos/${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    return response.ok ? parseMetadata(await response.json()) : null;
  } catch {
    return null;
  }
}
