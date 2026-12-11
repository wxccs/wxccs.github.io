import type { SupportedLocale } from '../i18n/locale'

export interface LocalizedText {
  en: string
  zh: string
}

export interface ProjectFeatures {
  en: readonly string[]
  zh: readonly string[]
}

export type ProjectKind = 'library' | 'caddy-module' | 'application' | 'plugin'

export interface Project {
  slug: string
  name: string
  monogram: string
  tagline: LocalizedText
  summary: LocalizedText
  description: LocalizedText
  features: ProjectFeatures
  language: string
  license: string
  kind: ProjectKind
  repoUrl: string
  releasesUrl: string
  readmeUrl: string
  install: string
  logo?: string
  version?: string
  tags: readonly string[]
  accent: readonly [string, string]
}

export function localized(text: LocalizedText, locale: SupportedLocale): string {
  return text[locale]
}
