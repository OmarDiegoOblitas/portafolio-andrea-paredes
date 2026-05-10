<script setup lang="ts">
interface Props {
  to?: string | null
  href?: string | null
  variant?: 'primary' | 'secondary' | 'ghost'
  block?: boolean
  external?: boolean
}

withDefaults(defineProps<Props>(), {
  to: null,
  href: null,
  variant: 'primary',
  block: false,
  external: false,
})
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="app-button focus-ring touch-target"
    :class="[`app-button--${variant}`, { 'app-button--block': block }]"
  >
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    class="app-button focus-ring touch-target"
    :class="[`app-button--${variant}`, { 'app-button--block': block }]"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button
    v-else
    type="button"
    class="app-button focus-ring touch-target"
    :class="[`app-button--${variant}`, { 'app-button--block': block }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  min-block-size: 44px;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-full);
  border: 1px solid transparent;
  font-weight: 700;
  font-size: var(--fs-sm);
  transition: transform var(--duration-fast) var(--ease-spring),
    box-shadow var(--duration-base) var(--ease-in-out),
    background-color var(--duration-base) var(--ease-in-out);
}

.app-button:active {
  transform: translateY(1px) scale(0.99);
}

.app-button--primary {
  background: linear-gradient(120deg, var(--clr-primary-500), var(--clr-accent-400));
  color: white;
  box-shadow: var(--shadow-md);
}

.app-button--secondary {
  background-color: var(--clr-surface);
  border-color: var(--clr-border);
  color: var(--clr-text);
}

.app-button--ghost {
  background-color: transparent;
  border-color: var(--clr-border);
  color: var(--clr-text-muted);
}

.app-button--block {
  width: 100%;
}

@media (min-width: 768px) {
  .app-button:hover,
  .app-button:focus-visible {
    transform: translateY(-2px);
    box-shadow: var(--shadow-glow);
  }
}
</style>
