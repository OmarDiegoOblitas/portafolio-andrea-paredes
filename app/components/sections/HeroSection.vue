<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

const { profile } = usePortfolioData()
</script>

<template>
  <section id="inicio" class="hero section">
    <MoleculeGrid />
    <ParticleField />

    <div class="container hero__inner">
      <AppReveal>
        <div class="hero__content stack">
          <div class="hero__identity">
            <!-- <div class="hero__photo-slot">
              <img class="hero__photo" src="/andi.png" alt="Foto de Andrea Rosario">
            </div> -->
            <div class="hero__identity-text stack">
              <p class="mono hero__eyebrow">Ingenieria</p>
              <h1>
                {{ profile.name }}
                <span class="text-gradient">{{ profile.title }}</span>
              </h1>
            </div>
          </div>
          <div>
            <p class="hero__subtitle">{{ profile.subtitle }}</p>
          </div>
          <p>{{ profile.bio }}</p>
          <div class="hero__actions">
            <AppButton href="#proyectos" block>Ver proyectos
              <ArrowRight :size="16" />
            </AppButton>
            <AppButton v-if="profile.cvUrl" :href="profile.cvUrl" variant="secondary" block external>Descargar CV</AppButton>
            <span v-else class="cv-unavailable">CV no disponible</span>
          </div>
        </div>
      </AppReveal>

      <AppReveal :delay="180">
        <DnaHelix />
      </AppReveal>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: clip;
}

.hero__inner {
  display: grid;
  gap: var(--space-xl);
  align-items: center;
}

.hero__content {
  text-align: center;
  justify-items: center;
}

.hero__identity {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-md);
  align-items: center;
}

.hero__identity-text {
  justify-items: center;
}

.hero__photo-slot {
  width: clamp(100px, 18vw, 180px);
  aspect-ratio: 1;
  overflow: hidden;
  flex-shrink: 0;
}

.hero__photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
}

.hero__eyebrow {
  font-size: var(--fs-xs);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--clr-primary-700);
}

.hero__subtitle {
  font-size: var(--fs-lg);
  color: var(--clr-text);
}

.hero__actions {
  width: 100%;
  display: grid;
  gap: var(--space-sm);
}

.cv-unavailable {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: 44px;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-full);
  border: 1px dashed var(--clr-border);
  color: var(--clr-text-muted);
  font-size: var(--fs-sm);
  font-weight: 500;
}

@media (min-width: 768px) {
  .hero__inner {
    grid-template-columns: 1.15fr 0.85fr;
  }

  .hero__content {
    text-align: left;
    justify-items: start;
  }

  .hero__identity {
    grid-template-columns: auto 1fr;
  }

  .hero__identity-text {
    justify-items: start;
  }

  .hero__actions {
    width: auto;
    grid-template-columns: repeat(2, minmax(180px, 1fr));
  }
}
</style>
