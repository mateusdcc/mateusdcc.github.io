export type ViewId =
  | 'about'
  | 'projects'
  | 'changes'
  | 'contact'
  | 'help'
  | `project:${string}`
  | `change:${string}`;

export interface Profile {
  readonly name: string;
  readonly handle: string;
  readonly positioning: string;
  readonly focus: readonly string[];
  readonly email: string;
  readonly github: string;
}

export interface ProjectLink {
  readonly label: string;
  readonly url: string;
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly problem: string;
  readonly evidence: readonly string[];
  readonly technologies: readonly string[];
  readonly repository: string;
  readonly links: readonly ProjectLink[];
  readonly status: 'active' | 'maintained' | 'archive';
  readonly createdAt: string;
  readonly stars: number;
  readonly hidden?: boolean;
}

export interface ChangeEntry {
  readonly date: string;
  readonly project: string;
  readonly kind: 'release' | 'feature' | 'research' | 'maintenance';
  readonly summary: string;
  readonly url: string;
}
