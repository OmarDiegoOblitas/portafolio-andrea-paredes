import { computed, watchEffect } from 'vue'
import { useColorMode, usePreferredDark } from '@vueuse/core'

type Theme = 'light' | 'dark'

export const useTheme = () => {
  const preferredDark = usePreferredDark()
  const colorMode = useColorMode({
    attribute: 'data-theme',
    storageKey: 'portfolio-bioquimico-theme',
    initialValue: preferredDark.value ? 'dark' : 'light',
    modes: {
      dark: 'dark',
      light: 'light',
    },
  })

  watchEffect(() => {
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', colorMode.value)
    }
  })

  const theme = computed<Theme>({
    get: () => (colorMode.value === 'dark' ? 'dark' : 'light'),
    set: (value) => {
      colorMode.value = value
    },
  })

  const isDark = computed(() => theme.value === 'dark')

  const toggleTheme = () => {
    theme.value = isDark.value ? 'light' : 'dark'
  }

  return {
    theme,
    isDark,
    toggleTheme,
  }
}
