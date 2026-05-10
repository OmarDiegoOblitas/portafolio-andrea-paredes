<script setup lang="ts">
const { publications } = usePortfolioData()
</script>

<template>
  <section id="publicaciones" class="section section--alt">
    <div class="container container--lg">
      <AppSectionTitle eyebrow="Produccion" title="Publicaciones y contribuciones" />

      <div class="stack" style="--stack-gap: var(--space-md)">
        <AppCard v-for="publication in publications" :key="publication.id">
          <AppBadge tone="accent">{{ publication.type }}</AppBadge>
          <h3>{{ publication.title }}</h3>
          <p>{{ publication.authors.join(', ') }}</p>
          <p>{{ publication.journal }} · {{ publication.year }}</p>
          <p v-if="publication.doi" class="mono">DOI: {{ publication.doi }}</p>
          <div class="cluster">
            <AppBadge v-for="tag in publication.tags" :key="tag">{{ tag }}</AppBadge>
          </div>
        </AppCard>
      </div>
    </div>
  </section>
</template>
