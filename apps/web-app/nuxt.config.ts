export default defineNuxtConfig({
	extends: ['@poc/nuxt-layer'],

	compatibilityDate: '2026-03-13',

	// Theme instellen via module option → enige bron van waarheid.
	// Beschikbare waarden: 'default' | 'ocean' | 'forest'
	uiComponents: { theme: 'forest' },

	vite: {
		optimizeDeps: {
			exclude: ['#app-manifest']
		}
	},

	devtools: { enabled: true }
})
