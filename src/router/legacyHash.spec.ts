import { describe, expect, it } from 'vitest'
import { resolveLegacyHash } from './legacyHash'

describe('resolveLegacyHash', () => {
  it('converts old hash routes to root-site paths', () => {
    expect(resolveLegacyHash('#/projects/totem', '/')).toBe('/projects/totem')
    expect(resolveLegacyHash('#/', '/')).toBe('/')
  })

  it('keeps the base path of a project site', () => {
    expect(resolveLegacyHash('#/projects/radius', '/pages-site/')).toBe(
      '/pages-site/projects/radius',
    )
  })

  it('ignores non-route hashes', () => {
    expect(resolveLegacyHash('#section', '/')).toBeNull()
    expect(resolveLegacyHash('', '/')).toBeNull()
  })
})
