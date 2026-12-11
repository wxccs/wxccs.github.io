<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <section class="not-found">
    <div class="container not-found-inner">
      <span class="code" aria-hidden="true">404</span>
      <h1 class="title">{{ t('notFound.title') }}</h1>
      <p class="description">{{ t('notFound.description') }}</p>
      <RouterLink :to="{ name: 'home' }" class="btn btn-primary">
        {{ t('notFound.back') }}
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  padding: 120px 0 160px;
  text-align: center;
}

.not-found-inner {
  display: grid;
  justify-items: center;
  gap: 10px;
}

.code {
  background: linear-gradient(100deg, var(--brand), var(--brand-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-family: var(--font-mono);
  font-size: clamp(4rem, 12vw, 7rem);
  font-weight: 800;
  letter-spacing: -0.07em;
  line-height: 1;
}

.title {
  margin-top: 8px;
  font-size: 1.45rem;
  font-weight: 760;
  letter-spacing: -0.02em;
}

.description {
  max-width: 420px;
  color: var(--muted);
  font-size: 0.94rem;
  line-height: 1.65;
}

.not-found .btn {
  margin-top: 20px;
}
</style>
