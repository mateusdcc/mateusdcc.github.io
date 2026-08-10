---
slug: dawl
title: DAWL
summary: Deterministic Agent Workflow Language for typed agents, explicit capabilities, guard policies, and auditable multi-agent workflows.
problem: Multi-agent systems need enforceable control flow, typed boundaries, bounded retries, and replayable evidence instead of implicit orchestration decisions.
technologies: JavaScript, DAWL, JSON Schema, MCP, A2A
repository: https://github.com/mateusdcc/dawl
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dawl
---

- Compiles agent, tool, activity, scope, guard, type, flow, and function declarations into a canonical Agent IR with JSON Schema-compatible contracts.
- Enforces input, output, and tool-call policies with allow, ask, and deny decisions, plus bounded retries, tool limits, output repair, and replay identities.
- Includes parser, compiler, policy, runtime, interoperability, and end-to-end test suites covering the language and execution boundaries.
