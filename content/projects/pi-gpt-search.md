---
slug: pi-gpt-search
title: pi-gpt-search
summary: Reverse-engineered, model-independent web search for Pi that reuses OpenAI Codex's standalone retrieval infrastructure without handing reasoning to a second model.
problem: Pi users need current web retrieval while keeping their selected reasoning model in control and avoiding unnecessary model-inference turns.
technologies: TypeScript, Pi extension API, OpenAI Codex search, HTTP
repository: https://github.com/mateusdcc/pi-gpt-search
status: active
createdAt: 2026-08-09
stars: 88
links:
  - label: source
    url: https://github.com/mateusdcc/pi-gpt-search
---

- Reverse-engineers the standalone Codex search request path, then exposes the normalized retrieval flow as Pi tools and the `/gpt-search` command.
- Implements credential loading, request normalization, typed provider errors, context filtering, and web-result formatting around the external search service.
- Tests the zero-GPT-inference path, endpoint behavior, command wiring, output normalization, and web-tool integration.
