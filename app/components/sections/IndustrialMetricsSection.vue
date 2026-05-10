<script setup lang="ts">
const merma = reactive({
  pesoInicial: 30000,
  humedadEntrada: 16,
  humedadDestino: 13,
})

const trigo = reactive({
  pesoHectolitrico: 78.2,
  materiasExtranas: 0.8,
  granosDanados: 1.6,
})

const arroz = reactive({
  granoEntero: 58,
  granoQuebrado: 42,
})

const pesoFinalEstimado = computed(() => {
  const denominator = 100 - merma.humedadDestino
  if (merma.pesoInicial <= 0 || denominator <= 0) {
    return 0
  }

  return merma.pesoInicial * ((100 - merma.humedadEntrada) / denominator)
})

const mermaKg = computed(() => {
  const value = merma.pesoInicial - pesoFinalEstimado.value
  return Number.isFinite(value) ? Math.max(0, value) : 0
})

const mermaPct = computed(() => {
  if (merma.pesoInicial <= 0) {
    return 0
  }

  return (mermaKg.value / merma.pesoInicial) * 100
})

const gradoTrigo = computed(() => {
  const g1 = trigo.pesoHectolitrico > 79
    && trigo.materiasExtranas < 0.5
    && trigo.granosDanados < 1

  if (g1) {
    return {
      id: 'G1',
      label: 'Grado 1',
      tone: 'good',
      description: 'Lote premium dentro de especificaciones estrictas.',
    }
  }

  const g2 = trigo.pesoHectolitrico >= 76
    && trigo.pesoHectolitrico <= 79
    && trigo.materiasExtranas >= 0.5
    && trigo.materiasExtranas <= 1
    && trigo.granosDanados >= 1
    && trigo.granosDanados <= 3

  if (g2) {
    return {
      id: 'G2',
      label: 'Grado 2',
      tone: 'warn',
      description: 'Apto comercial con margen de mejora en limpieza o dano.',
    }
  }

  return {
    id: 'G3',
    label: 'Grado 3',
    tone: 'risk',
    description: 'Requiere acondicionamiento o decision comercial especial.',
  }
})

const arrozTotal = computed(() => arroz.granoEntero + arroz.granoQuebrado)

const arrozEnteroNormalizado = computed(() => {
  if (arrozTotal.value <= 0) {
    return 0
  }

  return (arroz.granoEntero / arrozTotal.value) * 100
})

const rendimientoArroz = computed(() => {
  const whole = arrozEnteroNormalizado.value
  if (whole >= 62) {
    return { label: 'Excelente', tone: 'good' }
  }

  if (whole >= 48) {
    return { label: 'Promedio', tone: 'warn' }
  }

  return { label: 'Bajo', tone: 'risk' }
})

const arrozBarStyle = computed(() => ({
  width: `${Math.min(100, Math.max(0, arrozEnteroNormalizado.value))}%`
}))

const arrozTotalAlerta = computed(() => Math.abs(arrozTotal.value - 100) > 0.01)

function resetMerma() {
  merma.pesoInicial = 30000
  merma.humedadEntrada = 16
  merma.humedadDestino = 13
}

function resetTrigo() {
  trigo.pesoHectolitrico = 78.2
  trigo.materiasExtranas = 0.8
  trigo.granosDanados = 1.6
}

function resetArroz() {
  arroz.granoEntero = 58
  arroz.granoQuebrado = 42
}
</script>

<template>
  <section id="metricas-industriales" class="section industrial-metrics">
    <div class="container">
      <AppSectionTitle
        eyebrow="Dashboard Industrial"
        title="Modelos de decision para calidad y rendimiento"
        subtitle="Calculos de planta en tiempo real para secado, clasificacion de trigo y evaluacion de molino arrocero."
      />

      <div class="industrial-metrics__grid">
        <AppCard class="module-card">
          <header class="module-card__header">
            <div>
              <h3>Merma Volumetrica (Secado)</h3>
              <p>Conservacion de materia seca para estimar merma de agua evaporada.</p>
            </div>
            <button type="button" class="module-card__reset touch-target focus-ring" @click="resetMerma">
              Reset
            </button>
          </header>

          <div class="field-grid">
            <label class="field">
              <span>Peso Inicial (kg)</span>
              <input v-model.number="merma.pesoInicial" type="number" min="0" step="100" inputmode="decimal">
            </label>
            <label class="field">
              <span>Humedad de Entrada (%)</span>
              <input v-model.number="merma.humedadEntrada" type="range" min="8" max="25" step="0.1">
              <output>{{ merma.humedadEntrada.toFixed(1) }}%</output>
            </label>
            <label class="field">
              <span>Humedad de Recibo/Destino (%)</span>
              <input v-model.number="merma.humedadDestino" type="range" min="8" max="18" step="0.1">
              <output>{{ merma.humedadDestino.toFixed(1) }}%</output>
            </label>
          </div>

          <div class="result-row">
            <div class="result-pill result-pill--good">
              <p>Peso Final Estimado</p>
              <strong>{{ pesoFinalEstimado.toLocaleString('es-PE', { maximumFractionDigits: 2 }) }} kg</strong>
            </div>
            <div class="result-pill result-pill--warn">
              <p>Agua evaporada (merma)</p>
              <strong>{{ mermaKg.toLocaleString('es-PE', { maximumFractionDigits: 2 }) }} kg ({{ mermaPct.toFixed(2) }}%)</strong>
            </div>
          </div>
        </AppCard>

        <AppCard class="module-card">
          <header class="module-card__header">
            <div>
              <h3>Clasificacion de Trigo</h3>
              <p>Reglas estandar para determinar el grado comercial del lote.</p>
            </div>
            <button type="button" class="module-card__reset touch-target focus-ring" @click="resetTrigo">
              Reset
            </button>
          </header>

          <div class="field-grid">
            <label class="field">
              <span>Peso Hectolitrico (kg/hl)</span>
              <input v-model.number="trigo.pesoHectolitrico" type="range" min="70" max="84" step="0.1">
              <output>{{ trigo.pesoHectolitrico.toFixed(1) }} kg/hl</output>
            </label>
            <label class="field">
              <span>Materias Extranas (%)</span>
              <input v-model.number="trigo.materiasExtranas" type="range" min="0" max="3" step="0.1">
              <output>{{ trigo.materiasExtranas.toFixed(1) }}%</output>
            </label>
            <label class="field">
              <span>Granos Danados (%)</span>
              <input v-model.number="trigo.granosDanados" type="range" min="0" max="6" step="0.1">
              <output>{{ trigo.granosDanados.toFixed(1) }}%</output>
            </label>
          </div>

          <div class="grade-banner" :class="`grade-banner--${gradoTrigo.tone}`">
            <p>Grado del Lote</p>
            <strong>{{ gradoTrigo.label }} ({{ gradoTrigo.id }})</strong>
            <span>{{ gradoTrigo.description }}</span>
          </div>

          <p class="rule-hint">G1: PH &gt; 79, ME &lt; 0.5%, Danados &lt; 1%. G2: PH 76-79, ME 0.5-1%, Danados 1-3%. Inferior: G3.</p>
        </AppCard>

        <AppCard class="module-card">
          <header class="module-card__header">
            <div>
              <h3>Rendimiento de Arroz (Grano Entero)</h3>
              <p>Indicador visual del comportamiento del molino basado en fraccion entero.</p>
            </div>
            <button type="button" class="module-card__reset touch-target focus-ring" @click="resetArroz">
              Reset
            </button>
          </header>

          <div class="field-grid">
            <label class="field">
              <span>% de Grano Entero</span>
              <input v-model.number="arroz.granoEntero" type="range" min="0" max="100" step="0.5">
              <output>{{ arroz.granoEntero.toFixed(1) }}%</output>
            </label>
            <label class="field">
              <span>% de Grano Quebrado</span>
              <input v-model.number="arroz.granoQuebrado" type="range" min="0" max="100" step="0.5">
              <output>{{ arroz.granoQuebrado.toFixed(1) }}%</output>
            </label>
          </div>

          <p v-if="arrozTotalAlerta" class="sum-alert">
            La suma actual es {{ arrozTotal.toFixed(1) }}%. El indicador se normaliza automaticamente a 100%.
          </p>

          <div class="progress-block">
            <div class="progress-meta">
              <p>Rendimiento Normalizado de Grano Entero</p>
              <strong :class="`tone-${rendimientoArroz.tone}`">{{ rendimientoArroz.label }}</strong>
            </div>
            <div class="progress-track" role="progressbar" :aria-valuenow="Number(arrozEnteroNormalizado.toFixed(1))" aria-valuemin="0" aria-valuemax="100">
              <span class="progress-fill" :class="`progress-fill--${rendimientoArroz.tone}`" :style="arrozBarStyle" />
            </div>
            <p class="progress-value">{{ arrozEnteroNormalizado.toFixed(1) }}% entero | {{ (100 - arrozEnteroNormalizado).toFixed(1) }}% quebrado</p>
          </div>
        </AppCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.industrial-metrics {
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--clr-surface-alt) 50%, transparent), transparent 28%),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 44px,
      color-mix(in srgb, var(--clr-border) 22%, transparent) 44px,
      color-mix(in srgb, var(--clr-border) 22%, transparent) 45px
    );
}

.industrial-metrics__grid {
  display: grid;
  gap: var(--space-md);
}

.module-card {
  gap: var(--space-md);
  font-family: var(--font-body);
}

.module-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-sm);
}

.module-card__reset {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-full);
  background: var(--clr-surface-alt);
  color: var(--clr-text);
  font-weight: 700;
  padding: 0.4rem 0.9rem;
  transition: transform var(--duration-fast) var(--ease-spring),
    background-color var(--duration-fast) var(--ease-in-out),
    box-shadow var(--duration-base) var(--ease-in-out);
}

.module-card__reset:hover,
.module-card__reset:focus-visible {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  background: color-mix(in srgb, var(--clr-primary-100) 55%, white);
}

.field-grid {
  display: grid;
  gap: var(--space-sm);
}

.field {
  display: grid;
  gap: var(--space-2xs);
}

.field span {
  font-weight: 700;
  color: var(--clr-text);
}

.field input[type='number'] {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: 0.65rem 0.8rem;
  font: inherit;
}

.field input[type='range'] {
  accent-color: var(--clr-primary-700);
}

.field output {
  font-size: var(--fs-sm);
  color: var(--clr-text-muted);
}

.result-row {
  display: grid;
  gap: var(--space-sm);
}

.result-pill {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  padding: var(--space-sm);
}

.result-pill--good {
  background: hsl(138 56% 94% / 0.8);
}

.result-pill--warn {
  background: hsl(44 94% 90% / 0.85);
}

.result-pill strong {
  color: var(--clr-text);
}

.grade-banner {
  border-radius: var(--radius-md);
  padding: var(--space-sm);
  border: 1px solid transparent;
  display: grid;
  gap: var(--space-2xs);
}

.grade-banner strong {
  color: var(--clr-text);
}

.grade-banner--good {
  background: hsl(138 56% 94% / 0.85);
  border-color: hsl(134 45% 62%);
}

.grade-banner--warn {
  background: hsl(44 94% 90% / 0.9);
  border-color: hsl(38 90% 62%);
}

.grade-banner--risk {
  background: hsl(0 86% 93% / 0.9);
  border-color: hsl(0 80% 68%);
}

.rule-hint {
  font-size: var(--fs-sm);
}

.sum-alert {
  border: 1px dashed var(--clr-border);
  border-radius: var(--radius-md);
  padding: var(--space-xs) var(--space-sm);
  background: color-mix(in srgb, var(--clr-surface-alt) 70%, transparent);
}

.progress-block {
  display: grid;
  gap: var(--space-xs);
}

.progress-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-sm);
}

.progress-track {
  width: 100%;
  height: 16px;
  border-radius: var(--radius-full);
  background: color-mix(in srgb, var(--clr-border) 70%, white);
  overflow: hidden;
}

.progress-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width var(--duration-base) var(--ease-out-expo);
}

.progress-fill--good {
  background: linear-gradient(90deg, hsl(142 61% 40%), hsl(142 70% 50%));
}

.progress-fill--warn {
  background: linear-gradient(90deg, hsl(38 90% 48%), hsl(46 94% 58%));
}

.progress-fill--risk {
  background: linear-gradient(90deg, hsl(0 73% 52%), hsl(0 79% 62%));
}

.progress-value {
  font-size: var(--fs-sm);
}

.tone-good {
  color: hsl(141 70% 32%);
}

.tone-warn {
  color: hsl(37 86% 38%);
}

.tone-risk {
  color: hsl(0 72% 42%);
}

@media (min-width: 768px) {
  .industrial-metrics__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .module-card:last-child {
    grid-column: span 2;
  }

  .result-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .industrial-metrics__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .module-card:last-child {
    grid-column: auto;
  }
}
</style>
