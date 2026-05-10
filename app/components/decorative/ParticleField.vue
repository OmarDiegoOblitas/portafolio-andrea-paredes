<script setup lang="ts">
const isHydrated = ref(false)

const particles = computed(() => {
  if (!isHydrated.value) {
    return []
  }
  return Array.from({ length: 18 }, (_, index) => ({
    id: index,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 1600}ms`,
  }))
})

onMounted(() => {
  isHydrated.value = true
})
</script>

<template>
  <div class="particle-field" aria-hidden="true">
    <span v-for="particle in particles" :key="particle.id" class="particle" :style="{ left: particle.left, top: particle.top, animationDelay: particle.delay }" />
  </div>
</template>

<style scoped>
.particle-field {
  position: absolute;
  inset: 0;
  z-index: var(--z-below);
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: linear-gradient(120deg, var(--clr-primary-500), var(--clr-accent-400));
  opacity: 0.35;
  animation: float 4s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .particle {
    animation: none;
  }
}
</style>
