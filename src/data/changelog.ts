import type { ChangeEntry } from '../domain/types.js';

export const changes: readonly ChangeEntry[] = [
  {
    date: '2026-07-30',
    project: 'code-sentinel',
    kind: 'feature',
    summary: 'Added 13 additional language profiles and a documentation site for language defaults and extension workflows.',
    url: 'https://github.com/mateusdcc/code-sentinel/commit/fd37cda73bc291322b743b1a0fdcec92fd62ee3a',
  },
  {
    date: '2026-07-30',
    project: 'blockflora-lab',
    kind: 'feature',
    summary: 'Added a seven-world browser and deterministic catalogue containing 280 named plant species.',
    url: 'https://github.com/mateusdcc/blockflora-lab/commit/5888c985ac097506666bd7fce11eb6b570c1ab2f',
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
