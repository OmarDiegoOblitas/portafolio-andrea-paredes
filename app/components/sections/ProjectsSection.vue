<script setup lang="ts">
const { projects } = usePortfolioData()

const sortedProjects = computed(() => {
  return [...projects.value].sort((a, b) => Number(b.featured) - Number(a.featured))
})
</script>

<template>
  <section id="proyectos" class="section section--alt">
    <div class="container">
      <AppSectionTitle
        eyebrow="Portafolio"
        title="Proyectos seleccionados"
        subtitle="Implementaciones en investigacion, industria y desarrollo academico."
      />

      <div class="projects-grid">
        <AppCard v-for="project in sortedProjects" :key="project.id" :class="{ 'project--featured': project.featured }">
          <img
            v-if="project.coverImage"
            :src="project.coverImage"
            :alt="project.title"
            loading="lazy"
            width="800"
            height="480"
            class="project__img"
          >
          <AppBadge :tone="project.featured ? 'accent' : 'neutral'">{{ project.status }}</AppBadge>
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <div class="cluster">
            <AppBadge v-for="tag in project.tags" :key="tag">{{ tag }}</AppBadge>
          </div>
          <AppButton :to="`/projects/${project.slug}`" variant="secondary">Ver detalle</AppButton>
        </AppCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-md);
}

.project__img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius-md);
  border: 1px solid var(--clr-border);
}

@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .projects-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .project--featured {
    grid-column: span 2;
  }
}
</style>
