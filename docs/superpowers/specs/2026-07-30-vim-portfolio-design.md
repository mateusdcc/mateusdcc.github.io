# Vim Portfolio Design

## Objective

Build a private, static portfolio for Mateus Cavalcanti that presents verified engineering work without skill bars, inflated titles, badge farming, framework advertising, custom contact backends, or generic AI copy. The interface should feel like an old-school Vim session while remaining readable, responsive, accessible, and usable without learning Vim.

## Positioning

The portfolio presents Mateus as an engineer focused on deterministic developer tooling, code analysis, procedural systems, geometry, and interactive technical applications. Claims must be tied to repository evidence. The first release highlights:

- Code Sentinel: deterministic, multi-language repository quality and architecture analysis.
- Blockflora Lab: deterministic procedural morphology with quality-diversity search and 280 named species.
- Cuboidify: geometry-guided conversion of meshes into oriented cuboid approximations.
- ANote: an earlier full-stack note-taking product that demonstrates progression over time.

The copy will describe problems, technical decisions, evidence, and current status. It will not self-rate skills or claim broad mastery.

## Experience

The page resembles a Vim workspace rather than a terminal simulator. It includes:

- A tab line for `about.md`, `projects/`, `changes.log`, and `contact.txt`.
- A line-number gutter and monospaced content buffer.
- A command line that accepts `:about`, `:projects`, `:changes`, `:contact`, `:help`, and `:q`.
- Keyboard navigation with `j`, `k`, `g`, `G`, `/`, and number shortcuts when focus is not inside an interactive control.
- Visible buttons and links for users who do not use keyboard commands.
- A direct email link and copy-to-clipboard action, with no form backend.

The style uses a restrained terminal palette, sharp borders, deliberate spacing, a styled scrollbar, no glassmorphism, no neon glow, no generated icons, and no ornamental technology badges.

## Changelog Model

`changes.log` is a first-class view, not a decorative timeline. Entries are reverse chronological and contain:

- Date.
- Project.
- Change category.
- One factual summary.
- A repository or commit URL when available.

The initial entries are based on verified GitHub activity from July 29-30, 2026. Future updates must preserve chronological order and avoid translating routine commits into exaggerated product claims.

## Daily AI Update Contract

The repository includes `AGENTS.md` and `docs/DAILY_PORTFOLIO_AGENT.md`. At the end of each day, an AI agent should:

1. Inspect only Mateus-owned repositories and recent commits.
2. Identify material changes since the latest portfolio entry.
3. Read relevant READMEs, tests, benchmarks, and docs before writing copy.
4. Update project facts only when evidence changed.
5. Add at most one changelog entry per project per day, combining related commits.
6. Reject unverifiable, self-congratulatory, or stack-first language.
7. Run all checks and build before committing.
8. Commit one logical portfolio update with a factual message.

The instructions explicitly forbid invented metrics, skill ratings, unverified authorship, private information, copying commit messages without context, and editing unrelated files.

## Architecture

The site uses dependency-free TypeScript, semantic HTML, and modular CSS. TypeScript compiles with the globally available compiler. A small Node build script copies static assets and emits `dist/`. Node's built-in test runner verifies command parsing, data integrity, navigation behavior, and rendered content. A quality script enforces source files below 200 lines, named functions at or below 20 lines, and bounded branch complexity.

Responsibilities are separated into data, domain, rendering, commands, keyboard input, clipboard behavior, build tooling, and verification. No source file may exceed 200 physical lines.

## Data Flow

Static portfolio data is imported by view renderers. The application stores the active view and selected row in a small state object. Tabs, commands, and key bindings all dispatch the same typed navigation actions. Renderers produce escaped HTML from trusted static data, then focus management and event binding are applied.

## Error Handling

- Unknown commands display a concise status message and preserve the current view.
- Clipboard failure falls back to selecting the visible email text.
- External links use safe targets and rel attributes.
- Empty changelog or project lists render explicit empty states.
- Build and validation scripts fail with non-zero exit codes and actionable messages.

## Verification

The repository must pass:

- `npm test`
- `npm run check`
- `npm run build`

The built site must be browser-verified at desktop and mobile widths, with keyboard navigation, direct links, copy action, command parsing, and no console errors.

## Repository and Publishing

The intended private GitHub repository is `mateusdcc/portfolio-vim`. `SETUP.sh` must validate prerequisites, run tests/checks/build, create or reuse a private GitHub repository through authenticated `gh`, set the remote, and push the complete commit history. The script must never embed credentials.
