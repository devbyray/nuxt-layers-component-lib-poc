<template>
  <main style="font-family: sans-serif; padding: 2rem;">
    <h1>Nuxt Layers PoC 🚀</h1>
    <p>De knop hieronder gebruikt <code>--color-primary</code> en <code>--font-size-base</code> uit de design-tokens.</p>

    <!-- BaseButton is automatisch beschikbaar via de nuxt-layer plugin -->
    <BaseButton @click="count++">
      Klik mij! ({{ count }}x)
    </BaseButton>
  </main>
</template>

<script setup lang="ts">
const count = ref(0)
</script>
