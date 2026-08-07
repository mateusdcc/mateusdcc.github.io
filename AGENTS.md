# Portfolio Agent Contract

This repository is a factual index of Mateus Cavalcanti's engineering work. Treat every sentence as a claim that may be examined during a technical interview.

## Prompt Trigger: "update the blog"

When the user asks to **"update the blog"** (or "update portfolio"):
1. **Inspect Repositories:** Check all public repositories owned by `mateusdcc` using `gh repo list mateusdcc --visibility=public`. Inspect commits and PRs since the latest entry date in `content/changelog.md`.
2. **Respect Hidden Projects:** Check `content/projects/.hidden/`. Any project file inside `.hidden/` (or with `hidden: true` frontmatter) is deliberately hidden by the user. Keep them hidden unless explicitly instructed otherwise.
3. **Markdown-Based Updates:** All content updates MUST be made in markdown files under `content/` (`content/projects/<slug>.md`, `content/changelog.md`, `content/about.md`, `content/contact.md`, `content/help.md`). Never hardcode content in HTML or TypeScript source files; all views parse from markdown under `content/`.
4. **Registry Sync:** Synchronize `src/data/registry-base.ts`, `registry-projects-a.ts`, `registry-projects-b.ts`, etc. with the markdown files in `content/`.
5. **Verification Gate:** Execute `npm test && npm run check && npm run build`. Fix any lint or test failures before proceeding.
6. **Commit & Push:** Create a factual commit without agent co-author tags and push to `main` (`git push origin mateusdcc/orca:main` and `git push origin main`).

## Agent Mandates

- **Public Repositories:** Include all public repositories owned by `mateusdcc` in the portfolio (except those placed in `content/projects/.hidden/`).
- **Markdown-Based Architecture:** Every piece of content must reside in markdown files under `content/`. Never hardcode content in HTML or TypeScript source files; content must always be imported and parsed from markdown files under `content/`.

## Daily objective

At the end of each day or when asked to "update the blog", inspect Mateus-owned GitHub repositories for material work completed since the newest entry in `content/changelog.md`. Update the portfolio only when repository evidence supports a meaningful change.

## Required reading order

1. Read this file.
2. Read `docs/DAILY_PORTFOLIO_AGENT.md`.
3. Read `content/changelog.md` (and `src/data/changelog.ts`), `content/projects/` (and `src/data/projects.ts`).
4. Inspect recent commits in Mateus-owned repositories.
5. Read the relevant README, tests, benchmarks, architecture notes, and release documentation before editing copy.

## Editing rules

- Never invent metrics, impact, users, performance, authorship, production status, or technical depth.
- Add at most one changelog entry per project per day. Combine related commits into one factual summary.
- Store each active project's documentation in a dedicated markdown file under `content/projects/<slug>.md`. Move unlisted/hidden projects to `content/projects/.hidden/`.
- Do not publish private repository facts, secrets, personal routines, political views, religious views, or unrelated hobbies.
- Do not use skill percentages, self-awarded levels, generic superlatives, badge rows, or framework-first descriptions.
- Do not copy a commit message as portfolio prose without reading the change it represents.
- Keep entries reverse chronological and preserve stable project slugs.
- Edit only files required for the portfolio update. Always maintain markdown files under `content/` as the single source of truth.

## Files normally changed

- `content/projects/<slug>.md` when verified project facts or links change.
- `content/changelog.md` when a material change exists.
- `src/data/registry-*.ts` to mirror content markdown files.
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

Create one commit for one logical portfolio update without co-author tags. Use a factual message such as:

```text
docs: record code sentinel language expansion
```
