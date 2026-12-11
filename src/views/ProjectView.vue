<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CodeBlock from '../components/CodeBlock.vue'
import GitHubIcon from '../components/GitHubIcon.vue'
import ProjectCard from '../components/ProjectCard.vue'
import ProjectMark from '../components/ProjectMark.vue'
import { projectBySlug, projects } from '../data/projects'
import type { SupportedLocale } from '../i18n/locale'

const props = defineProps<{ slug: string }>()
const { t, locale } = useI18n({ useScope: 'global' })

const activeLocale = computed(() => locale.value as SupportedLocale)
const project = computed(() => projectBySlug(props.slug))
const tagline = computed(() => project.value?.tagline[activeLocale.value] ?? '')
const summary = computed(() => project.value?.summary[activeLocale.value] ?? '')
const description = computed(() => project.value?.description[activeLocale.value] ?? '')
const features = computed(() => project.value?.features[activeLocale.value] ?? [])
const relatedProjects = computed(() =>
  projects.filter((candidate) => candidate.slug !== props.slug).slice(0, 3),
)
</script>

<template>
  <div class="project-view">
    <div class="container">
      <RouterLink :to="{ name: 'home' }" class="back-link">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        {{ t('project.back') }}
      </RouterLink>

      <template v-if="project">
        <section class="project-hero">
          <div class="identity">
            <ProjectMark
              :monogram="project.monogram"
              :accent="project.accent"
              :logo="project.logo"
              size="lg"
            />
            <div class="identity-copy">
              <span class="kicker">{{ t(`kinds.${project.kind}`) }}</span>
              <h1 class="project-name">{{ project.name }}</h1>
              <p class="lede">{{ tagline }}</p>
              <ul class="tags">
                <li v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</li>
              </ul>
            </div>
          </div>

          <div class="hero-actions">
            <a
              :href="project.repoUrl"
              target="_blank"
              rel="noopener"
              class="btn btn-primary"
            >
              <GitHubIcon :size="17" />
              {{ t('project.viewSource') }}
            </a>
            <a
              :href="project.releasesUrl"
              target="_blank"
              rel="noopener"
              class="btn btn-secondary"
            >
              {{ t('project.releases') }}
            </a>
          </div>
        </section>

        <div class="content-grid">
          <div class="main-column">
            <section class="panel">
              <h2 class="section-title">{{ t('project.overview') }}</h2>
              <p class="summary">{{ summary }}</p>
              <p class="description">{{ description }}</p>
            </section>

            <section class="panel">
              <h2 class="section-title">{{ t('project.features') }}</h2>
              <ul class="feature-list">
                <li v-for="feature in features" :key="feature" class="feature-item">
                  <span class="check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="m5 12.5 4.5 4.5L19 7" />
                    </svg>
                  </span>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </section>
          </div>

          <aside class="side-column">
            <section class="panel quickstart">
              <h2 class="section-title">{{ t('project.quickStart') }}</h2>
              <span class="install-label">{{ t('project.install') }}</span>
              <CodeBlock :code="project.install" />

              <ul class="resource-list">
                <li>
                  <a :href="project.readmeUrl" target="_blank" rel="noopener">
                    <span>{{ t('project.readme') }}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a :href="project.releasesUrl" target="_blank" rel="noopener">
                    <span>{{ t('project.releases') }}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a :href="project.repoUrl" target="_blank" rel="noopener">
                    <span>{{ t('project.viewSource') }}</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
              </ul>

              <div class="meta-list">
                <div class="meta-item">
                  <span class="meta-label">{{ t('project.license') }}</span>
                  <span class="meta-value">{{ project.license }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">{{ t('project.language') }}</span>
                  <span class="meta-value">{{ project.language }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">{{ t('project.version') }}</span>
                  <span class="meta-value">{{ project.version ?? t('project.sourceOnly') }}</span>
                </div>
              </div>

              <p class="maintained">{{ t('project.maintained') }}</p>
            </section>
          </aside>
        </div>

        <section class="related">
          <h2 class="related-title">{{ t('project.related') }}</h2>
          <div class="related-grid">
            <ProjectCard
              v-for="related in relatedProjects"
              :key="related.slug"
              :project="related"
            />
          </div>
        </section>
      </template>

      <section v-else class="state-panel">
        <span class="state-code" aria-hidden="true">404</span>
        <h1 class="state-title">{{ t('project.notFoundTitle') }}</h1>
        <p class="state-description">{{ t('project.notFoundDescription') }}</p>
        <RouterLink :to="{ name: 'home' }" class="btn btn-primary">
          {{ t('project.backHome') }}
        </RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
.project-view {
  padding: 26px 0 0;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 24px;
  color: var(--muted);
  font-size: 0.84rem;
  font-weight: 600;
  transition: color 0.18s ease;
}

.back-link:hover {
  color: var(--brand);
}

.back-link svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.project-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 36px;
  padding: 10px 0 38px;
  border-bottom: 1px solid var(--border);
}

.identity {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
}

.identity-copy {
  display: grid;
  gap: 10px;
  min-width: 0;
}

.kicker {
  color: var(--brand);
  font-size: 0.71rem;
  font-weight: 750;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.project-name {
  font-size: clamp(2rem, 4.4vw, 3rem);
  font-weight: 810;
  letter-spacing: -0.045em;
  line-height: 1.05;
  word-break: break-word;
}

.lede {
  max-width: 620px;
  color: var(--text-soft);
  font-size: 1.04rem;
  line-height: 1.65;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
}

.tag {
  padding: 4px 9px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  color: var(--muted);
  font-size: 0.71rem;
  font-weight: 550;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  flex: none;
  padding-top: 8px;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(300px, 1fr);
  gap: 30px;
  padding: 38px 0 20px;
  align-items: start;
}

.main-column,
.side-column {
  display: grid;
  gap: 24px;
  min-width: 0;
}

.panel {
  padding: 26px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  backdrop-filter: blur(10px);
}

.section-title {
  margin-bottom: 14px;
  font-size: 1.05rem;
  font-weight: 740;
  letter-spacing: -0.02em;
}

.summary {
  color: var(--text);
  font-size: 1.02rem;
  font-weight: 550;
  line-height: 1.7;
}

.description {
  margin-top: 14px;
  color: var(--text-soft);
  font-size: 0.93rem;
  line-height: 1.8;
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--bg-soft);
  color: var(--text-soft);
  font-size: 0.85rem;
  line-height: 1.5;
}

.check {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  border-radius: 50%;
  background: var(--brand-soft);
}

.check svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--brand);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.quickstart {
  position: sticky;
  top: calc(var(--header-height) + 20px);
}

.install-label {
  display: block;
  margin-bottom: 8px;
  color: var(--muted);
  font-size: 0.71rem;
  font-weight: 650;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.resource-list {
  margin: 20px 0 0;
  padding: 0;
  border-top: 1px solid var(--border);
  list-style: none;
}

.resource-list a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px solid var(--border);
  color: var(--text-soft);
  font-size: 0.85rem;
  font-weight: 550;
  transition: color 0.18s ease;
}

.resource-list a:hover {
  color: var(--brand);
}

.resource-list svg {
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.meta-list {
  margin-top: 20px;
}

.meta-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
}

.meta-label {
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.meta-value {
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 650;
  text-align: right;
  word-break: break-word;
}

.maintained {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.74rem;
}

.related {
  padding: 36px 0 88px;
}

.related-title {
  margin-bottom: 20px;
  font-size: 1.25rem;
  font-weight: 740;
  letter-spacing: -0.02em;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 20px;
}

.state-panel {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 96px 24px 120px;
  text-align: center;
}

.state-code {
  background: linear-gradient(100deg, var(--brand), var(--brand-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-family: var(--font-mono);
  font-size: clamp(3.6rem, 10vw, 6rem);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 1;
}

.state-title {
  margin-top: 10px;
  font-size: 1.4rem;
  font-weight: 750;
}

.state-description {
  max-width: 420px;
  color: var(--muted);
  font-size: 0.92rem;
  line-height: 1.65;
}

.state-panel .btn {
  margin-top: 18px;
}

@media (max-width: 980px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .quickstart {
    position: static;
  }
}

@media (max-width: 760px) {
  .project-hero {
    flex-direction: column;
    gap: 22px;
  }

  .identity {
    gap: 16px;
  }

  .hero-actions {
    padding-top: 0;
  }

  .feature-list {
    grid-template-columns: 1fr;
  }

  .panel {
    padding: 22px;
  }
}

@media (max-width: 480px) {
  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
