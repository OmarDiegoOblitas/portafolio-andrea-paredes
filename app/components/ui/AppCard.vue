<template>
  <article class="app-card surface-card">
    <slot />
  </article>
</template>

<style scoped>
.app-card {
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  background:
    linear-gradient(140deg, hsl(175 84% 40% / 0.08), transparent 35%),
    var(--clr-surface);
  transition: transform var(--duration-base) var(--ease-spring), box-shadow var(--duration-base) var(--ease-in-out);
}

@media (min-width: 768px) {
  .app-card:hover,
  .app-card:focus-within {
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }
}
</style>
