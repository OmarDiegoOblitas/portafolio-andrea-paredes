<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
}>()
</script>

<template>
  <header class="section-title">
    <p v-if="eyebrow" class="section-title__eyebrow mono">{{ eyebrow }}</p>
    <h2>{{ title }}</h2>
    <p v-if="subtitle" class="section-title__subtitle">{{ subtitle }}</p>
  </header>
</template>

<style scoped>
.section-title {
  display: grid;
  gap: var(--space-xs);
  margin-bottom: var(--space-lg);
}

.section-title__eyebrow {
  color: var(--clr-primary-700);
  font-size: var(--fs-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.section-title__subtitle {
  max-width: 56ch;
}
</style>
