import { defineNuxtModule, addComponent, createResolver } from '@nuxt/kit'
import { readdirSync } from 'fs'

type Theme = 'default' | 'ocean' | 'forest'
interface ModuleOptions { theme: Theme }

/**
 * Nuxt module voor @poc/ui-components.
 *
 * Het `theme` module-option is de enige bron van waarheid:
 *  - build-time: laadt alleen het CSS-bestand van het actieve theme
 *  - runtime:    synct de waarde naar appConfig zodat de plugin `data-theme` correct zet
 *
 * Gebruik in nuxt.config.ts van de consuming app:
 *   uiComponents: { theme: 'ocean' }
 */
export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@poc/ui-components',
    configKey: 'uiComponents',
  },
  defaults: { theme: 'default' },
  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    // Laad alleen het CSS-bestand van het actieve theme (tree-shaking voor tokens).
    nuxt.options.css.unshift(`@poc/design-tokens/dist/theme-${options.theme}.css`)

    // Sync naar public runtimeConfig zodat de plugin `data-theme` correct zet.
    nuxt.options.runtimeConfig.public.theme = options.theme

    // Registreer elk component zodat Nuxt tree-shaking kan toepassen.
    const componentsDir = resolve('../../ui-components/src/components')
    const components = readdirSync(componentsDir)
      .filter((f) => f.endsWith('.vue'))
      .map((f) => f.replace('.vue', ''))

    for (const name of components) {
      addComponent({
        name,
        export: 'default',
        filePath: resolve(`../../ui-components/src/components/${name}.vue`),
      })
    }
  },
})
