<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ProjectMark from './ProjectMark.vue'
import type { Project } from '../data/types'
import type { SupportedLocale } from '../i18n/locale'

const props = defineProps<{ project: Project }>()
const { t, locale } = useI18n({ useScope: 'global' })

const tagline = computed(() => props.project.tagline[locale.value as SupportedLocale])
const kindLabel = computed(() => t(`kinds.${props.project.kind}`))
const visibleTags = computed(() => props.project.tags.slice(0, 4))
const versionLabel = computed(() => props.project.version ?? t('project.sourceOnly'))
</script>

<template>
  <RouterLink
    :to="{ name: 'project', params: { slug: props.project.slug } }"
    class="card"
    :aria-label="`${t('home.viewProject')}: ${props.project.name}`"
  >
    <div class="card-top">
      <ProjectMark
        :monogram="props.project.monogram"
        :accent="props.project.accent"
        :logo="props.project.logo"
      />
      <span class="kind">{{ kindLabel }}</span>
    </div>

    <div class="card-body">
      <h3 class="name">{{ props.project.name }}</h3>
      <p class="tagline">{{ tagline }}</p>
    </div>

    <ul class="tags">
      <li v-for="tag in visibleTags" :key="tag" class="tag">{{ tag }}</li>
    </ul>

    <div class="card-footer">
      <span class="meta">
        {{ props.project.language }}
        <span class="meta-dot">·</span>
        {{ versionLabel }}
      </span>
      <span class="more">
        {{ t('home.viewProject') }}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </div>
  </RouterLink>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  padding: 22px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(10px);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--brand);
  box-shadow: var(--shadow-md);
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.kind {
  padding: 5px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  white-space: nowrap;
}

.card-body {
  display: grid;
  gap: 8px;
}

.name {
  font-size: 1.08rem;
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.3;
  word-break: break-word;
}

.tagline {
  color: var(--text-soft);
  font-size: 0.92rem;
  line-height: 1.55;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: auto 0 0;
  padding: 0;
  list-style: none;
}

.tag {
  padding: 3px 8px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--bg-soft);
  color: var(--muted);
  font-size: 0.7rem;
  font-weight: 550;
  white-space: nowrap;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
}

.meta {
  color: var(--muted);
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
}

.meta-dot {
  margin-inline: 2px;
  opacity: 0.7;
}

.more {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-soft);
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  transition: color 0.18s ease;
}

.more svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.18s ease;
}

.card:hover .more {
  color: var(--brand);
}

.card:hover .more svg {
  transform: translate(2px, -2px);
}
</style>
