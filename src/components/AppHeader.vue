<script setup lang="ts">
import { computed, nextTick } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BrandMark from './BrandMark.vue'
import GitHubIcon from './GitHubIcon.vue'
import { storeLocale, type SupportedLocale } from '../i18n/locale'

const { isDark = false } = defineProps<{ isDark?: boolean }>()
const emit = defineEmits<{ toggleTheme: [] }>()

const { t, locale } = useI18n({ useScope: 'global' })
const route = useRoute()
const router = useRouter()

const localeOptions: readonly { value: SupportedLocale; label: string; short: string }[] = [
  { value: 'en', label: 'English', short: 'EN' },
  { value: 'zh', label: '中文', short: '中文' },
]

const isHome = computed(() => route.name === 'home')

function chooseLocale(value: SupportedLocale) {
  locale.value = value
  storeLocale(value)
}

async function openProjects() {
  if (route.name !== 'home') {
    await router.push({ name: 'home' })
    await nextTick()
  }
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <RouterLink :to="{ name: 'home' }" class="brand" aria-label="WXCCS home">
        <BrandMark />
        <span class="brand-name">{{ t('site.name') }}</span>
      </RouterLink>

      <nav class="nav" :aria-label="t('nav.projects')">
        <RouterLink
          :to="{ name: 'home' }"
          class="nav-link"
          :class="{ 'is-active': isHome }"
        >
          {{ t('nav.home') }}
        </RouterLink>
        <button type="button" class="nav-link" @click="openProjects">
          {{ t('nav.projects') }}
        </button>
        <a href="https://github.com/wxccs" target="_blank" rel="noopener" class="nav-link">
          {{ t('nav.github') }}
        </a>
      </nav>

      <div class="header-actions">
        <div class="lang-switch" role="group" :aria-label="t('language.label')">
          <button
            v-for="option in localeOptions"
            :key="option.value"
            type="button"
            class="lang-button"
            :class="{ 'is-active': locale === option.value }"
            :aria-pressed="locale === option.value"
            :aria-label="`${t('language.label')}: ${option.label}`"
            @click="chooseLocale(option.value)"
          >
            {{ option.short }}
          </button>
        </div>

        <button
          type="button"
          class="icon-button"
          :aria-label="isDark ? t('theme.light') : t('theme.dark')"
          :title="isDark ? t('theme.light') : t('theme.dark')"
          @click="emit('toggleTheme')"
        >
          <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" />
            <path
              d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.8A8.6 8.6 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8Z" />
          </svg>
        </button>

        <a
          href="https://github.com/wxccs"
          target="_blank"
          rel="noopener"
          class="icon-button"
          aria-label="WXCCS on GitHub"
        >
          <GitHubIcon :size="18" />
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid var(--border);
  background: rgba(245, 247, 251, 0.78);
  backdrop-filter: blur(18px) saturate(140%);
}

html.dark .header {
  background: rgba(6, 10, 20, 0.74);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  height: var(--header-height);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
}

.brand-name {
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.nav-link {
  padding: 8px 13px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--text-soft);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 550;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.nav-link:hover,
.nav-link.is-active {
  background: var(--brand-soft);
  color: var(--text);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.lang-switch {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
}

.lang-button {
  padding: 5px 10px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--muted);
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 750;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.lang-button.is-active {
  background: var(--brand);
  color: #fff;
}

.icon-button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text-soft);
  cursor: pointer;
  transition:
    border-color 0.18s ease,
    color 0.18s ease,
    background-color 0.18s ease;
}

.icon-button:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.icon-button svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (max-width: 820px) {
  .nav {
    display: none;
  }

  .header-inner {
    gap: 10px;
  }
}

@media (max-width: 340px) {
  .brand-name {
    display: none;
  }

  .header-actions {
    gap: 6px;
  }
}
</style>
