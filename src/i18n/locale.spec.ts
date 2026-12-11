import { describe, expect, it } from 'vitest'
import { defaultLocale, detectLocale, normalizeLocale, resolveLocale } from './locale'

describe('locale detection', () => {
  it('normalizes Chinese and English locale tags', () => {
    expect(normalizeLocale('zh')).toBe('zh')
    expect(normalizeLocale('zh-CN')).toBe('zh')
    expect(normalizeLocale('zh-Hans')).toBe('zh')
    expect(normalizeLocale('ZH-tw')).toBe('zh')
    expect(normalizeLocale('en')).toBe('en')
    expect(normalizeLocale('en-US')).toBe('en')
  })

  it('ignores unsupported locales', () => {
    expect(normalizeLocale('fr-FR')).toBeNull()
    expect(normalizeLocale('de')).toBeNull()
    expect(normalizeLocale('')).toBeNull()
  })

  it('prefers the first supported browser language', () => {
    expect(detectLocale(['fr-FR', 'zh-CN', 'en-US'])).toBe('zh')
    expect(detectLocale(['ja', 'en-GB'])).toBe('en')
  })

  it('falls back to English', () => {
    expect(defaultLocale).toBe('en')
    expect(detectLocale([])).toBe('en')
    expect(detectLocale(undefined)).toBe('en')
  })

  it('lets an explicit stored choice win over the browser', () => {
    expect(resolveLocale('zh', ['en-US'])).toBe('zh')
    expect(resolveLocale('en', ['zh-CN'])).toBe('en')
    expect(resolveLocale('fr', ['zh-CN'])).toBe('zh')
    expect(resolveLocale(null, ['fr'])).toBe('en')
  })
})
