import type { Project } from '../data/types'
import type { SupportedLocale } from '../i18n/locale'

export interface ProjectFilter {
  query: string
  language: string
  locale: SupportedLocale
}

export function filterProjects(projects: readonly Project[], filter: ProjectFilter): Project[] {
  const query = filter.query.trim().toLowerCase()

  return projects.filter((project) => {
    if (filter.language !== 'all' && project.language !== filter.language) {
      return false
    }
    if (!query) {
      return true
    }

    const haystack = [
      project.name,
      ...project.tags,
      project.tagline[filter.locale],
      project.summary[filter.locale],
      project.description[filter.locale],
      ...project.features[filter.locale],
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(query)
  })
}
