import { shallowRef, watchEffect } from 'vue'

const THEME_STORAGE_KEY = 'wxccs-theme'

function resolveInitialTheme(): boolean {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'dark') return true
    if (stored === 'light') return false
  } catch {
    // Storage can be unavailable; fall back to the system preference.
  }

  return typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false
}

export function useTheme() {
  const isDark = shallowRef(resolveInitialTheme())

  watchEffect(() => {
    document.documentElement.classList.toggle('dark', isDark.value)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark.value ? 'dark' : 'light')
    } catch {
      // Persisting the theme is best-effort.
    }
  })

  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return { isDark, toggleTheme }
}
