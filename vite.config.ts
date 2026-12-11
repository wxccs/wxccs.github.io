import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'

function pagesSpaFallback(): Plugin {
  let root = process.cwd()
  let outDir = 'dist'

  return {
    name: 'wxccs-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = config.build.outDir
    },
    closeBundle() {
      const directory = resolve(root, outDir)
      writeFileSync(
        resolve(directory, '404.html'),
        readFileSync(resolve(directory, 'index.html')),
      )
    },
  }
}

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
  plugins: [vue(), pagesSpaFallback()],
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
