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
];
