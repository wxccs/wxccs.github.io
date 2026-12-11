<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElInput } from 'element-plus'
import GitHubIcon from '../components/GitHubIcon.vue'
import ProjectCard from '../components/ProjectCard.vue'
import { projects } from '../data/projects'
import type { SupportedLocale } from '../i18n/locale'
import { filterProjects } from '../utils/filterProjects'

const { t, locale } = useI18n({ useScope: 'global' })

const query = shallowRef('')
const languageFilter = shallowRef('all')

const activeLocale = computed(() => locale.value as SupportedLocale)

const languageOptions = computed<{ value: string; label: string }[]>(() => {
  const languages = [...new Set(projects.map((project) => project.language))]
  return [
    { value: 'all', label: t('home.filterAll') },
    ...languages.map((language) => ({ value: language, label: language })),
  ]
})

const filteredProjects = computed(() =>
  filterProjects(projects, {
    query: query.value,
    language: languageFilter.value,
    locale: activeLocale.value,
  }),
)

const hasActiveFilters = computed(
  () => query.value.trim().length > 0 || languageFilter.value !== 'all',
)

const resultSummary = computed(() =>
  t('home.resultCount', { count: filteredProjects.value.length, total: projects.length }),
)

const stats = computed(() => {
  const licenses = [...new Set(projects.map((project) => project.license))].sort((a, b) => {
    if (a === 'MIT') return -1
    if (b === 'MIT') return 1
    return a.localeCompare(b)
  })

  return [
    { value: String(projects.length), label: t('stats.projects') },
    {
      value: [...new Set(projects.map((project) => project.language))].join(' · '),
      label: t('stats.languages'),
    },
    { value: licenses.join(' · '), label: t('stats.license') },
    { value: '2025', label: t('stats.since') },
  ]
})

function scrollToProjects() {
  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function clearFilters() {
  query.value = ''
  languageFilter.value = 'all'
}
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero-inner">
        <span class="hero-badge">
          <span class="pulse" aria-hidden="true"></span>
          {{ t('hero.badge') }}
        </span>

        <h1 class="hero-title">
          <span class="hero-title-line">{{ t('hero.titleLine1') }}</span>
          <span class="hero-title-line hero-title-gradient">{{ t('hero.titleLine2') }}</span>
        </h1>

        <p class="hero-description">{{ t('hero.description') }}</p>

        <div class="hero-actions">
          <button type="button" class="btn btn-primary" @click="scrollToProjects">
            {{ t('hero.explore') }}
            <svg class="action-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
          <a
            href="https://github.com/wxccs"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary"
          >
            <GitHubIcon :size="17" />
            {{ t('hero.github') }}
          </a>
        </div>

        <div class="hero-stats">
          <div v-for="stat in stats" :key="stat.label" class="stat">
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="projects-section">
      <div class="container">
        <div class="section-top">
          <div class="section-copy">
            <span class="eyebrow">{{ t('home.sectionLabel') }}</span>
            <h2 class="section-title">{{ t('home.title') }}</h2>
            <p class="section-subtitle">{{ t('home.subtitle') }}</p>
          </div>

          <label class="search">
            <span class="sr-only">{{ t('home.searchPlaceholder') }}</span>
            <ElInput
              v-model="query"
              class="search-input"
              :placeholder="t('home.searchPlaceholder')"
              clearable
              size="large"
            >
              <template #prefix>
                <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16.5 16.5 4 4" />
                </svg>
              </template>
            </ElInput>
          </label>
        </div>

        <div class="filter-row">
          <div class="filters" role="group" :aria-label="t('home.filterLabel')">
            <button
              v-for="option in languageOptions"
              :key="option.value"
              type="button"
              class="filter-chip"
              :class="{ 'is-active': languageFilter === option.value }"
              :aria-pressed="languageFilter === option.value"
              @click="languageFilter = option.value"
            >
              {{ option.label }}
            </button>
          </div>

          <div class="result-row">
            <span class="result-summary">{{ resultSummary }}</span>
            <button
              v-if="hasActiveFilters"
              type="button"
              class="clear-button"
              @click="clearFilters"
            >
              {{ t('home.clearFilters') }}
            </button>
          </div>
        </div>

        <div v-if="filteredProjects.length" class="projects-grid">
          <ProjectCard
            v-for="project in filteredProjects"
            :key="project.slug"
            :project="project"
          />
        </div>

        <div v-else class="empty-state">
          <span class="empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" />
            </svg>
          </span>
          <h3 class="empty-title">{{ t('home.emptyTitle') }}</h3>
          <p class="empty-description">{{ t('home.emptyDescription') }}</p>
          <button type="button" class="btn btn-secondary" @click="clearFilters">
            {{ t('home.clearFilters') }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding: 104px 0 82px;
  text-align: center;
}

.hero::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);
  background-size: 56px 56px;
  content: '';
  mask-image: radial-gradient(ellipse 64% 62% at 50% 22%, #000 20%, transparent 75%);
  opacity: 0.55;
  pointer-events: none;
}

.hero::after {
  position: absolute;
  top: -120px;
  left: 50%;
  width: 620px;
  height: 360px;
  border-radius: 50%;
  background: var(--brand-soft);
  content: '';
  filter: blur(110px);
  pointer-events: none;
  transform: translateX(-50%);
}

.hero-inner {
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 7px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-soft);
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  backdrop-filter: blur(10px);
}

.pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.16);
}

.hero-title {
  display: grid;
  gap: 0.08em;
  margin-top: 28px;
  font-size: clamp(2.8rem, 7.2vw, 4.8rem);
  font-weight: 820;
  letter-spacing: -0.045em;
  line-height: 1.03;
}

.hero-title-line {
  display: block;
}

.hero-title-gradient {
  background: linear-gradient(100deg, var(--brand) 8%, var(--brand-2) 92%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding-bottom: 0.06em;
}

.hero-description {
  max-width: 700px;
  margin: 26px auto 0;
  color: var(--text-soft);
  font-size: 1.08rem;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 34px;
}

.action-icon {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 0;
  margin-top: 58px;
}

.stat {
  display: grid;
  gap: 5px;
  padding: 0 34px;
  border-left: 1px solid var(--border);
}

.stat:first-child {
  border-left: 0;
}

.stat-value {
  color: var(--text);
  font-size: 1.42rem;
  font-weight: 760;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.stat-label {
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 650;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.projects-section {
  padding: 36px 0 104px;
  scroll-margin-top: calc(var(--header-height) + 10px);
}

.section-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
}

.section-copy {
  display: grid;
  gap: 8px;
}

.eyebrow {
  color: var(--brand);
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

.section-title {
  font-size: clamp(1.85rem, 3.2vw, 2.35rem);
  font-weight: 790;
  letter-spacing: -0.035em;
  line-height: 1.15;
}

.section-subtitle {
  max-width: 560px;
  color: var(--text-soft);
  font-size: 0.96rem;
  line-height: 1.65;
}

.search {
  display: block;
  width: min(380px, 100%);
  flex: none;
}

.search-input :deep(.el-input__wrapper) {
  height: 48px;
  padding: 2px 17px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: none;
  backdrop-filter: blur(10px);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.search-input :deep(.el-input__wrapper.is-focus) {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--brand-soft);
}

.search-input :deep(.el-input__inner) {
  color: var(--text);
  font-size: 0.9rem;
}

.search-input :deep(.el-input__inner::placeholder) {
  color: var(--muted);
}

.search-icon {
  width: 17px;
  height: 17px;
  margin-right: 4px;
  fill: none;
  stroke: var(--muted);
  stroke-width: 1.9;
  stroke-linecap: round;
}

.filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 30px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-chip {
  padding: 7px 14px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--text-soft);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.18s ease,
    border-color 0.18s ease,
    color 0.18s ease;
}

.filter-chip:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.filter-chip.is-active {
  border-color: var(--text);
  background: var(--text);
  color: var(--bg);
}

.result-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
}

.result-summary {
  color: var(--muted);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
}

.clear-button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--brand);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.clear-button:hover {
  text-decoration: underline;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 24px;
}

.empty-state {
  display: grid;
  justify-items: center;
  gap: 10px;
  margin-top: 24px;
  padding: 64px 24px;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-lg);
  background: var(--surface);
  text-align: center;
}

.empty-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 6px;
  border-radius: 50%;
  background: var(--brand-soft);
}

.empty-icon svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: var(--brand);
  stroke-width: 1.8;
  stroke-linecap: round;
}

.empty-title {
  font-size: 1.05rem;
  font-weight: 700;
}

.empty-description {
  max-width: 380px;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.6;
}

.empty-state .btn {
  margin-top: 14px;
  min-height: 42px;
}

@media (max-width: 860px) {
  .section-top {
    align-items: stretch;
    flex-direction: column;
    gap: 20px;
  }

  .search {
    width: 100%;
  }
}

@media (max-width: 680px) {
  .hero {
    padding: 78px 0 66px;
  }

  .hero-stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
    max-width: 420px;
    margin: 46px auto 0;
  }

  .stat {
    padding: 0;
    border-left: 0;
  }

  .filter-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
