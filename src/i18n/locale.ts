export type SupportedLocale = 'en' | 'zh'

export const SUPPORTED_LOCALES = ['en', 'zh'] as const
export const defaultLocale: SupportedLocale = 'en'
export const LOCALE_STORAGE_KEY = 'wxccs-locale'

export function normalizeLocale(tag: string): SupportedLocale | null {
  const language = tag.trim().toLowerCase().split(/[-_]/)[0]
  if (language === 'zh') return 'zh'
  if (language === 'en') return 'en'
  return null
}

export function detectLocale(languages?: readonly string[]): SupportedLocale {
  for (const tag of languages ?? []) {
    const locale = normalizeLocale(tag)
    if (locale) return locale
  }
  return defaultLocale
}

export function resolveLocale(
  stored: string | null | undefined,
  languages?: readonly string[],
): SupportedLocale {
  return (stored ? normalizeLocale(stored) : null) ?? detectLocale(languages)
}

export function loadStoredLocale(): SupportedLocale | null {
  try {
    return normalizeLocale(localStorage.getItem(LOCALE_STORAGE_KEY) ?? '')
  } catch {
    return null
  }
}

export function storeLocale(locale: SupportedLocale): void {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Storage can be unavailable in private or embedded contexts.
  }
}

export function detectInitialLocale(): SupportedLocale {
  return resolveLocale(
    loadStoredLocale(),
    typeof navigator === 'undefined' ? undefined : navigator.languages,
  )
}
