import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import { filterProjects } from './filterProjects'

describe('filterProjects', () => {
  it('returns every project when no filter is active', () => {
    expect(filterProjects(projects, { query: '', language: 'all', locale: 'en' })).toHaveLength(
      projects.length,
    )
  })

  it('matches project names case-insensitively', () => {
    const result = filterProjects(projects, { query: 'RADIUS', language: 'all', locale: 'en' })
    expect(result.map((project) => project.slug)).toEqual(
      expect.arrayContaining(['radius', 'caddy2-radius-auth']),
    )
    expect(result.map((project) => project.slug)).not.toContain('tacacs')
  })

  it('filters by language', () => {
    const result = filterProjects(projects, { query: '', language: 'Python', locale: 'en' })
    expect(result.map((project) => project.slug)).toEqual(['python3-dnf-plugin-custom-headers'])
  })

  it('searches the active locale only', () => {
    const zhResult = filterProjects(projects, { query: '短链接', language: 'all', locale: 'zh' })
    expect(zhResult.map((project) => project.slug)).toEqual(['tinyurl'])

    const enResult = filterProjects(projects, { query: '短链接', language: 'all', locale: 'en' })
    expect(enResult).toHaveLength(0)
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterProjects(projects, { query: 'no-such-project', language: 'all', locale: 'en' })).toEqual(
      [],
    )
  })
})
