<script setup lang="ts">
import { FlaskConical, MapPin, Mail } from 'lucide-vue-next'

const { profile } = usePortfolioData()
</script>

<template>
  <section id="sobre-mi" class="section section--alt">
    <div class="container">
      <AppSectionTitle
        eyebrow="Perfil"
        title="Ciencia aplicada con enfoque de impacto"
        subtitle="Conecto laboratorio, modelado y producto para resolver retos reales en salud, alimentos y biotecnologia."
      />

      <div class="auto-grid" style="--grid-min: 260px">
        <AppCard>
          <FlaskConical :size="20" />
          <h3>Especialidad</h3>
          <p>Simulacion de procesos, control de calidad y optimizacion de operaciones quimicas industriales.</p>
        </AppCard>

        <AppCard>
          <MapPin :size="20" />
          <h3>Ubicacion</h3>
          <p>{{ profile.location }}</p>
        </AppCard>

        <AppCard>
          <Mail :size="20" />
          <h3>Contacto</h3>
          <p>{{ profile.email }}</p>
        </AppCard>
      </div>
    </div>
  </section>
</template>
