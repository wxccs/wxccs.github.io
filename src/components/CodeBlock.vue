<script setup lang="ts">
import { shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'

const props = defineProps<{ code: string }>()
const { t } = useI18n({ useScope: 'global' })
const copied = shallowRef(false)
let resetTimer: number | undefined

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    ElMessage.success(t('project.copied'))
    window.clearTimeout(resetTimer)
    resetTimer = window.setTimeout(() => {
      copied.value = false
    }, 1600)
  } catch {
    ElMessage.error(t('project.copyFailed'))
  }
}
</script>

<template>
  <div class="code-block">
    <button
      type="button"
      class="copy-button"
      :aria-label="copied ? t('project.copied') : t('project.copy')"
      :title="copied ? t('project.copied') : t('project.copy')"
      @click="copyCommand"
    >
      <svg v-if="copied" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7" />
      </svg>
      <svg v-else viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
      </svg>
      <span>{{ copied ? t('project.copied') : t('project.copy') }}</span>
    </button>
    <pre><code>{{ props.code }}</code></pre>
  </div>
</template>

<style scoped>
.code-block {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 14px;
  background: #0b1220;
}

.copy-button {
  position: absolute;
  top: 9px;
  right: 9px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 7px;
  background: rgba(15, 23, 42, 0.82);
  color: #b7c4d8;
  font-family: inherit;
  font-size: 0.68rem;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition:
    border-color 0.18s ease,
    color 0.18s ease;
}

.copy-button:hover {
  border-color: rgba(129, 140, 248, 0.7);
  color: #e5edf8;
}

.copy-button svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

pre {
  margin: 0;
  padding: 52px 20px 22px;
  overflow-x: auto;
}

code {
  color: #dbe4f3;
  font-size: 0.8rem;
  line-height: 1.75;
  white-space: pre;
}
</style>
