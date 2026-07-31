import type { Project } from '../domain/types.js';

export const projects: readonly Project[] = [
  {
    slug: 'code-sentinel',
    title: 'Code Sentinel',
    summary: 'A deterministic repository quality and architecture analyzer that unifies evidence for humans, CI, review, and coding agents.',
    problem: 'Repository health is usually split across compilers, linters, test runners, architecture rules, and review tooling.',
    evidence: [
      'Normalizes discovery, native checks, structural metrics, change impact, policy results, SARIF, HTML, and TUI output into one evidence model.',
      'Uses syntax-tree analysis for TypeScript and JavaScript plus deterministic structural profiles for 13 additional languages.',
      'Enforces stable IDs, repository-relative paths, ordered collections, and timestamp-free semantic output.',
    ],
    technologies: ['Rust', 'Tree-sitter', 'Ratatui', 'SARIF'],
    repository: 'https://github.com/mateusdcc/code-sentinel',
    links: [{ label: 'source', url: 'https://github.com/mateusdcc/code-sentinel' }],
    status: 'active',
  },
  {
    slug: 'blockflora-lab',
    title: 'Blockflora Lab',
    summary: 'A deterministic procedural morphology laboratory that searches for visibly different block-built plants instead of near-duplicate random trees.',
    problem: 'Procedural generators often vary seeds without producing meaningful structural diversity or reproducible outputs.',
    evidence: [
      'Combines developmental genomes with a ten-dimensional descriptor and seeded CVT-MAP-Elites archive.',
      'Ships 14 morphology families and 280 named species distributed across seven deterministic worlds.',
      'Exports GLB, OBJ, and Roblox-oriented JSON without a runtime 3D dependency.',
    ],
    technologies: ['TypeScript', 'WebGL 2', 'CVT-MAP-Elites', 'glTF'],
    repository: 'https://github.com/mateusdcc/blockflora-lab',
    links: [
      { label: 'source', url: 'https://github.com/mateusdcc/blockflora-lab' },
      { label: 'live lab', url: 'https://mateusdcc.github.io/blockflora-lab/' },
    ],
    status: 'active',
  },
  {
    slug: 'cuboidify',
    title: 'Cuboidify',
    summary: 'A geometry pipeline that converts imperfect OBJ meshes into block-built approximations made from arbitrarily oriented cuboids.',
    problem: 'Axis-aligned voxel merging loses structure on rotated or organic geometry and can explode the number of output parts.',
    evidence: [
      'Derives bounded orientation candidates from triangle normals, valid edges, world axes, and regional PCA fallbacks.',
      'Fits cell-enclosing oriented boxes and recursively splits sparse regions while preserving deterministic assignment coverage.',
      'Includes a separate Python reference harness, public model comparisons, benchmarks, and multi-resolution renders.',
    ],
    technologies: ['Rust', 'computational geometry', 'PCA', 'OBJ'],
    repository: 'https://github.com/mateusdcc/cuboidify',
    links: [{ label: 'source', url: 'https://github.com/mateusdcc/cuboidify' }],
    status: 'active',
  },
  {
    slug: 'ui-resources-mcp',
    title: 'UI Resources MCP',
    summary: 'A local MCP server that indexes downloadable design assets, ranks natural-language searches, and performs bounded, validated downloads.',
    problem: 'Asset discovery agents need useful catalogue search without gaining arbitrary URL-fetching or unrestricted file-write capabilities.',
    evidence: [
      'Restricts downloads to catalogue asset IDs and validates response type, size, filename, timeout, and destination behavior.',
      'Provides browser-rendered extraction, ranked facets, persistent cache fallback, atomic writes, and partial batch results.',
      'Runs structural policy, coverage thresholds, browser fixtures, package validation, dependency audits, CodeQL, and Scorecard workflows.',
    ],
    technologies: ['Node.js', 'MCP', 'Chromium', 'GitHub Actions'],
    repository: 'https://github.com/mateusdcc/ui-resources-mcp',
    links: [{ label: 'source', url: 'https://github.com/mateusdcc/ui-resources-mcp' }],
    status: 'maintained',
  },
];
