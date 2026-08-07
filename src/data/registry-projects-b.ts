export const projectsPartB: readonly string[] = [
  `---
slug: dawl-tui
title: DAWL TUI
summary: Terminal user interface for inspecting and stepping through DAWL execution trees.
problem: CLI tools for workflow inspection often dump wall-of-text logs instead of structured interactive terminal trees.
technologies: Rust, Ratatui, DAWL
repository: https://github.com/mateusdcc/dawl-tui
status: active
createdAt: 2026-08-03
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dawl-tui
---

- Built with Rust and Ratatui to render responsive tree views of agent workflow executions.
- Supports keyboard-driven navigation, node filtering, and step inspect modes for debugging DAWL runs.`,

  `---
slug: home-manager
title: Home Manager & Dotfiles
summary: Personal shell, editor, and NixOS home-manager modular dotfile configurations for Unix environments.
problem: Maintaining consistent development environments across workstations requires modular dotfile and user package versioning.
technologies: Lua, Nix, Shell, Vimscript
repository: https://github.com/mateusdcc/home-manager
status: active
createdAt: 2022-02-20
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/home-manager
---

- Manages declarative user packages, Zsh, Neovim Lua plugins, tmux, and terminal color schemes.
- Provides modular system configuration scripts for reproducible Unix environments.`,

  `---
slug: mateusdcc-github-io
title: mateusdcc.github.io
summary: GitHub Pages root entry point and deployment target for Mateus Cavalcanti.
problem: Root personal domain hosting needs automated deployment pipelines for generated static site bundles.
technologies: TypeScript, GitHub Pages, CI/CD
repository: https://github.com/mateusdcc/mateusdcc.github.io
status: active
createdAt: 2022-08-05
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/mateusdcc.github.io
---

- Houses the published static site output served at mateusdcc.github.io.
- Runs continuous integration deployment workflows on push to the primary branch.`,
];
