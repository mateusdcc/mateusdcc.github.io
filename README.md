# Mateus Cavalcanti — Portfolio

A portfolio organized as a small Vim workspace. It presents selected systems, the engineering problem behind each one, inspectable evidence, and a chronological change buffer.

The interface deliberately avoids skill bars, generic taglines, badge collections, decorative technology grids, generated icons, and a custom contact backend. Contact is a direct email link.

## Buffers

- `about.md` — current engineering focus.
- `projects/` — repository-backed systems and evidence.
- `changes.log` — material changes in reverse chronological order.
- `contact.txt` — direct email and GitHub links.

Use the visible tabs or Vim-style controls:

```text
j / k      next / previous line
g / G      first / last line
1 2 3 4    switch primary buffers
: or /     focus the command line
```

Commands include `:about`, `:projects`, `:changes`, `:contact`, `:help`, and `:q`.

## Development

No package installation is required when Node.js and TypeScript are available.

```bash
npm test
npm run check
npm run build
```

The build is written to `dist/`.

## Daily AI updates

Read `AGENTS.md` and `docs/DAILY_PORTFOLIO_AGENT.md`. The agent must inspect repository evidence, update only verified facts, add no more than one entry per project per day, and pass the full verification gate before committing.

## Private GitHub setup

`SETUP.sh` verifies the repository, creates or reuses a private GitHub repository under `mateusdcc`, configures `origin`, and pushes the complete history.

```bash
chmod +x SETUP.sh
./SETUP.sh
```

Override the repository name when needed:

```bash
./SETUP.sh portfolio-vim
```

The script requires an authenticated GitHub CLI session and never stores credentials.

## Content sources

The first release is based on the public repositories for Code Sentinel, Blockflora Lab, Cuboidify, and UI Resources MCP. Project claims are intentionally limited to facts visible in their code, tests, documentation, benchmarks, and commit history.
