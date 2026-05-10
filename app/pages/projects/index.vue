<script setup lang="ts">
const { projects } = usePortfolioData()

useSeoMeta({
  title: 'Proyectos | Portfolio Ingenieria Quimica',
  description: 'Catalogo de proyectos de ingenieria quimica en investigacion, simulacion, industria y academia.'
})
</script>

<template>
  <section class="section">
    <div class="container">
      <AppSectionTitle eyebrow="Archivo" title="Todos los proyectos" />

      <div class="auto-grid">
        <AppCard v-for="project in projects" :key="project.id">
          <AppBadge :tone="project.featured ? 'accent' : 'neutral'">{{ project.status }}</AppBadge>
          <h3>{{ project.title }}</h3>
          <p>{{ project.description }}</p>
          <div class="cluster">
            <AppBadge v-for="tag in project.tags" :key="tag">{{ tag }}</AppBadge>
          </div>
          <AppButton :to="`/projects/${project.slug}`" variant="secondary">Detalle</AppButton>
        </AppCard>
      </div>
    </div>
  </section>
</template>
