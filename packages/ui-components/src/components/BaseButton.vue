<template>
  <button class="base-button" v-bind="$attrs">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  background-color: var(--color-primary, #3b82f6);
  color: #ffffff;
  font-size: var(--font-size-base, 16px);
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.base-button:hover {
  opacity: 0.85;
}
</style>
