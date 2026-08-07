---
slug: ui-resources-mcp
title: UI Resources MCP
summary: A local MCP server that indexes downloadable design assets, ranks natural-language searches, and performs bounded, validated downloads.
problem: Asset discovery agents need useful catalogue search without gaining arbitrary URL-fetching or unrestricted file-write capabilities.
technologies: Node.js, MCP, Chromium, GitHub Actions
repository: https://github.com/mateusdcc/ui-resources-mcp
status: maintained
createdAt: 2026-07-27
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/ui-resources-mcp
---

- Restricts downloads to catalogue asset IDs and validates response type, size, filename, timeout, and destination behavior.
- Provides browser-rendered extraction, ranked facets, persistent cache fallback, atomic writes, and partial batch results.
- Runs structural policy, coverage thresholds, browser fixtures, package validation, dependency audits, CodeQL, and Scorecard workflows.
