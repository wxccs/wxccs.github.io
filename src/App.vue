<script setup lang="ts">
import { computed, useTemplateRef, watchEffect } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useTheme } from './composables/useTheme'
import { projectBySlug } from './data/projects'

const { t, locale } = useI18n({ useScope: 'global' })
const route = useRoute()
const { isDark, toggleTheme } = useTheme()
const mainContent = useTemplateRef<HTMLElement>('mainContent')

const pageTitle = computed(() => {
  if (route.name === 'project') {
    const project = projectBySlug(String(route.params.slug ?? ''))
    return project
      ? `${project.name} — ${t('site.name')}`
      : `${t('project.notFoundTitle')} — ${t('site.name')}`
  }
  if (route.name === 'not-found') {
    return `${t('notFound.title')} — ${t('site.name')}`
  }
  return t('site.title')
})

watchEffect(() => {
  document.title = pageTitle.value
  document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en'
})

function focusMain() {
  mainContent.value?.focus()
}
</script>

<template>
  <div class="app">
    <button type="button" class="skip-link" @click="focusMain">
      {{ t('nav.skip') }}
    </button>

    <AppHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

    <main ref="mainContent" class="main" tabindex="-1">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="currentRoute.fullPath" />
        </Transition>
      </RouterView>
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main {
  flex: 1;
  outline: none;
}

.skip-link {
  position: fixed;
  top: 10px;
  left: 10px;
  z-index: 100;
  padding: 10px 16px;
  border: 0;
  border-radius: 8px;
  background: var(--text);
  color: var(--bg);
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 650;
  cursor: pointer;
  transform: translateY(-160%);
  transition: transform 0.18s ease;
}

.skip-link:focus-visible {
  transform: translateY(0);
}

.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
