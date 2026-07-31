# Vim Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and package a private-ready Vim-inspired portfolio that proves Mateus's engineering work through repository-backed projects and a daily AI-maintained changelog.

**Architecture:** A dependency-free TypeScript site renders typed static data into four Vim-like buffers. Shared navigation actions drive tabs, commands, and keyboard controls; Node scripts build and validate the project.

**Tech Stack:** TypeScript 5.8, semantic HTML, modular CSS, Node 22 built-in test runner, shell publishing script.

## Global Constraints

- Every source, script, test, CSS, and shell file stays below 200 physical lines.
- Every named function stays at or below 20 physical lines.
- Cyclomatic complexity per named function stays at or below 8.
- No framework marketing, skill ratings, badges, custom contact backend, AI-generated icons, or unverifiable claims.
- Every logical change is committed separately.
- The intended remote is a private `mateusdcc/portfolio-vim` repository.

---

### Task 1: Repository foundation and validation contracts

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `tests/data.test.mjs`
- Create: `scripts/build.mjs`
- Create: `scripts/check-quality.mjs`

**Interfaces:**
- Produces: `npm test`, `npm run check`, and `npm run build` commands.
- Produces: quality checks for line count, function length, and branch count.

- [ ] **Step 1: Write the failing data test**

Create `tests/data.test.mjs` importing `dist-test/data/projects.js` and asserting every project has a title, factual summary, repository URL, and at least two evidence lines.

- [ ] **Step 2: Verify the test fails**

Run: `npm test`
Expected: FAIL because `dist-test/data/projects.js` does not exist.

- [ ] **Step 3: Add configuration and scripts**

Create package scripts that compile test targets before `node --test`, run the quality checker, and build to `dist/`. The build script must remove stale output, compile TypeScript, and copy HTML/CSS.

- [ ] **Step 4: Verify the infrastructure executes**

Run: `npm run check`
Expected: PASS for the initial configuration and scripts.

- [ ] **Step 5: Commit**

```bash
git add package.json tsconfig.json .gitignore tests/data.test.mjs scripts
 git commit -m "build: add dependency-free project checks"
```

### Task 2: Typed portfolio evidence and changelog

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/data/profile.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/changelog.ts`
- Modify: `tests/data.test.mjs`

**Interfaces:**
- Produces: `Profile`, `Project`, `ChangeEntry`, and `ViewId` types.
- Produces: `profile`, `projects`, and `changes` immutable data exports.

- [ ] **Step 1: Extend failing tests**

Assert project slugs are unique, changelog entries are reverse chronological, every changelog project slug resolves, and no banned self-rating phrases appear.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test`
Expected: FAIL because data modules are absent.

- [ ] **Step 3: Implement minimal typed data**

Add verified entries for Code Sentinel, Blockflora Lab, Cuboidify, and ANote. Add July 29-30, 2026 changelog entries using repository and commit evidence.

- [ ] **Step 4: Verify tests pass**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/domain src/data tests/data.test.mjs
 git commit -m "feat: add repository-backed portfolio data"
```

### Task 3: Commands and navigation state

**Files:**
- Create: `src/domain/navigation.ts`
- Create: `src/ui/commands.ts`
- Create: `tests/navigation.test.mjs`

**Interfaces:**
- Produces: `createState(): AppState`.
- Produces: `reduceNavigation(state, action): AppState`.
- Produces: `parseCommand(input): CommandResult`.

- [ ] **Step 1: Write failing navigation tests**

Cover valid commands, aliases, unknown command status, row movement bounds, first/last row movement, and view switching.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test`
Expected: FAIL because navigation modules are absent.

- [ ] **Step 3: Implement the smallest reducers and parser**

Use typed actions and a command lookup table. Unknown commands return a status message rather than throwing.

- [ ] **Step 4: Verify tests pass**

Run: `npm test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/domain/navigation.ts src/ui/commands.ts tests/navigation.test.mjs
 git commit -m "feat: add vim navigation commands"
```

### Task 4: Semantic rendering and interaction wiring

**Files:**
- Create: `index.html`
- Create: `src/ui/escape.ts`
- Create: `src/ui/views.ts`
- Create: `src/ui/render.ts`
- Create: `src/ui/keyboard.ts`
- Create: `src/ui/clipboard.ts`
- Create: `src/main.ts`
- Create: `tests/render.test.mjs`

**Interfaces:**
- Produces: `renderView(viewId): RenderedView`.
- Produces: `renderApp(root, state): void`.
- Produces: keyboard and command event bindings.

- [ ] **Step 1: Write failing render tests**

Assert the about view includes the direct positioning statement, project output contains repository links and evidence, changelog output contains dates, and user-controlled text is HTML-escaped.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test`
Expected: FAIL because renderers are absent.

- [ ] **Step 3: Implement view renderers**

Render accessible sections, buttons, anchors, status text, line-number rows, and empty states. Keep DOM wiring in `render.ts` and static markup generation in `views.ts`.

- [ ] **Step 4: Implement keyboard, command, and clipboard interactions**

Support tabs, `j`, `k`, `g`, `G`, `/`, `:`, Escape, Enter, visible command buttons, email copy fallback, and focus-safe behavior.

- [ ] **Step 5: Verify tests pass**

Run: `npm test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add index.html src/ui src/main.ts tests/render.test.mjs
 git commit -m "feat: build vim portfolio interface"
```

### Task 5: Purposeful visual system and responsive behavior

**Files:**
- Create: `src/styles/base.css`
- Create: `src/styles/layout.css`
- Create: `src/styles/components.css`
- Create: `src/styles/responsive.css`

**Interfaces:**
- Produces: consistent Vim-like presentation for all semantic elements.

- [ ] **Step 1: Add a failing asset assertion**

Extend `tests/render.test.mjs` to require all four CSS files in `index.html` and named landmarks for tabs, buffer, and command line.

- [ ] **Step 2: Verify the assertion fails**

Run: `npm test`
Expected: FAIL because styles are not linked.

- [ ] **Step 3: Implement the visual system**

Use a restrained dark palette, styled scrollbar, precise one-pixel borders, high-contrast focus states, responsive single-column project rows, reduced-motion handling, and no glow or glass effects.

- [ ] **Step 4: Verify tests and build**

Run: `npm test && npm run build`
Expected: PASS and `dist/index.html` exists.

- [ ] **Step 5: Commit**

```bash
git add index.html src/styles tests/render.test.mjs
 git commit -m "style: add restrained vim workspace design"
```

### Task 6: Daily AI contract, documentation, and setup automation

**Files:**
- Create: `AGENTS.md`
- Create: `docs/DAILY_PORTFOLIO_AGENT.md`
- Create: `README.md`
- Create: `SETUP.sh`
- Create: `tests/docs.test.mjs`

**Interfaces:**
- Produces: deterministic daily update rules.
- Produces: `./SETUP.sh [repo-name]` private publishing workflow.

- [ ] **Step 1: Write failing documentation tests**

Assert the agent guide requires evidence, limits daily entries, forbids invented metrics, requires verification, and names the exact data files. Assert `SETUP.sh` defaults to private visibility and never contains a token literal.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test`
Expected: FAIL because documentation and setup files are absent.

- [ ] **Step 3: Write the agent contract and project README**

Document content philosophy, update decision rules, command examples, architecture, verification, and deployment without advertising the portfolio's framework.

- [ ] **Step 4: Implement SETUP.sh**

Check `git`, `node`, `npm`, and `gh`; require authenticated `gh`; run tests/check/build; create or reuse `mateusdcc/portfolio-vim` as private; set `origin`; push all branches and tags.

- [ ] **Step 5: Verify tests pass**

Run: `npm test && npm run check && npm run build`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add AGENTS.md docs/DAILY_PORTFOLIO_AGENT.md README.md SETUP.sh tests/docs.test.mjs
 git commit -m "docs: add daily portfolio agent workflow"
```

### Task 7: Browser verification and release packaging

**Files:**
- Create: `scripts/serve.mjs`
- Modify: `package.json`
- Create: `verification/verification.md`

**Interfaces:**
- Produces: `npm run serve` local static server.
- Produces: documented browser verification evidence.

- [ ] **Step 1: Add and test the static server**

Serve `dist/` with correct MIME types and a 404 for missing files. Add a Node test for the MIME map and safe path resolver.

- [ ] **Step 2: Run the complete automated suite**

Run: `npm test && npm run check && npm run build`
Expected: PASS without warnings.

- [ ] **Step 3: Verify in a browser**

Check desktop and mobile widths, all views, keyboard commands, direct repository links, email copy, focus visibility, styled scrollbar, reduced motion, and the browser console.

- [ ] **Step 4: Record evidence**

Write exact commands, pass counts, browser checks, and any environment publishing limitation to `verification/verification.md`.

- [ ] **Step 5: Commit**

```bash
git add scripts/serve.mjs package.json tests verification
 git commit -m "test: verify portfolio release"
```
