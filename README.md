![Visualisation of Nuxt Layers + Component library POC](./architecture.png)

# Nuxt Layers + Component Library POC

A proof-of-concept monorepo that demonstrates how to build a **Vue 3 component library** and expose it to **Nuxt applications via a Nuxt Layer** — with proper CSS tree-shaking, multi-theme support via design tokens, and zero boilerplate for the consumer.

The key insight: the component library (`@poc/ui-components`) is **plain Vue 3** — it has no Nuxt dependency and can be used in any Vue 3 app. The **Nuxt Layer** (`@poc/nuxt-layer`) acts as a thin adapter that provides Nuxt-native auto-imports, theme selection, and optimal CSS loading — without the consumer needing to configure anything manually.

---

## Repository structure

```
nuxt-layers-component-lib-poc/
├── apps/
│   └── web-app/               # Nuxt 3 consuming application
├── packages/
│   ├── design-tokens/         # CSS custom properties via Style Dictionary
│   ├── ui-components/         # Pure Vue 3 component library (framework-agnostic)
│   └── nuxt-layer/            # Nuxt Layer: adapter between ui-components and Nuxt
├── package.json               # Root scripts (pnpm workspaces)
└── pnpm-workspace.yaml
```

---

## Packages explained

### `@poc/design-tokens`

Generates per-theme CSS files using [Style Dictionary](https://amzn.github.io/style-dictionary/). Each theme is a JSON token file that compiles to a CSS file with scoped custom properties.

```
tokens/
  theme-default.json  →  dist/theme-default.css  (uses :root + [data-theme="default"])
  theme-ocean.json    →  dist/theme-ocean.css     (uses [data-theme="ocean"])
  theme-forest.json   →  dist/theme-forest.css    (uses [data-theme="forest"])
```

**Only the active theme's CSS file is ever loaded** — no unused theme CSS reaches the browser.

### `@poc/ui-components`

A plain Vue 3 component library — no Nuxt dependency, works in any Vue 3 app. Components use CSS custom properties defined by `@poc/design-tokens`, so they automatically adapt to the active theme.

Built with Vite in **library mode** with `cssCodeSplit: true`, producing one `.mjs` + one `.css` per component:

```
dist/
  index.mjs
  components/BaseButton.mjs
  BaseButton.css
```

This means a plain Vue app can import a single component and only pay for that component's JS and CSS — no unused code included.

**Usage in a plain Vue app:**

```ts
import { BaseButton } from '@poc/ui-components'
import '@poc/ui-components/dist/BaseButton.css'
import '@poc/design-tokens/dist/theme-default.css'
```

### `@poc/nuxt-layer`

A [Nuxt Layer](https://nuxt.com/docs/getting-started/layers) that wraps `@poc/ui-components` for Nuxt apps. It provides:

- **Auto-imports**: all components are auto-discovered and registered globally — no manual imports needed in templates
- **Tree-shaking**: Nuxt only bundles components that are actually used in the app's templates
- **Theme selection**: one line in `nuxt.config.ts` controls which theme CSS is loaded and sets `data-theme` on `<html>`
- **CSS optimization**: only the active theme's CSS file is added to the build

The layer is a **separate package** and does not need to be part of the application you're building. It can be published to npm and consumed by any Nuxt application.

---

## Why this approach is great for component library consumers

### Without a Nuxt Layer

Using a component library in a Nuxt app without a dedicated layer requires the consumer to manually wire up everything:

```ts
// nuxt.config.ts — consumer has to figure all this out themselves
export default defineNuxtConfig({
	css: ['my-lib/dist/theme-default.css'],
	components: [{ path: 'node_modules/my-lib/src/components', global: true }],
	vite: { optimizeDeps: { include: ['my-lib'] } }
})
```

And components are not truly tree-shaken — either all components are globally registered, or the consumer manually imports what they need.

### With a Nuxt Layer

The consumer simply extends the layer and sets their theme:

```ts
// apps/web-app/nuxt.config.ts
export default defineNuxtConfig({
	extends: ['@poc/nuxt-layer'],
	uiComponents: { theme: 'forest' }
})
```

That's it. Nuxt handles the rest:

| Feature                | What happens automatically                                                |
| ---------------------- | ------------------------------------------------------------------------- |
| Component registration | All components auto-imported via `addComponent`                           |
| Tree-shaking           | Nuxt only bundles components found in templates                           |
| Theme CSS              | Only `theme-forest.css` is loaded — not all 3 theme files                 |
| `data-theme` attribute | Set on `<html>` server-side (SSR-safe) and client-side                    |
| New components         | Drop a `.vue` file into `ui-components/src/components/` — auto-discovered |

---

## How theme selection works end-to-end

```
nuxt.config.ts
  uiComponents: { theme: 'forest' }
        │
        ▼
packages/nuxt-layer/modules/ui-components.ts  (build time)
  → nuxt.options.css.unshift('theme-forest.css')    ← only this CSS loaded
  → nuxt.options.runtimeConfig.public.theme = 'forest'
        │
        ▼
packages/nuxt-layer/plugins/ui-components.ts  (runtime)
  → useRuntimeConfig().public.theme === 'forest'
  → <html data-theme="forest">
        │
        ▼
CSS custom properties in theme-forest.css activated
  → --color-primary: #16a34a  (green)
  → BaseButton renders with green background
```

**Why `runtimeConfig.public` and not `app.config.ts`?**

`app.config.ts` values are runtime-only in Nuxt 3 — they are compiled into the runtime bundle and are never available during module setup (build time). Setting a value in `nuxt.options.appConfig` from a module does not override what's in `app.config.ts` files at runtime.

`runtimeConfig.public` is the correct Nuxt pattern for passing build-time values (module options) to runtime code (plugins). The module writes the value once, the plugin reads it reliably.

---

## How CSS tree-shaking works

There are two levels of CSS optimization in this setup:

### 1. Component CSS (scoped styles in `.vue` files)

The `@poc/nuxt-layer` module registers components by pointing `addComponent` directly at the **source `.vue` files** in `@poc/ui-components/src/components/`. This means Nuxt/Vite compiles those components as part of the app build.

Nuxt's component auto-import system only includes components that appear in templates. If `BaseButton` is never used, its scoped CSS never enters the bundle.

### 2. Design token CSS (theme files)

The module reads `options.theme` at build time and calls `nuxt.options.css.unshift(...)` with only the matching theme file. The other two theme files are never loaded — not even as an async chunk.

---

## Getting started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) 8+

### Install

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

This runs the full pipeline: build design tokens → build ui-components → start the Nuxt dev server.

### Build

```bash
pnpm build
```

### Change the active theme

In `apps/web-app/nuxt.config.ts`:

```ts
uiComponents: {
	theme: 'ocean'
} // 'default' | 'ocean' | 'forest'
```

### Add a new component

1. Create `packages/ui-components/src/components/MyComponent.vue`
2. Use `var(--color-primary)` and other design tokens for styling
3. Run `pnpm dev` — the component is automatically discovered and registered

### Add a new theme

1. Create `packages/design-tokens/tokens/theme-brand.json` with your token values
2. Add `'brand'` to the `Theme` type in `packages/nuxt-layer/modules/ui-components.ts`
3. Run `pnpm build:tokens`
4. Set `uiComponents: { theme: 'brand' }` in your app's `nuxt.config.ts`

---

## Using `@poc/ui-components` without Nuxt

The component library is plain Vue 3 — no Nuxt required. In any Vue 3 app:

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import '@poc/design-tokens/dist/theme-default.css'

createApp(App).mount('#app')
```

```vue
<script setup>
import { BaseButton } from '@poc/ui-components'
import '@poc/ui-components/dist/BaseButton.css'
</script>

<template>
	<BaseButton>Click me</BaseButton>
</template>
```

---

## GitHub Copilot setup

This repository uses the [github-copilot-starter](https://github.com/devbyray/github-copilot-starter) as the basis for the `.github` folder. It provides:

- **`copilot-instructions.md`** — project context for GitHub Copilot
- **Agent Skills** — dynamic, per-language guidelines (Vue, Nuxt, CSS, TypeScript, testing, commits, etc.)
- **Custom Instructions** — always-active principles (SOLID/DRY/KISS, security, accessibility)
- **Reusable Prompts** — code review, spec-driven workflow, and more

---

## Tech stack

| Package                                                      | Purpose                                              |
| ------------------------------------------------------------ | ---------------------------------------------------- |
| [Nuxt 3](https://nuxt.com)                                   | Application framework                                |
| [Nuxt Layers](https://nuxt.com/docs/getting-started/layers)  | Layer system for extending Nuxt apps                 |
| [@nuxt/kit](https://nuxt.com/docs/guide/going-further/kit)   | `defineNuxtModule`, `addComponent`, `createResolver` |
| [Vue 3](https://vuejs.org)                                   | Component framework                                  |
| [Vite](https://vitejs.dev)                                   | Build tool (library mode, CSS code splitting)        |
| [Style Dictionary](https://amzn.github.io/style-dictionary/) | Design token transformation                          |
| [pnpm workspaces](https://pnpm.io/workspaces)                | Monorepo management                                  |
