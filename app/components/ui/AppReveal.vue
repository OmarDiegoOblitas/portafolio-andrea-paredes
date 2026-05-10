<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { usePortfolioReducedMotion } from '../../composables/useReducedMotion'

interface Props {
  threshold?: number
  rootMargin?: string
  once?: boolean
  delay?: number
}

const props = withDefaults(defineProps<Props>(), {
  threshold: 0.2,
  rootMargin: '0px 0px -10% 0px',
  once: true,
  delay: 0,
})

const { elementRef, isVisible } = useScrollReveal({
  threshold: props.threshold,
  rootMargin: props.rootMargin,
  once: props.once,
})
const { prefersReducedMotion } = usePortfolioReducedMotion()

const playReveal = () => {
  if (!elementRef.value || prefersReducedMotion.value) return

  elementRef.value.animate(
    [
      { opacity: 0, transform: 'translateY(20px)' },
      { opacity: 1, transform: 'translateY(0px)' },
    ],
    {
      duration: 700,
      delay: props.delay,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'both',
    },
  )
}

watch(isVisible, (visible) => {
  if (visible) {
    playReveal()
  }
})

onMounted(() => {
  if (prefersReducedMotion.value && elementRef.value) {
    elementRef.value.style.opacity = '1'
    elementRef.value.style.transform = 'none'
  }
})
</script>

<template>
  <div ref="elementRef" class="app-reveal" :class="{ 'is-visible': isVisible }">
    <slot />
  </div>
</template>

<style scoped>
.app-reveal {
  opacity: 0;
}

.app-reveal.is-visible {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .app-reveal {
    opacity: 1;
  }
}
</style>
