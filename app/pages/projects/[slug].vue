<script setup lang="ts">
const route = useRoute()
const { projectBySlug } = usePortfolioData()

const project = computed(() => projectBySlug(String(route.params.slug)))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Proyecto no encontrado' })
}

useSeoMeta({
  title: `${project.value.title} | Proyecto`,
  description: project.value.description,
})
</script>

<template>
  <section class="section">
    <div class="container container--lg">
      <AppButton to="/projects" variant="ghost">← Volver a proyectos</AppButton>

      <AppCard>
        <AppBadge :tone="project?.featured ? 'accent' : 'neutral'">{{ project?.status }}</AppBadge>
        <h1>{{ project?.title }}</h1>
        <p>{{ project?.longDescription ?? project?.description }}</p>

        <div class="cluster">
          <AppBadge v-for="tag in project?.tags" :key="tag">{{ tag }}</AppBadge>
        </div>

        <div class="cluster">
          <AppButton v-if="project?.links.github" :href="project.links.github" variant="secondary" external>GitHub</AppButton>
          <AppButton v-if="project?.links.paper" :href="project.links.paper" variant="secondary" external>Paper</AppButton>
          <AppButton v-if="project?.links.demo" :href="project.links.demo" variant="secondary" external>Demo</AppButton>
        </div>
      </AppCard>
    </div>
  </section>
</template>
