import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { readdirSync } from 'fs'

// Bouw automatisch een entry per .vue component
const componentEntries = Object.fromEntries(
  readdirSync(resolve(__dirname, 'src/components'))
    .filter((f) => f.endsWith('.vue'))
    .map((f) => {
      const name = f.replace('.vue', '')
      return [`components/${name}`, resolve(__dirname, `src/components/${f}`)]
    })
)

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        ...componentEntries,
      },
      formats: ['es'],
    },
    cssCodeSplit: true,
    rollupOptions: {
      external: ['vue'],
      output: {
        entryFileNames: '[name].mjs',
        chunkFileNames: '[name].mjs',
        assetFileNames: '[name][extname]',
      },
    },
  },
})
