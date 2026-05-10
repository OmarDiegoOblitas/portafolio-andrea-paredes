<script setup lang="ts">
interface Props {
  tone?: 'neutral' | 'primary' | 'accent' | 'success'
}

withDefaults(defineProps<Props>(), {
  tone: 'neutral',
})
</script>

<template>
  <span class="app-badge" :class="`app-badge--${tone}`">
    <slot />
  </span>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  min-block-size: 32px;
  padding-inline: var(--space-sm);
  border-radius: var(--radius-full);
  border: 1px solid var(--clr-border);
  font-size: var(--fs-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
}

.app-badge--neutral {
  background-color: var(--clr-surface-alt);
  color: var(--clr-text-muted);
}

.app-badge--primary {
  background-color: hsl(173 80% 40% / 0.12);
  color: var(--clr-primary-700);
}

.app-badge--accent {
  background-color: hsl(240 84% 62% / 0.12);
  color: var(--clr-accent-600);
}

.app-badge--success {
  background-color: hsl(133 72% 50% / 0.12);
  color: hsl(133 72% 30%);
}
</style>
