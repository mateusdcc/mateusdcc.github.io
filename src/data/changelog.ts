import type { ChangeEntry } from '../domain/types.js';

export const changes: readonly ChangeEntry[] = [
  {
    date: '2026-08-06',
    project: 'dawl',
    kind: 'feature',
    summary: 'Published DAWL 0.2 specification, Agent IR compiler, lifecycle guard policy evaluator, and live terminal diagrams.',
    url: 'https://github.com/mateusdcc/dawl/commit/f40fdb296131fc37418fd8f3d5c4fb31561cbd59',
  },
  {
    date: '2026-08-04',
    project: 'blockflora-lab',
    kind: 'feature',
    summary: 'Added structural plant program evolution and hybrid geometry growth engine outputs.',
    url: 'https://github.com/mateusdcc/blockflora-lab/commit/d5759fd5bc42a659af966e2da55688026dbc39a0',
  },
  {
    date: '2026-07-29',
    project: 'cuboidify',
    kind: 'research',
    summary: 'Made oriented boxes the default pipeline and published independent evaluation, benchmarks, and rendered comparisons.',
    url: 'https://github.com/mateusdcc/cuboidify/commit/afc2f45d59db82936802f6edc2978aca005a872e',
  },
  {
    date: '2026-07-27',
    project: 'ui-resources-mcp',
    kind: 'release',
    summary: 'Published the initial MCP server with bounded catalogue search, safe downloads, cache fallback, and verification gates.',
    url: 'https://github.com/mateusdcc/ui-resources-mcp/commit/8ec82d5ef3938ea4b5cff8b7377a939cb4a71bf1',
  },
];
