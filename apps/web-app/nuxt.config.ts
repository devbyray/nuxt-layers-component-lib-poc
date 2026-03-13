export default defineNuxtConfig({
	extends: ['@poc/nuxt-layer'],
	// Available options: 'default' | 'ocean' | 'forest'
	uiComponents: { theme: 'ocean' },

	compatibilityDate: '2025-05-01',

	vite: {
		optimizeDeps: {
			exclude: ['#app-manifest']
		}
	},

	devtools: { enabled: true }
})
