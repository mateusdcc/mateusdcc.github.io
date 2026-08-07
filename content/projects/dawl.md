---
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
- Exports A2A Agent Cards, normalizes MCP tools, and provides pre-execution graph compilation with live terminal diagrams.
