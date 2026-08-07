# Portfolio Agent Contract

This repository is a factual index of Mateus Cavalcanti's engineering work. Treat every sentence as a claim that may be examined during a technical interview.

## Agent Mandates

- **Public Repositories:** Include all public repositories owned by `mateusdcc` in the portfolio. Do not omit public repositories or restrict projects to a manually curated subset.
- **Markdown-Based Architecture:** Every piece of content must reside in markdown files under `content/` (for example `content/about.md`, `content/contact.md`, `content/help.md`, `content/changelog.md`, and `content/projects/<slug>.md`). Never hardcode content in HTML or TypeScript source files; content must always be imported and parsed from markdown files under `content/`.

## Daily objective

At the end of each day, inspect Mateus-owned GitHub repositories for material work completed since the newest entry in `src/data/changelog.ts`. Update the portfolio only when repository evidence supports a meaningful change.

## Required reading order

1. Read this file.
2. Read `docs/DAILY_PORTFOLIO_AGENT.md`.
3. Read `src/data/projects.ts` and `src/data/changelog.ts`.
4. Inspect recent commits in Mateus-owned repositories.
5. Read the relevant README, tests, benchmarks, architecture notes, and release documentation before editing copy.

## Editing rules

- Never invent metrics, impact, users, performance, authorship, production status, or technical depth.
- Add at most one changelog entry per project per day. Combine related commits into one factual summary.
- Include all public repositories owned by `mateusdcc`. Store each project's documentation in a dedicated markdown file under `content/projects/<slug>.md`.
- Do not publish private repository facts, secrets, personal routines, political views, religious views, or unrelated hobbies.
- Do not use skill percentages, self-awarded levels, generic superlatives, badge rows, or framework-first descriptions.
- Do not copy a commit message as portfolio prose without reading the change it represents.
- Keep entries reverse chronological and preserve stable project slugs.
- Edit only files required for the portfolio update. Always maintain markdown files under `content/` as the single source of truth.

## Files normally changed

- `content/projects/<slug>.md` when verified project facts or links change.
- `content/changelog.md` and `src/data/changelog.ts` when a material daily change exists.
- `content/about.md` or `content/contact.md` only when public positioning or contact details genuinely change.

## Verification gate

Run all commands before committing:

```bash
npm test
npm run check
npm run build
```

Stop and report the failure when any command fails. Do not weaken tests or quality limits to make an update pass.

## Commit policy

Create one commit for one logical daily portfolio update. Use a factual message such as:

```text
docs: record code sentinel language expansion
```
