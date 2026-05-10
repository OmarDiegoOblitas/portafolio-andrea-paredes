<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__left">
        <p class="mono">Laboratorio + Datos + Ingenieria</p>
        <p>© {{ new Date().getFullYear() }} Portfolio Ingenieria Quimica. Construido con Nuxt 4.</p>
      </div>
      <div class="footer__social">
        <a
          v-for="link in profile.socialLinks"
          :key="link.platform"
          :href="link.url"
          :title="link.label"
          target="_blank"
          rel="noopener noreferrer"
          class="social-link"
          :data-platform="link.platform"
        >
          <svg v-if="getSocialSVG(link.platform)" class="social-icon" viewBox="0 0 24 24" fill="currentColor">
            <path :d="getSocialSVG(link.platform)" />
          </svg>
          <span v-else class="social-icon-fallback">{{ link.label.charAt(0) }}</span>
          <span class="sr-only">{{ link.label }}</span>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { usePortfolioData } from '~/composables/usePortfolioData'

const { profile } = usePortfolioData()

// SVG paths de redes sociales oficiales
const socialSVGs: Record<string, string> = {
  linkedin: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838a3.999 3.999 0 100 7.998 3.999 3.999 0 000-7.998zm0 6.598a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2zm5.538-6.807a.935.935 0 110 1.87.935.935 0 010-1.87z',
  facebook: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5c-.563-.074-1.882-.256-3.583-.256-3.925 0-6.99 2.324-6.99 6.589v1.667z',
  future: 'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-1.25 16.518l-4.5-4.319 1.396-1.435 3.078 2.958 6.027-7.022 1.422 1.409-7.423 8.409z',
}

const getSocialSVG = (platform: string): string => {
  return socialSVGs[platform] || ''
}
</script>

<style scoped>
.footer {
  border-top: 1px solid var(--clr-border);
  padding-block: var(--space-lg);
  background: var(--clr-surface-alt);
}

.footer__inner {
  display: grid;
  gap: var(--space-md);
  justify-items: center;
  text-align: center;
}

.footer__inner p {
  font-size: var(--fs-sm);
}

.footer__left {
  display: grid;
  gap: var(--space-xs);
}

.footer__social {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  align-items: center;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  color: var(--clr-text);
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-link:hover {
  background: var(--clr-primary);
  color: var(--clr-surface);
  border-color: var(--clr-primary);
  transform: translateY(-2px);
}

.social-icon {
  width: 20px;
  height: 20px;
}

.social-icon-fallback {
  font-weight: bold;
  font-size: var(--fs-sm);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

@media (min-width: 768px) {
  .footer__inner {
    grid-template-columns: 1fr auto;
    align-items: center;
    justify-items: start;
    text-align: left;
  }

  .footer__left {
    grid-column: 1;
  }

  .footer__social {
    grid-column: 2;
    justify-self: end;
  }
}
</style>
