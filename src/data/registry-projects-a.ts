export const projectsPartA: readonly string[] = [
  `---
slug: dawl
title: DAWL
summary: A deterministic agent workflow language and runtime with typed capabilities, guard policies, and replayable execution trees.
problem: Agent workflows usually rely on model-driven control flow, unstructured outputs, and untrusted execution boundaries without runtime safety contracts.
technologies: TypeScript, Node.js, JSON Schema, A2A, MCP
repository: https://github.com/mateusdcc/dawl
status: active
createdAt: 2026-08-06
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dawl
---

- Compiles source code to JSON Schema-backed Agent IR with explicit tool capabilities, lifecycle guard policies, and replay identity.
- Enforces wall-clock execution limits, tool-call budgets, and typed output validation with retry bounds before emitting replayable event logs.
- Exports A2A Agent Cards, normalizes MCP tools, and provides pre-execution graph compilation with live terminal diagrams.`,

  `---
slug: blockflora-lab
title: Blockflora Lab
summary: A deterministic procedural morphology laboratory that searches for visibly different block-built plants instead of near-duplicate random trees.
problem: Procedural generators often vary seeds without producing meaningful structural diversity or reproducible outputs.
technologies: TypeScript, WebGL 2, CVT-MAP-Elites, glTF
repository: https://github.com/mateusdcc/blockflora-lab
status: active
createdAt: 2026-07-30
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/blockflora-lab
  - label: live lab
    url: https://mateusdcc.github.io/blockflora-lab/
---

- Combines developmental genomes with a ten-dimensional descriptor and seeded CVT-MAP-Elites archive.
- Ships 14 morphology families and 280 named species distributed across seven deterministic worlds.
- Exports GLB, OBJ, and Roblox-oriented JSON without a runtime 3D dependency.`,

  `---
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
- Includes a separate Python reference harness, public model comparisons, benchmarks, and multi-resolution renders.`,

  `---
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
- Runs structural policy, coverage thresholds, browser fixtures, package validation, dependency audits, CodeQL, and Scorecard workflows.`,

  `---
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
- Generates reproducible botanical mesh structures across multiple level-of-detail tiers from deterministic random seeds.`,

  `---
slug: pi-dawl
title: Pi DAWL
summary: Pi extension for live deterministic agent workflow diagrams and execution monitoring.
problem: Terminal-based agent harnesses lack real-time visual feedback for complex workflow state transitions and DAG steps.
technologies: JavaScript, Pi Harness, DAWL
repository: https://github.com/mateusdcc/pi-dawl
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/pi-dawl
---

- Intercepts DAWL execution events and renders interactive workflow step states directly inside the Pi harness UI.
- Displays live step duration, input/output contracts, and failure boundaries without halting runtime execution.`,

  `---
slug: pi-adapter
title: Pi Adapter
summary: Isolated Pi execution adapter for DAWL agent workflows.
problem: Agent execution engines require strict sandboxing when bridging external workflow definitions to local tool harnesses.
technologies: JavaScript, Pi Harness, DAWL
repository: https://github.com/mateusdcc/pi-adapter
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/pi-adapter
---

- Bridges DAWL execution contexts with Pi agent tools while maintaining sandboxed execution bounds.
- Normalizes tool call schemas and error responses across heterogeneous subagent tasks.`,

  `---
slug: dawl-tui
title: DAWL TUI
summary: Terminal user interface for inspecting and stepping through DAWL execution trees.
problem: CLI tools for workflow inspection often dump wall-of-text logs instead of structured interactive terminal trees.
technologies: Rust, Ratatui, DAWL
repository: https://github.com/mateusdcc/dawl-tui
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dawl-tui
---

- Built with Rust and Ratatui to render responsive tree views of agent workflow executions.
- Supports keyboard-driven navigation, node filtering, and step inspect modes for debugging DAWL runs.`,

  `---
slug: gitdiagram
title: GitDiagram
summary: Free, simple, fast interactive diagrams for any GitHub repository.
problem: Understanding unfamiliar repository architectures requires manual code tracing without instant top-level visual maps.
technologies: TypeScript, Next.js, GitHub API
repository: https://github.com/mateusdcc/gitdiagram
status: maintained
createdAt: 2026-05-25
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/gitdiagram
---

- Parses public GitHub repository structures to render interactive dependency and module visual graphs.
- Generates instant top-level diagrams to aid code navigation and architectural onboarding.`,

  `---
slug: ModLoginPy
title: ModLoginPy
summary: Python library fork of ModLogin with importable credential-checking modules.
problem: Legacy login verification scripts lack modular Python interfaces for integration testing and programmatic auth checks.
technologies: Python, Authentication
repository: https://github.com/mateusdcc/ModLoginPy
status: maintained
createdAt: 2026-06-27
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/ModLoginPy
---

- Refactors login verification routines into reusable Python module exports with explicit error handling.
- Provides programmatic authentication check routines suitable for automated testing suites.`,
];
