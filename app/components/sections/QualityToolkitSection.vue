<script setup lang="ts">
import { ChevronDown, Download, ExternalLink } from 'lucide-vue-next'

interface IsoCard {
  id: string
  norma: string
  checklistUrl: string
}

interface SolvedCase {
  id: string
  problema: string
  analisis: string
  solucion: string
  resultado: string
  ishikawaImage: string
}

interface VisualPair {
  id: string
  categoria: string
  leftLabel: string
  rightLabel: string
  leftImage: string
  rightImage: string
}

const tabs = [
  { id: 'iso', label: 'Control ISO' },
  { id: 'resolucion', label: '8D / Ishikawa' },
  { id: 'galeria', label: 'Calidad Visual' },
  { id: 'spc', label: 'Monitor SPC' },
] as const

type TabId = typeof tabs[number]['id']

const activeTab = ref<TabId>('iso')

const isoCards: IsoCard[] = [
  {
    id: 'iso-9001',
    norma: 'ISO 9001',
    checklistUrl: '/documents/checklist-auditoria-granos.txt',
  },
  {
    id: 'iso-22000',
    norma: 'ISO 22000',
    checklistUrl: '/documents/checklist-auditoria-granos.txt',
  },
  {
    id: 'normas-granos',
    norma: 'Normas de Granos',
    checklistUrl: '/documents/checklist-auditoria-granos.txt',
  },
]

const solvedCases: SolvedCase[] = [
  {
    id: 'silo-4-humedad',
    problema: 'Alta variabilidad de humedad en el silo 4',
    analisis: 'Diagrama de Ishikawa con causas en medicion, metodo de aireacion, equipo y materia prima.',
    solucion: 'Re-calibracion de higrometros y nuevo protocolo de aireacion por turnos.',
    resultado: 'Ahorro estimado de $8.700 en grano danado durante 1 campana.',
    ishikawaImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'mezcla-impurezas-maiz',
    problema: 'Incremento de impurezas en maiz recepcionado en turno noche',
    analisis: 'Analisis 8D identificando desvio por mallas sin mantenimiento y sesgo de muestreo.',
    solucion: 'Plan preventivo semanal de zarandas + doble punto de muestreo en recepcion.',
    resultado: 'Reduccion del 22% en reclamos por calidad en 6 semanas.',
    ishikawaImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'quebrado-trigo',
    problema: 'Aumento de grano quebrado en descarga de trigo',
    analisis: 'Ishikawa sobre impacto de velocidad de sinfin, altura de caida y humedad de recepcion.',
    solucion: 'Ajuste de velocidad en sinfin y rediseno del punto de transferencia.',
    resultado: 'Merma por quebrado bajo control con mejora del 14% en rendimiento comercial.',
    ishikawaImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80',
  },
]

const openCaseId = ref<string>(solvedCases[0]?.id ?? '')

const visualGallery: VisualPair[] = [
  {
    id: 'trigo-calor',
    categoria: 'Trigo',
    leftLabel: 'Grano Sano',
    rightLabel: 'Danado por Calor',
    leftImage: '/trigo_grano_sano.jpg',
    rightImage: '/trigo_grano_dañado.avif',
  },
  {
    id: 'arroz-textura',
    categoria: 'Arroz',
    leftLabel: 'Grano Yesoso',
    rightLabel: 'Grano Cristalino',
    leftImage: '/arroz_yesoso.jpg',
    rightImage: '/arroz_cristalino.jpg',
  },
  {
    id: 'maiz-micelio',
    categoria: 'Maiz',
    leftLabel: 'Sin Presencia de Hongo',
    rightLabel: 'Presencia de Micelio/Hongos',
    leftImage: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1200&q=80',
    rightImage: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1200&q=80',
  },
]

const spcSeries = [
  { day: '01', value: 76.4 },
  { day: '05', value: 75.9 },
  { day: '09', value: 75.6 },
  { day: '13', value: 75.2 },
  { day: '17', value: 74.8 },
  { day: '21', value: 74.6 },
  { day: '25', value: 74.4 },
  { day: '29', value: 74.2 },
]

const chartMin = 74
const chartMax = 77

const chartPoints = computed(() => {
  return spcSeries
    .map((point, index) => {
      const x = (index / (spcSeries.length - 1)) * 100
      const y = 100 - ((point.value - chartMin) / (chartMax - chartMin)) * 100
      return `${x},${y}`
    })
    .join(' ')
})

const currentTab = computed(() => tabs.find((tab) => tab.id === activeTab.value))

function setTab(tabId: TabId) {
  activeTab.value = tabId
}

function toggleCase(caseId: string) {
  openCaseId.value = openCaseId.value === caseId ? '' : caseId
}

function isCaseOpen(caseId: string) {
  return openCaseId.value === caseId
}
</script>

<template>
  <section id="calidad" class="section quality-toolkit">
    <div class="container">
      <AppSectionTitle
        eyebrow="Aseguramiento de Calidad"
        title="Centro operativo de control de granos"
        subtitle="Tablero integrado para normativas, resolucion tecnica, inspeccion visual y control estadistico de cosecha."
      />

      <div class="tabs" role="tablist" aria-label="Herramientas de calidad">
        <button
          v-for="tab in tabs"
          :id="`tab-${tab.id}`"
          :key="tab.id"
          class="tabs__trigger focus-ring"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          :aria-controls="`panel-${tab.id}`"
          :class="{ 'tabs__trigger--active': activeTab === tab.id }"
          @click="setTab(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div :id="`panel-${activeTab}`" class="tabs__panel surface-card" role="tabpanel" :aria-labelledby="`tab-${activeTab}`">
        <header class="tabs__panel-header">
          <p class="mono">Panel activo</p>
          <h3>{{ currentTab?.label }}</h3>
        </header>

        <div v-if="activeTab === 'iso'" class="iso-grid">
          <AppCard v-for="card in isoCards" :key="card.id" class="iso-card">
            <h4>{{ card.norma }}</h4>
            <p>Dominio de la norma al 100%</p>
            <p>Experiencia en Auditorias Internas</p>
            <a class="iso-card__link" :href="card.checklistUrl" target="_blank" rel="noopener noreferrer">
              Checklist de Auditoria de Granos
              <ExternalLink :size="16" />
            </a>
          </AppCard>

          <div class="iso-download surface-card">
            <h4>Material de soporte operativo</h4>
            <p>Descarga inmediata para el equipo de recepcion y laboratorio.</p>
            <AppButton href="/documents/guia-rapida-criterios-rechazo-trigo-arroz.txt" external>
              Guia rapida de criterios de rechazo en recepcion de Trigo/Arroz
              <Download :size="16" />
            </AppButton>
          </div>
        </div>

        <div v-else-if="activeTab === 'resolucion'" class="accordion">
          <article v-for="item in solvedCases" :key="item.id" class="accordion__item surface-card">
            <button
              class="accordion__trigger focus-ring"
              type="button"
              :aria-expanded="isCaseOpen(item.id)"
              :aria-controls="`case-${item.id}`"
              @click="toggleCase(item.id)"
            >
              <span>{{ item.problema }}</span>
              <ChevronDown :size="18" :class="{ 'accordion__icon--open': isCaseOpen(item.id) }" />
            </button>

            <div v-show="isCaseOpen(item.id)" :id="`case-${item.id}`" class="accordion__content">
              <div class="accordion__body">
                <div class="accordion__text stack">
                  <p><strong>Analisis:</strong> {{ item.analisis }}</p>
                  <p><strong>Solucion:</strong> {{ item.solucion }}</p>
                  <p><strong>Resultado:</strong> {{ item.resultado }}</p>
                </div>
                <figure class="accordion__figure">
                  <img :src="item.ishikawaImage" :alt="`Diagrama de Ishikawa para ${item.problema}`" loading="lazy">
                  <figcaption>Diagrama de Ishikawa utilizado en el analisis.</figcaption>
                </figure>
              </div>
            </div>
          </article>
        </div>

        <div v-else-if="activeTab === 'galeria'" class="visual-library">
          <article v-for="item in visualGallery" :key="item.id" class="visual-library__row surface-card">
            <header class="visual-library__header">
              <h4>{{ item.categoria }}</h4>
              <p>Comparativa de defectos criticos para inspeccion en laboratorio.</p>
            </header>

            <div class="visual-library__grid">
              <figure class="grain-shot">
                <img :src="item.leftImage" :alt="`${item.leftLabel} - ${item.categoria}`" loading="lazy">
                <figcaption>{{ item.leftLabel }}</figcaption>
              </figure>
              <figure class="grain-shot">
                <img :src="item.rightImage" :alt="`${item.rightLabel} - ${item.categoria}`" loading="lazy">
                <figcaption>{{ item.rightLabel }}</figcaption>
              </figure>
            </div>
          </article>
        </div>

        <div v-else class="spc-grid">
          <AppCard class="spc-card">
            <h4>Estabilidad del Peso Hectolitrico - Mes de Cosecha</h4>
            <p>Seguimiento diario de tendencia para reaccionar antes de salir de control.</p>

            <div class="spc-chart" aria-label="Grafico de linea de estabilidad de peso hectolitrico">
              <svg viewBox="0 0 100 100" role="img" aria-hidden="true" preserveAspectRatio="none">
                <line x1="0" y1="20" x2="100" y2="20" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <line x1="0" y1="80" x2="100" y2="80" />
                <polyline :points="chartPoints" />
              </svg>
            </div>

            <div class="spc-metrics">
              <p v-for="point in spcSeries" :key="point.day">
                Dia {{ point.day }}: <strong>{{ point.value.toFixed(1) }} kg/hl</strong>
              </p>
            </div>
          </AppCard>

          <div class="spc-notes surface-card">
            <h4>Lectura operacional</h4>
            <ul>
              <li>Curva descendente controlada dentro de limites esperados por secado.</li>
              <li>Sin puntos fuera de tendencia ni saltos por descalibracion de equipos.</li>
              <li>Permite decidir ajustes de aireacion y mezcla por lote antes del despacho.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quality-toolkit {
  position: relative;
}

.tabs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-xs);
  margin-bottom: var(--space-md);
}

.tabs__trigger {
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-full);
  padding: var(--space-xs) var(--space-sm);
  background: var(--clr-surface-alt);
  color: var(--clr-text-muted);
  font-weight: 700;
  font-size: var(--fs-sm);
  transition: all var(--duration-fast) var(--ease-out-expo);
}

.tabs__trigger--active {
  color: var(--clr-text);
  border-color: transparent;
  background: linear-gradient(120deg, hsl(0 0% 100% / 0.85), hsl(0 0% 100% / 0.65)),
    linear-gradient(120deg, var(--clr-primary-500), var(--clr-accent-400));
  box-shadow: var(--shadow-md);
}

.tabs__panel {
  padding: var(--space-md);
  border-radius: var(--radius-lg);
  background:
    radial-gradient(circle at top right, hsl(35 80% 45% / 0.14), transparent 42%),
    radial-gradient(circle at bottom left, hsl(8 72% 62% / 0.16), transparent 40%),
    var(--clr-surface);
}

.tabs__panel-header {
  margin-bottom: var(--space-md);
}

.tabs__panel-header p {
  color: var(--clr-primary-700);
  font-size: var(--fs-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.iso-grid {
  display: grid;
  gap: var(--space-md);
}

.iso-card__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2xs);
  color: var(--clr-primary-700);
  font-weight: 700;
}

.iso-download {
  padding: var(--space-md);
  display: grid;
  gap: var(--space-sm);
  border-radius: var(--radius-md);
}

.accordion {
  display: grid;
  gap: var(--space-sm);
}

.accordion__item {
  padding: 0;
  overflow: clip;
}

.accordion__trigger {
  width: 100%;
  border: 0;
  background: transparent;
  padding: var(--space-md);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
  text-align: left;
  font-weight: 700;
}

.accordion__content {
  padding: 0 var(--space-md) var(--space-md);
}

.accordion__body {
  display: grid;
  gap: var(--space-md);
}

.accordion__figure {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--clr-border);
}

.accordion__figure img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}

.accordion__figure figcaption {
  padding: var(--space-xs) var(--space-sm);
  color: var(--clr-text-muted);
  font-size: var(--fs-sm);
}

.accordion__icon--open {
  transform: rotate(180deg);
}

.visual-library {
  display: grid;
  gap: var(--space-md);
}

.visual-library__row {
  gap: var(--space-md);
}

.visual-library__header p {
  color: var(--clr-text-muted);
}

.visual-library__grid {
  display: grid;
  gap: var(--space-sm);
}

.grain-shot {
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--clr-border);
  background: var(--clr-surface-alt);
}

.grain-shot img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  transition: transform var(--duration-base) var(--ease-out-expo);
}

.grain-shot:hover img,
.grain-shot:focus-within img {
  transform: scale(1.08);
}

.grain-shot figcaption {
  padding: var(--space-xs) var(--space-sm);
  font-weight: 700;
}

.spc-grid {
  display: grid;
  gap: var(--space-md);
}

.spc-card {
  gap: var(--space-sm);
}

.spc-chart {
  width: 100%;
  height: 260px;
  border-radius: var(--radius-md);
  border: 1px solid var(--clr-border);
  background: linear-gradient(180deg, hsl(35 82% 52% / 0.08), transparent);
  padding: var(--space-xs);
}

.spc-chart svg {
  width: 100%;
  height: 100%;
}

.spc-chart line {
  stroke: hsl(15 24% 45% / 0.2);
  stroke-width: 0.5;
}

.spc-chart polyline {
  fill: none;
  stroke: var(--clr-primary-700);
  stroke-width: 1.8;
}

.spc-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2xs) var(--space-sm);
  font-size: var(--fs-sm);
}

.spc-notes {
  padding: var(--space-md);
  border-radius: var(--radius-md);
}

.spc-notes ul {
  margin: 0;
  padding-left: 1.1rem;
  display: grid;
  gap: var(--space-xs);
}

@media (min-width: 768px) {
  .tabs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .iso-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .iso-download {
    grid-column: span 2;
  }

  .accordion__body {
    grid-template-columns: 1fr 0.9fr;
    align-items: start;
  }

  .visual-library__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .spc-grid {
    grid-template-columns: 1.2fr 0.8fr;
  }
}
</style>
