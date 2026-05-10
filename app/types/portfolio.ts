export interface Profile {
  name: string
  title: string
  subtitle: string
  bio: string
  avatar: string
  email: string
  location: string
  cvUrl: string
  socialLinks: SocialLink[]
}

export interface SocialLink {
  platform: 'linkedin' | 'instagram' | 'facebook' | 'future'
  url: string
  label: string

}

export interface Skill {
  id: string
  name: string
  level: 1 | 2 | 3 | 4 | 5
  category: 'laboratorio' | 'investigacion' | 'software' | 'idiomas'
  icon?: string
}

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  longDescription?: string
  tags: string[]
  category: 'investigacion' | 'industria' | 'academico' | 'personal'
  status: 'completado' | 'en-progreso' | 'publicado'
  coverImage?: string
  links: { demo?: string; github?: string; paper?: string; poster?: string }
  date: string
  featured: boolean
}

export interface Experience {
  id: string
  role: string
  organization: string
  type: 'laboral' | 'academico' | 'voluntariado'
  startDate: string
  endDate?: string
  description: string
  highlights: string[]
  location: string
}

export interface Publication {
  id: string
  title: string
  authors: string[]
  journal: string
  year: number
  doi?: string
  abstract?: string
  tags: string[]
  type: 'articulo' | 'tesis' | 'poster' | 'congreso'
}

export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface PortfolioData {
  profile: Profile
  skills: Skill[]
  projects: Project[]
  experiences: Experience[]
  publications: Publication[]
}
