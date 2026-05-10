import { useMediaQuery } from '@vueuse/core'

export const usePortfolioReducedMotion = () => {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  return {
    prefersReducedMotion,
  }
}
