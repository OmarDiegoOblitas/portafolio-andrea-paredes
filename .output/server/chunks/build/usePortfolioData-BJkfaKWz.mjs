import { computed } from 'vue';

const portfolioData = {
  profile: {
    name: "Andrea Rosario",
    title: "Ingeniera Bioquimica",
    subtitle: "Diseno de bioprocesos, metabolomica y analitica computacional aplicada",
    bio: "Integro experimentacion de laboratorio con analisis de datos para transformar rutas metabolicas en soluciones escalables para salud, alimentos y biotecnologia industrial.",
    avatar: "/avatar-bioquimica.webp",
    email: "andrea.rosario@bioquimica.dev",
    location: "La Paz, Bolivia",
    cvUrl: "/cv-bioquimico.pdf",
    socialLinks: [
      { platform: "linkedin", url: "https://linkedin.com/in/andrea-rosario", label: "LinkedIn" },
      { platform: "github", url: "https://github.com/andrea-rosario", label: "GitHub" },
      { platform: "researchgate", url: "https://www.researchgate.net/profile/Andrea-Rosario", label: "ResearchGate" },
      { platform: "orcid", url: "https://orcid.org/0000-0002-1234-5678", label: "ORCID" }
    ]
  },
  skills: [
    { id: "s1", name: "HPLC y GC-MS", level: 5, category: "laboratorio" },
    { id: "s2", name: "Cultivo celular y fermentacion", level: 5, category: "laboratorio" },
    { id: "s3", name: "Validacion de metodos", level: 4, category: "laboratorio" },
    { id: "s4", name: "R / Python para omicas", level: 4, category: "bioinformatica" },
    { id: "s5", name: "Analisis estadistico multivariante", level: 4, category: "bioinformatica" },
    { id: "s6", name: "Diseno experimental DoE", level: 5, category: "investigacion" },
    { id: "s7", name: "Redaccion cientifica", level: 5, category: "investigacion" },
    { id: "s8", name: "Nuxt + TypeScript", level: 3, category: "software" },
    { id: "s9", name: "Docker para pipelines", level: 3, category: "software" },
    { id: "s10", name: "Ingles C1", level: 5, category: "idiomas" },
    { id: "s11", name: "Portugues B2", level: 3, category: "idiomas" }
  ],
  projects: [
    {
      id: "p1",
      slug: "biosensor-lactato-portatil",
      title: "Biosensor portatil de lactato para monitoreo clinico",
      description: "Prototipo electroquimico para deteccion rapida de lactato con validacion frente a metodo de referencia.",
      longDescription: "Diseno integral desde inmovilizacion enzimatica hasta calibracion multisitio en pacientes post-esfuerzo. Incluye analitica, trazabilidad de datos y tablero de monitoreo.",
      tags: ["Biosensores", "Electroquimica", "Analitica"],
      category: "investigacion",
      status: "publicado",
      links: { paper: "https://doi.org/10.1000/lactato.2025", github: "https://github.com/andrea-rosario`/lactato-sensor" },
      date: "2025-10-01",
      featured: true
    },
    {
      id: "p2",
      slug: "optimiza-fermentacion-proteica",
      title: "Optimizacion de fermentacion para proteina recombinante",
      description: "Incremento del rendimiento en 38% usando estrategias feed-batch y control de pH adaptativo.",
      tags: ["Bioprocesos", "Fermentacion", "Industria"],
      category: "industria",
      status: "completado",
      links: { demo: "https://bioproceso-demo.dev" },
      date: "2024-07-15",
      featured: true
    },
    {
      id: "p3",
      slug: "atlas-metabolico-cacao",
      title: "Atlas metabolico para trazabilidad de cacao fino",
      description: "Pipeline metabolomico para clasificacion geografica de muestras de cacao usando PCA y PLS-DA.",
      tags: ["Metabolomica", "Quimiometria", "Python"],
      category: "academico",
      status: "en-progreso",
      links: { github: "https://github.com/andrea-bio/cacao-metabolomics" },
      date: "2026-01-12",
      featured: false
    }
  ],
  experiences: [
    {
      id: "e1",
      role: "Especialista en I+D Bioquimica",
      organization: "BioLab Andina",
      type: "laboral",
      startDate: "2023-03-01",
      description: "Lidero desarrollo de metodos analiticos y transferencia de tecnologia para productos nutraceuticos.",
      highlights: [
        "Reduje tiempos de validacion en 25%.",
        "Implemente control estadistico para lotes criticos.",
        "Coordine colaboraciones con universidades."
      ],
      location: "La Paz, Bolivia"
    },
    {
      id: "e2",
      role: "Investigadora asociada",
      organization: "Centro de Biotecnologia Molecular",
      type: "academico",
      startDate: "2020-01-01",
      endDate: "2023-02-28",
      description: "Investigacion en biomarcadores metabolicos para diagnostico temprano.",
      highlights: ["2 articulos Q1.", "Direccion de tesistas de pregrado.", "Gestion de proyecto FONDECYT."],
      location: "La Paz, Bolivia"
    }
  ],
  publications: [
    {
      id: "pub1",
      title: "Metabolomic signatures associated with oxidative stress in high-altitude populations",
      authors: ["A. Molina", "J. Perez", "L. Cardenas"],
      journal: "Journal of Applied Biochemistry",
      year: 2025,
      doi: "10.1000/jab.2025.0182",
      tags: ["Metabolomica", "Biomarcadores"],
      type: "articulo"
    },
    {
      id: "pub2",
      title: "Diseno y validacion de un biosensor de lactato de bajo costo",
      authors: ["A. Molina"],
      journal: "Tesis de Maestria - UNMSM",
      year: 2024,
      tags: ["Biosensores", "Electroquimica"],
      type: "tesis"
    }
  ]
};
const usePortfolioData = () => {
  const profile = computed(() => portfolioData.profile);
  const skills = computed(() => portfolioData.skills);
  const projects = computed(() => portfolioData.projects);
  const featuredProjects = computed(() => portfolioData.projects.filter((project) => project.featured));
  const experiences = computed(() => portfolioData.experiences);
  const publications = computed(() => portfolioData.publications);
  const projectBySlug = (slug) => {
    return portfolioData.projects.find((project) => project.slug === slug);
  };
  return {
    profile,
    skills,
    projects,
    featuredProjects,
    experiences,
    publications,
    projectBySlug
  };
};

export { usePortfolioData as u };
//# sourceMappingURL=usePortfolioData-BJkfaKWz.mjs.map
