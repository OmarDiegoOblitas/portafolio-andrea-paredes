<script setup lang="ts">
const { experiences } = usePortfolioData()
</script>

<template>
  <section id="experiencia" class="section">
    <div class="container container--lg">
      <AppSectionTitle eyebrow="Trayectoria" title="Experiencia profesional y academica" />

      <div class="stack" style="--stack-gap: var(--space-md)">
        <AppCard v-for="experience in experiences" :key="experience.id">
          <p class="mono">{{ experience.startDate }} - {{ experience.endDate ?? 'Actualidad' }}</p>
          <h3>{{ experience.role }}</h3>
          <p>{{ experience.organization }} · {{ experience.location }}</p>
          <p>{{ experience.description }}</p>
          <ul role="list" class="stack" style="--stack-gap: var(--space-xs)">
            <li v-for="highlight in experience.highlights" :key="highlight">• {{ highlight }}</li>
          </ul>
        </AppCard>
      </div>
    </div>
  </section>
</template>
