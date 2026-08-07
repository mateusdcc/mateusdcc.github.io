export const projectsPartC: readonly string[] = [
  `---
slug: the-blogger
title: The Blogger
summary: Static markdown publishing engine for technical blogs.
problem: Dynamic blogging platforms require database management for simple markdown file publishing.
technologies: TypeScript, Node.js
repository: https://github.com/mateusdcc/the-blogger
status: maintained
createdAt: 2026-05-24
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/the-blogger
---

- Converts folder structures of raw markdown files into static HTML article bundles.
- Parses frontmatter headers for metadata indexing and tag generation.`,

  `---
slug: mateusdcc-blog
title: MateusDCC Blog
summary: Markdown content collection and static generator for personal engineering articles.
problem: Technical writing repository needs clear separation between raw markdown content and rendering scripts.
technologies: Markdown, HTML
repository: https://github.com/mateusdcc/mateusdcc-blog
status: archived
createdAt: 2024-07-13
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/mateusdcc-blog
---

- Holds raw technical markdown posts and static site generator output configs.
- Maintains article archives with tag categorizations and RSS feed outputs.`,

  `---
slug: portfolio
title: Portfolio Architecture
summary: Terminal-inspired portfolio web application with Vim-like navigation and file tree buffer management.
problem: Standard portfolio sites rely on generic scrolling templates that obscure command-line efficiency and structured project evidence.
technologies: TypeScript, HTML5, CSS3
repository: https://github.com/mateusdcc/portfolio
status: active
createdAt: 2025-06-07
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/portfolio
---

- Implements a keyboard-driven Vim navigation system, command bar parser, and file tree buffer navigation.
- Operates entirely on markdown content files parsed dynamically from the content/ directory.`,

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

  `---
slug: dotfiles
title: Dotfiles
summary: Personal shell and editor configuration scripts for Unix environments.
problem: Maintaining consistent terminal environments across workstations requires shell and editor dotfile versioning.
technologies: SCSS, Shell, Vimscript
repository: https://github.com/mateusdcc/dotfiles
status: maintained
createdAt: 2022-07-21
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/dotfiles
---

- Contains Zsh, Neovim, tmux, and terminal color scheme configurations.
- Features automated symlink bootstrap scripts for setting up new Unix machines.`,

  `---
slug: home-manager
title: Home Manager Settings
summary: NixOS home-manager modular configuration scripts.
problem: System configuration modules require modular organization for user profiles and package sets.
technologies: Lua, Nix
repository: https://github.com/mateusdcc/home-manager
status: maintained
createdAt: 2022-02-20
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/home-manager
---

- Configures NixOS user space utilities and Neovim Lua plugin setups.
- Manages declarative user packages and environment configuration modules.`,

  `---
slug: mateusdcc
title: MateusDCC Profile
summary: Special GitHub profile repository holding public bio and engineering overview.
problem: GitHub profile README requires explicit markdown structure to summarize primary projects and contact channels.
technologies: Markdown
repository: https://github.com/mateusdcc/mateusdcc
status: active
createdAt: 2023-01-16
stars: 0
links:
  - label: source
    url: https://github.com/mateusdcc/mateusdcc
---

- Holds the primary GitHub profile README markdown displayed on github.com/mateusdcc.
- Outlines primary open-source projects, system focus, and contact coordinates.`,
];
