/**
 * Past het actieve thema toe op <html> op basis van de module option `uiComponents.theme`,
 * doorgegeven via runtimeConfig.public. Component-registratie is in modules/ui-components.ts.
 */
export default defineNuxtPlugin(() => {
  const { public: { theme } } = useRuntimeConfig()

  if (import.meta.client) {
    document.documentElement.dataset.theme = theme as string
  }

  if (import.meta.server) {
    useHead({
      htmlAttrs: { 'data-theme': theme as string },
    })
  }
})
