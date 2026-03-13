<template>
  <main style="font-family: sans-serif; padding: 2rem;">
    <h1>Nuxt Layers PoC 🚀</h1>
    <p>The button below uses <code>--color-primary</code> and <code>--font-size-base</code> from the design tokens.</p>

    <!-- BaseButton is automatically available via the nuxt-layer module -->
    <BaseButton @click="count++">
      Click me! ({{ count }}x)
    </BaseButton>
  </main>
</template>

<script setup lang="ts">
const count = ref(0)
</script>
