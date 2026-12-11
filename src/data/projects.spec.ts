import { describe, expect, it } from 'vitest'
import { projectBySlug, projects } from './projects'

const EXPECTED_SLUGS = [
  'radius',
  'tacacs',
  'caddy2-radius-auth',
  'caddy2-tacacs-auth',
  'tinyurl',
  'python3-dnf-plugin-custom-headers',
  'totem',
]

describe('projects data', () => {
  it('covers every project in the wxccs organization', () => {
    expect(projects.map((project) => project.slug).sort()).toEqual(
      [...EXPECTED_SLUGS].sort(),
    )
  })

  it('uses unique slugs', () => {
    const slugs = projects.map((project) => project.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it.each(projects.map((project) => [project.slug, project] as const))(
    '%s has complete bilingual content',
    (_slug, project) => {
      expect(project.name.length).toBeGreaterThan(0)
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/wxccs\/[a-z0-9-]+$/)
      expect(project.license.length).toBeGreaterThan(0)
      expect(project.language.length).toBeGreaterThan(0)
      expect(project.monogram.length).toBeGreaterThan(0)
      expect(project.install.length).toBeGreaterThan(0)
      expect(project.tags.length).toBeGreaterThan(0)

      for (const locale of ['en', 'zh'] as const) {
        expect(project.tagline[locale].trim().length).toBeGreaterThan(0)
        expect(project.summary[locale].trim().length).toBeGreaterThan(0)
        expect(project.description[locale].trim().length).toBeGreaterThan(0)
        expect(project.features[locale].length).toBeGreaterThanOrEqual(4)
        for (const feature of project.features[locale]) {
          expect(feature.trim().length).toBeGreaterThan(0)
        }
      }

      expect(project.features.en).toHaveLength(project.features.zh.length)
      expect(project.tagline.en).not.toBe(project.tagline.zh)
      expect(project.summary.en).not.toBe(project.summary.zh)
    },
  )

  it('looks projects up by slug', () => {
    expect(projectBySlug('radius')?.name).toBe('radius')
    expect(projectBySlug('totem')?.name).toBe('totem')
    expect(projectBySlug('does-not-exist')).toBeUndefined()
  })

  it('uses the official Totem logo', () => {
    expect(projectBySlug('totem')?.logo).toMatch(/totem-logo/)
  })
})
