import { describe, expect, it } from 'vitest'
import en from '../locales/en'
import zh from '../locales/zh'

function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) {
    return [prefix]
  }
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  )
}

describe('i18n messages', () => {
  it('defines the same keys for English and Chinese', () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(zh).sort())
  })

  it('has no empty translations', () => {
    for (const messages of [en, zh]) {
      for (const path of keyPaths(messages)) {
        const value = path
          .split('.')
          .reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], messages)
        expect(typeof value).toBe('string')
        expect((value as string).trim().length).toBeGreaterThan(0)
      }
    }
  })
})
