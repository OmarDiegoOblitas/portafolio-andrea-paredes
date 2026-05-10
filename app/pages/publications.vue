<script setup lang="ts">
const { publications } = usePortfolioData()

useSeoMeta({
  title: 'Publicaciones | Portfolio Ingenieria Quimica',
  description: 'Listado de articulos, tesis y posters cientificos.',
})
</script>

<template>
  <section class="section">
    <div class="container container--lg">
      <AppSectionTitle eyebrow="Ciencia" title="Publicaciones" />

      <div class="stack" style="--stack-gap: var(--space-md)">
        <AppCard v-for="publication in publications" :key="publication.id">
          <h2>{{ publication.title }}</h2>
          <p>{{ publication.authors.join(', ') }}</p>
          <p>{{ publication.journal }} · {{ publication.year }}</p>
          <p v-if="publication.doi" class="mono">DOI: {{ publication.doi }}</p>
        </AppCard>
      </div>
    </div>
  </section>
</template>
