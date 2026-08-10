---
slug: dawl-tui
title: DAWL TUI
summary: Rust terminal and SVG workflow visualizer for inspecting DAWL graphs, approval paths, retries, verification barriers, and their evidence flow.
problem: Workflow specifications become difficult to review when control flow, queueing, retries, and verification evidence are hidden in text or disconnected diagrams.
technologies: Rust, Ratatui, SVG, DAWL protocol
repository: https://github.com/mateusdcc/dawl-tui
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dawl-tui
---

- Parses workflow descriptions into typed graph models and validates syntax, properties, examples, and adapter behavior through Rust integration tests.
- Computes constrained layouts, routes edges, renders terminal views, and exports SVG diagrams from the same graph model.
- Documents and visualizes sequential loops, fan-in barriers, approval gates, and verification orchestration with explicit evidence and retry paths.
