<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BrandMark from './BrandMark.vue'
import GitHubIcon from './GitHubIcon.vue'
import { projects } from '../data/projects'

const { t } = useI18n({ useScope: 'global' })
const year = new Date().getFullYear()
const featuredProjects = projects.slice(0, 4)
</script>

<template>
  <footer class="footer">
    <div class="container footer-grid">
      <div class="brand-block">
        <RouterLink :to="{ name: 'home' }" class="footer-brand">
          <BrandMark />
          <span class="footer-brand-name">{{ t('site.name') }}</span>
        </RouterLink>
        <p class="tagline">{{ t('footer.tagline') }}</p>
        <a
          href="https://github.com/wxccs"
          target="_blank"
          rel="noopener"
          class="org-link"
        >
          <GitHubIcon :size="16" />
          <span>github.com/wxccs</span>
        </a>
      </div>

      <div class="link-column">
        <h2 class="column-title">{{ t('footer.projects') }}</h2>
        <ul class="link-list">
          <li v-for="project in featuredProjects" :key="project.slug">
            <RouterLink :to="{ name: 'project', params: { slug: project.slug } }" class="footer-link">
              {{ project.name }}
            </RouterLink>
          </li>
          <li>
            <RouterLink :to="{ name: 'home' }" class="footer-link">
              {{ t('footer.allProjects') }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="link-column">
        <h2 class="column-title">{{ t('nav.github') }}</h2>
        <ul class="link-list">
          <li>
            <a href="https://github.com/wxccs" target="_blank" rel="noopener" class="footer-link">
              {{ t('footer.github') }}
            </a>
          </li>
          <li>
            <a
              href="https://github.com/wxccs/wxccs.github.io"
              target="_blank"
              rel="noopener"
              class="footer-link"
            >
              {{ t('footer.siteRepo') }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>{{ t('footer.rights', { year }) }}</p>
      <p>{{ t('footer.builtWith') }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 48px;
  border-top: 1px solid var(--border);
  background: var(--bg-soft);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.7fr 1fr 1fr;
  gap: 48px;
  padding: 56px 0 44px;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.footer-brand-name {
  font-size: 0.95rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.tagline {
  max-width: 360px;
  color: var(--text-soft);
  font-size: 0.92rem;
  line-height: 1.65;
}

.org-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  color: var(--muted);
  font-size: 0.84rem;
  font-weight: 550;
  transition: color 0.18s ease;
}

.org-link:hover {
  color: var(--brand);
}

.column-title {
  margin-bottom: 16px;
  color: var(--muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.link-list {
  display: grid;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-link {
  color: var(--text-soft);
  font-size: 0.88rem;
  word-break: break-word;
  transition: color 0.18s ease;
}

.footer-link:hover {
  color: var(--brand);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 0 28px;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.8rem;
}

@media (max-width: 820px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 36px;
  }

  .brand-block {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
    padding-top: 44px;
  }

  .brand-block {
    grid-column: auto;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
