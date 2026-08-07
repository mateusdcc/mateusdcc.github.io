---
slug: cuboidify
title: Cuboidify
summary: A geometry pipeline that converts imperfect OBJ meshes into block-built approximations made from arbitrarily oriented cuboids.
problem: Axis-aligned voxel merging loses structure on rotated or organic geometry and can explode the number of output parts.
technologies: Rust, computational geometry, PCA, OBJ
repository: https://github.com/mateusdcc/cuboidify
status: active
createdAt: 2026-07-29
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/cuboidify
---

- Derives bounded orientation candidates from triangle normals, valid edges, world axes, and regional PCA fallbacks.
- Fits cell-enclosing oriented boxes and recursively splits sparse regions while preserving deterministic assignment coverage.
- Includes a separate Python reference harness, public model comparisons, benchmarks, and multi-resolution renders.
