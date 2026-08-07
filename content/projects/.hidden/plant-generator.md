---
slug: plant-generator
title: Plant Generator
summary: Deterministic renderer-independent procedural botany engine for roblox-ts.
problem: Procedural plant rendering in virtual worlds often couples geometry generation directly to engine APIs and non-deterministic random state.
technologies: TypeScript, roblox-ts, Procedural Botany
repository: https://github.com/mateusdcc/plant-generator
status: maintained
createdAt: 2026-07-14
stars: 3
links:
  - label: source
    url: https://github.com/mateusdcc/plant-generator
---

- Separates procedural stem, branch, and leaf growth calculations from scene graph rendering backends.
- Generates reproducible botanical mesh structures across multiple level-of-detail tiers from deterministic random seeds.
