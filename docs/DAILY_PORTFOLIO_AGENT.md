# Daily Portfolio Update Procedure ("update the blog")

## Purpose

Keep the portfolio synchronized with demonstrable engineering output while resisting profile inflation. The portfolio is not an activity feed. It records material changes that improve what a reviewer can inspect or understand.

Trigger: When asked to **"update the blog"** or **"update portfolio"**, perform the procedure below.

## 1. Establish the update window

Read the first entry in `content/changelog.md` (or `src/data/changelog.ts`). Use its date and linked commit as the lower bound. Inspect commits made after that boundary across repositories owned by `mateusdcc` using `gh repo list mateusdcc --visibility=public`.

Ignore forks unless Mateus's original contribution is independently documented. Ignore repositories whose ownership, authorship, or project status cannot be verified. Do not unhide projects residing in `content/projects/.hidden/`.

## 2. Decide whether a change is material

A change qualifies when it does at least one of these:

- Introduces a meaningful capability or supported domain.
- Publishes reproducible evaluation, benchmarks, or research mapping.
- Changes a core algorithm, architecture boundary, safety model, or output contract.
- Produces a usable release, live application, or documented integration path.
- Fixes a failure that materially changes reliability or correctness.

Routine formatting, dependency bumps, generated asset refreshes, typo fixes, and internal refactors do not qualify alone. Related small commits may qualify together when they complete one inspectable result.

## 3. Gather evidence

For every candidate change, inspect:

1. The commit diff or pull request.
2. The repository README.
3. Tests that specify the behavior.
4. Benchmarks or generated results when a number is mentioned.
5. Architecture or research documentation when the summary names a method.
6. The live application only when the repository provides an official URL.

Never invent missing context. When evidence is incomplete, do not update the portfolio.

## 4. Update project facts conservatively

Edit `content/projects/<slug>.md` (and corresponding registry exports in `src/data/projects.ts` / `src/data/registry-*.ts`) whenever project facts, evidence, or links change. Every active public repository owned by `mateusdcc` must be included as a dedicated markdown file under `content/projects/<slug>.md` (unless in `content/projects/.hidden/`).

Each project markdown file must retain:

- One concrete problem statement.
- One factual summary.
- At least two inspectable evidence points.
- Technologies attached to that project, not a global skill inventory.
- A Mateus-owned repository URL.

All content must be imported/parsed from markdown files under `content/`. Never hardcode content in HTML or static TypeScript files.

## 5. Update the changelog

Edit `content/changelog.md` with at most one changelog entry per project per day.

Every entry requires:

- An ISO date in `YYYY-MM-DD` format.
- An existing project slug.
- One category: `release`, `feature`, `research`, or `maintenance`.
- One sentence describing the material result.
- A direct commit or pull request URL.

Place new entries first. Combine same-day commits that implement one result. Do not translate ordinary commit volume into claimed impact. Synchronize `src/data/registry-base.ts`.

## 6. Review the language

Reject copy containing any of these patterns:

- Self-rated expertise or percentages.
- “Passionate,” “cutting-edge,” “world-class,” “revolutionary,” or similar filler.
- Claims about scale without a source.
- Framework advertising disconnected from the engineering problem.
- First-person praise that the repository cannot substantiate.
- Comparisons to other developers.

Read every edited sentence as an interviewer would: “Where is the proof?” The linked repository should answer.

## 7. Verify, commit, and push

Run:

```bash
npm test
npm run check
npm run build
```

Review `git diff --check` and `git diff`. Confirm that generated output, secrets, unrelated files, and private information are absent.

Commit one logical update without agent co-author tags. Push to `main`:

```bash
git push origin mateusdcc/orca:main
git push origin main
```
