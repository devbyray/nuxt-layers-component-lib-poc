**GitHub Copilot Instructions**

> A guide to help us get the best out of GitHub Copilot across our projects.

## 🧱 Project Overview

This repository is a **proof of concept** for building a Vue 3 component library that works seamlessly in both plain Vue apps and Nuxt applications via **Nuxt Layers**.

The monorepo is managed with **pnpm workspaces** and contains:

- `packages/design-tokens` — Design tokens generated with **Style Dictionary**, producing per-theme CSS variables (`theme-default.css`, `theme-ocean.css`, `theme-forest.css`) using `[data-theme]` selectors
- `packages/ui-components` — **Vue 3** component library built with **Vite** (multi-entry lib build, per-component CSS code splitting via `cssCodeSplit: true`)
- `packages/nuxt-layer` — **Nuxt Layer** package using `@nuxt/kit` (`defineNuxtModule`, `addComponent`) that auto-registers components and loads only the active theme CSS
- `apps/web-app` — **Nuxt 4** application consuming the layer via `extends: ['@poc/nuxt-layer']` with theme selection via module options

**Tech stack:**
- **Vue 3** (Composition API, `<script setup>`)
- **Nuxt 4.4** with Nuxt Layers (`extends` in `nuxt.config.ts`)
- **@nuxt/kit** — `defineNuxtModule`, `addComponent`, `addPlugin`
- **Vite** — multi-entry lib build with CSS code splitting
- **Style Dictionary** — design token generation to CSS custom properties
- **pnpm workspaces** — monorepo package management
- **TypeScript** throughout

## 🎯 Purpose

This repository demonstrates:

- How to build a **Vue 3 component library** that is usable both in plain Vue apps (via regular imports) and in Nuxt applications (via Nuxt Layers auto-discovery)
- **CSS tree-shaking** per component: only the CSS for components actually used is loaded
- **Multi-theme support** via design tokens: consumers select a theme via `uiComponents: { theme: 'forest' }` in `nuxt.config.ts` — only that theme's CSS is bundled
- **Nuxt Layers** architecture: the layer lives in its own package outside the consuming app, which is the recommended pattern for reusable Nuxt configuration, components, and plugins

Reference these instruction files for:

- Readable & maintainable code
- Efficient performance
- Consistent style across projects

## 🔧 General Guidelines

- Code language: English only
- Best practices: Follow SOLID, DRY, and KISS principles throughout all code
- Comments & docs: Write clear, concise JSDoc/TSDoc or XML comments where needed

### Architecture key points to respect

- **Components live in `packages/ui-components`** as `.vue` source files. Never move them into the Nuxt layer — they must remain usable in plain Vue apps.
- **The Nuxt module** (`packages/nuxt-layer/modules/ui-components.ts`) uses `addComponent` pointing to source `.vue` files, not compiled `.mjs`. Nuxt compiles them as part of the app build.
- **Theme loading** is controlled via `runtimeConfig.public.theme` (set in module, read in plugin) — never via `appConfig` which is runtime-only and unavailable during module setup.
- **CSS is auto-injected** by the module via `nuxt.options.css.push()` — only the active theme file is added.
- **Module absolute paths**: use `fileURLToPath(new URL('./modules/ui-components', import.meta.url))` — relative paths in layers resolve from the consuming app, not the layer.
- **Nuxt 4 srcDir**: app source files live in `app/` (e.g., `app/app.vue`, `app/pages/`).

---

## 📚 Guidelines Structure

### 🎯 Agent Skills (Dynamic Loading)

Language and framework-specific guidelines that load only when relevant:

- **JavaScript/TypeScript** - [javascript-typescript-standards](skills/javascript-typescript-standards/)
- **Vue.js** - [vue-development](skills/vue-development/)
- **Nuxt.js** - [nuxt-development](skills/nuxt-development/)
- **CSS** - [css-standards](skills/css-standards/)
- **HTML** - [html-standards](skills/html-standards/)
- **Markdown** - [markdown-standards](skills/markdown-standards/)
- **Testing & TDD** - [testing-tdd](skills/testing-tdd/)
- **Commit Messages** - [commit-conventions](skills/commit-conventions/)

[📖 Learn more about Agent Skills](skills/README.md)

### 🌐 Custom Instructions (Always Active)

Universal principles that apply to all code:

- **Coding Standards** - [coding.instructions.md](instructions/coding.instructions.md)
- **Best Practices** - [best-practices.instructions.md](instructions/best-practices.instructions.md)
- **Security** - [security.instructions.md](instructions/security.instructions.md)
- **Accessibility** - [accessibility.instructions.md](instructions/accessibility.instructions.md)
- **UI Guidelines** - [ui-guidelines.instructions.md](instructions/ui-guidelines.instructions.md)
- **Configuration** - [config.instructions.md](instructions/config.instructions.md)
- **Project Structure** - [project-file-structure.instructions.md](instructions/project-file-structure.instructions.md)

---

## User interactions

- Ask questions if you are unsure about the implementation details, design choices, or need clarification on the requirements
- Always answer in the same language as the question, but use English for the generated content like code, comments or docs
- Do not adopt a specific tone or persona; focus on technical accuracy.
