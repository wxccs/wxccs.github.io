import { createI18n } from 'vue-i18n'
import en from '../locales/en'
import zh from '../locales/zh'
import { defaultLocale, detectInitialLocale } from './locale'

export const i18n = createI18n({
  legacy: false,
  locale: detectInitialLocale(),
  fallbackLocale: defaultLocale,
  messages: { en, zh },
})

export type AppMessages = typeof en
