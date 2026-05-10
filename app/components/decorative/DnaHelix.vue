<script setup lang="ts">
import { usePortfolioReducedMotion } from '../../composables/useReducedMotion'
import { useMouse } from '@vueuse/core'

const { prefersReducedMotion } = usePortfolioReducedMotion()
const svgElement = ref<SVGSVGElement | null>(null)
const { x: mouseX, y: mouseY } = useMouse()

const rotationX = computed(() => {
  if (prefersReducedMotion.value) return 0
  if (!svgElement.value) return 0
  const rect = svgElement.value.getBoundingClientRect()
  const centerY = rect.top + rect.height / 2
  const distance = mouseY.value - centerY
  return (distance / window.innerHeight) * 15
})

const rotationY = computed(() => {
  if (prefersReducedMotion.value) return 0
  if (!svgElement.value) return 0
  const rect = svgElement.value.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const distance = mouseX.value - centerX
  return (distance / window.innerWidth) * 15
})

const strandStyle = computed<Record<string, string>>(() => {
  if (prefersReducedMotion.value) {
    return {}
  }
  return {
    animation: 'dna-rotate 20s linear infinite, dna-pulse 4s ease-in-out infinite',
    transformStyle: 'preserve-3d',
    transform: `rotateX(${rotationX.value}deg) rotateY(${rotationY.value}deg)`,
    transition: 'transform 0.1s ease-out',
  }
})
</script>

<template>
  <div class="dna-wrap" aria-hidden="true">
    <svg ref="svgElement" viewBox="0 0 320 320" class="dna" :style="strandStyle" role="presentation">
      <defs>
        <linearGradient id="dnaA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="var(--clr-primary-500)" />
          <stop offset="100%" stop-color="var(--clr-accent-400)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#dnaA)" stroke-width="4">
        <path d="M80 30 C 180 70 140 130 240 170 C 140 210 180 270 80 290" />
        <path d="M240 30 C 140 70 180 130 80 170 C 180 210 140 270 240 290" />
      </g>
      <g stroke="var(--clr-primary-300)" stroke-width="2" opacity="0.8">
        <line v-for="index in 12" :key="index" x1="96" :y1="index * 22" x2="224" :y2="index * 22" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
@keyframes dna-rotate {
  from {
    transform: rotateZ(0deg);
  }
  to {
    transform: rotateZ(360deg);
  }
}

@keyframes dna-pulse {
  0%, 100% {
    filter: drop-shadow(var(--shadow-glow)) brightness(1);
  }
  50% {
    filter: drop-shadow(var(--shadow-glow)) brightness(1.15);
  }
}

.dna-wrap {
  width: min(80vw, 340px);
  margin-inline: auto;
  aspect-ratio: 1;
  perspective: 1000px;
}

.dna {
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}

@media (prefers-reduced-motion: reduce) {
  .dna {
    animation: none !important;
    transform: none !important;
  }
}
</style>


<!-- 9	ALEJANDRO FIDEL	 	STOICESCU	11/10/79	9016842872	CI	correo-9016842872@mailinator.com	7114365057	J#ymNWJd78ghMa>N -->