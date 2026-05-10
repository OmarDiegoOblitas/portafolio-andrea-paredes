<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { useSwipe } from '@vueuse/core'

interface NavItem {
  label: string
  to: {
    path: string
    hash: string
  }
}

const props = defineProps<{
  open: boolean
  items: NavItem[]
}>()

const emit = defineEmits<{
  close: []
}>()

const panelRef = ref<HTMLElement | null>(null)

useSwipe(panelRef, {
  onSwipeEnd(_, direction) {
    if (direction === 'right') {
      emit('close')
    }
  },
})

watch(
  () => props.open,
  (isOpen) => {
    if (!import.meta.client) return
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

onUnmounted(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <div class="mobile-menu" :class="{ 'mobile-menu--open': open }" @click.self="emit('close')">
      <aside ref="panelRef" class="mobile-menu__panel" aria-label="Menu movil">
        <button class="mobile-menu__close touch-target focus-ring" type="button" aria-label="Cerrar menu" @click="emit('close')">
          <X :size="20" />
        </button>

        <nav class="mobile-menu__nav" aria-label="Navegacion movil">
          <NuxtLink v-for="item in items" :key="item.label" :to="item.to" class="mobile-menu__link focus-ring" @click="emit('close')">
            {{ item.label }}
          </NuxtLink>
        </nav>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
  background: hsl(217 33% 10% / 0.48);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-base) var(--ease-in-out);
}

.mobile-menu--open {
  opacity: 1;
  pointer-events: auto;
}

.mobile-menu__panel {
  height: 100%;
  width: min(86vw, 320px);
  margin-left: auto;
  background: var(--clr-surface);
  border-left: 1px solid var(--clr-border);
  transform: translateX(100%);
  transition: transform var(--duration-base) var(--ease-out-expo);
  padding: var(--space-lg) var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.mobile-menu--open .mobile-menu__panel {
  transform: translateX(0);
}

.mobile-menu__close {
  align-self: flex-end;
  min-width: 44px;
  min-height: 44px;
  border-radius: var(--radius-full);
  border: 1px solid var(--clr-border);
  background: var(--clr-surface-alt);
}

.mobile-menu__nav {
  display: grid;
  gap: var(--space-xs);
}

.mobile-menu__link {
  min-height: 44px;
  display: flex;
  align-items: center;
  padding-inline: var(--space-sm);
  border-radius: var(--radius-md);
  color: var(--clr-text);
  border: 1px solid transparent;
}

.mobile-menu__link:active,
.mobile-menu__link:focus-visible {
  border-color: var(--clr-primary-300);
  background: hsl(173 80% 40% / 0.1);
}

@media (min-width: 768px) {
  .mobile-menu {
    display: none;
  }
}
</style>
