import { ref, watch } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { usePortfolioReducedMotion } from './useReducedMotion'

interface ScrollRevealOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export const useScrollReveal = (options: ScrollRevealOptions = {}) => {
  const { threshold = 0.2, rootMargin = '0px', once = true } = options
  const elementRef = ref<HTMLElement | null>(null)
  const isVisible = ref(false)
  const { prefersReducedMotion } = usePortfolioReducedMotion()

  const { stop } = useIntersectionObserver(
    elementRef,
    ([entry]) => {
      if (!entry) return

      if (prefersReducedMotion.value) {
        isVisible.value = true
        if (once) {
          stop()
        }
        return
      }

      if (entry.isIntersecting) {
        isVisible.value = true
        if (elementRef.value) {
          elementRef.value.classList.add('is-visible')
        }
        if (once) {
          stop()
        }
      } else if (!once) {
        isVisible.value = false
        elementRef.value?.classList.remove('is-visible')
      }
    },
    {
      threshold,
      rootMargin,
    },
  )

  watch(
    prefersReducedMotion,
    (reduced) => {
      if (reduced) {
        isVisible.value = true
      }
    },
    { immediate: true },
  )

  return {
    elementRef,
    isVisible,
  }
}
