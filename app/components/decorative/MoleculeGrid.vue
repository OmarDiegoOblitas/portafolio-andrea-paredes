<template>
  <div class="molecule-grid" aria-hidden="true" />
</template>

<style scoped>
.molecule-grid {
  position: absolute;
  inset: 0;
  z-index: var(--z-below);
  pointer-events: none;
  opacity: 0.22;
  background-image:
    linear-gradient(30deg, hsl(173 80% 40% / 0.3) 12%, transparent 12.5%, transparent 87%, hsl(173 80% 40% / 0.3) 87.5%, hsl(173 80% 40% / 0.3)),
    linear-gradient(150deg, hsl(240 84% 62% / 0.16) 12%, transparent 12.5%, transparent 87%, hsl(240 84% 62% / 0.16) 87.5%, hsl(240 84% 62% / 0.16));
  background-size: 44px 76px;
}
</style>
