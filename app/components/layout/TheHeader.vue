<script setup lang="ts">
import { Menu, Moon, Sun } from 'lucide-vue-next'

const isMenuOpen = ref(false)
const { isDark, toggleTheme } = useTheme()

const navItems = [
  { label: 'Inicio', to: { path: '/', hash: '#inicio' } },
  { label: 'Sobre mi', to: { path: '/', hash: '#sobre-mi' } },
  { label: 'Habilidades', to: { path: '/', hash: '#habilidades' } },
  { label: 'Proyectos', to: { path: '/', hash: '#proyectos' } },
  { label: 'Publicaciones', to: { path: '/', hash: '#publicaciones' } },
  { label: 'Contacto', to: { path: '/', hash: '#contacto' } },
]

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <NuxtLink to="/" class="header__brand focus-ring touch-target">Ing. Quimica</NuxtLink>

      <nav class="header__nav" aria-label="Navegacion principal">
        <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" class="header__link focus-ring">{{ item.label }}</NuxtLink>
      </nav>

      <div class="header__actions">
        <button
          class="icon-btn focus-ring touch-target"
          type="button"
          :aria-label="isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
          @click="toggleTheme"
        >
          <Sun v-show="isDark" :size="18" aria-hidden="true" />
          <Moon v-show="!isDark" :size="18" aria-hidden="true" />
        </button>

        <button class="icon-btn icon-btn--menu focus-ring touch-target" type="button" aria-label="Abrir menu" @click="isMenuOpen = true">
          <Menu :size="20" />
        </button>
      </div>
    </div>

    <TheMobileMenu :open="isMenuOpen" :items="navItems" @close="closeMenu" />
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  backdrop-filter: blur(8px);
  background-color: color-mix(in srgb, var(--clr-surface) 86%, transparent);
  border-bottom: 1px solid var(--clr-border);
}

.header__inner {
  min-height: 72px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--space-sm);
}

.header__brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--fs-md);
}

.header__nav {
  display: none;
}

.header__actions {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border-radius: var(--radius-full);
  border: 1px solid var(--clr-border);
  background: var(--clr-surface);
  color: var(--clr-text);
}

.icon-btn :deep(svg) {
  width: 18px;
  height: 18px;
  stroke: currentColor;
  flex-shrink: 0;
}

@media (min-width: 768px) {
  .header__inner {
    grid-template-columns: auto 1fr auto;
  }

  .header__nav {
    display: inline-flex;
    justify-content: center;
    gap: var(--space-md);
  }

  .header__link {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    color: var(--clr-text-muted);
    font-weight: 600;
    transition: color var(--duration-fast) var(--ease-in-out);
  }

  .header__link:hover,
  .header__link:focus-visible {
    color: var(--clr-primary-700);
  }

  .icon-btn--menu {
    display: none;
  }
}
</style>
