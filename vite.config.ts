import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

function resolveBasePath(): string {
  if (process.env.VITE_BASE) {
    return process.env.VITE_BASE
  }

  const repository = process.env.GITHUB_REPOSITORY?.split('/').pop()
  if (repository === 'wxccs.github.io') {
    return '/'
  }

  return repository ? `/${repository}/` : '/'
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.spec.ts'],
  },
})
