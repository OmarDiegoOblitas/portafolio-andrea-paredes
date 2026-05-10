import { computed } from 'vue'
import { portfolioData } from '../data/portfolio'
import type { Project } from '../types/portfolio'

export const usePortfolioData = () => {
  const profile = computed(() => portfolioData.profile)
  const skills = computed(() => portfolioData.skills)
  const projects = computed(() => portfolioData.projects)
  const featuredProjects = computed(() => portfolioData.projects.filter((project: Project) => project.featured))
  const experiences = computed(() => portfolioData.experiences)
  const publications = computed(() => portfolioData.publications)

  const projectBySlug = (slug: string) => {
    return portfolioData.projects.find((project: Project) => project.slug === slug)
  }

  return {
    profile,
    skills,
    projects,
    featuredProjects,
    experiences,
    publications,
    projectBySlug,
  }
}
