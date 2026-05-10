<script setup lang="ts">
import type { Skill } from '../../types/portfolio'

const { skills } = usePortfolioData()

const categories: Record<Skill['category'], string> = {
  laboratorio: 'Laboratorio',
  investigacion: 'Investigacion',
  software: 'Software',
  idiomas: 'Idiomas',
}

const groupedSkills = computed(() => {
  return Object.entries(categories).map(([key, label]) => ({
    key,
    label,
    items: skills.value.filter((skill: Skill) => skill.category === key),
  }))
})
</script>

<template>
  <section id="habilidades" class="section">
    <div class="container">
      <AppSectionTitle eyebrow="Competencias" title="Stack cientifico y tecnico" subtitle="Habilidades organizadas por dominio con enfoque en ejecucion real." />

      <div class="skills-grid">
        <AppCard v-for="group in groupedSkills" :key="group.key" class="skills-card">
          <h3>{{ group.label }}</h3>
          <div class="cluster">
            <AppBadge v-for="skill in group.items" :key="skill.id" tone="primary">
              {{ skill.name }} · L{{ skill.level }}
            </AppBadge>
          </div>
        </AppCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-md);
}

.skills-card {
  container-type: inline-size;
}

@container (min-width: 360px) {
  .cluster {
    --cluster-gap: var(--space-xs);
  }
}

@media (min-width: 768px) {
  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .skills-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
