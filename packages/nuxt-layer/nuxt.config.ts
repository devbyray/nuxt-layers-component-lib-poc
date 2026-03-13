import { fileURLToPath } from 'url'

export default defineNuxtConfig({
  // CSS wordt dynamisch geladen door de module op basis van app.config.ts `theme`.
  modules: [
    fileURLToPath(new URL('./modules/ui-components', import.meta.url)),
  ],
})
