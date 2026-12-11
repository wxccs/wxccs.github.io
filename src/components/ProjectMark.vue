<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    monogram: string
    accent: readonly [string, string]
    logo?: string
    size?: 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const markStyle = computed(() =>
  props.logo ? undefined : { background: `linear-gradient(135deg, ${props.accent[0]}, ${props.accent[1]})` },
)
</script>

<template>
  <span class="mark" :class="`mark--${props.size}`" :style="markStyle" aria-hidden="true">
    <img v-if="props.logo" :src="props.logo" alt="" class="logo" />
    <template v-else>{{ props.monogram }}</template>
  </span>
</template>

<style scoped>
.mark {
  display: grid;
  place-items: center;
  flex: none;
  color: #fff;
  font-weight: 800;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 2px rgba(15, 23, 42, 0.25);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 12px 24px -12px rgba(15, 23, 42, 0.6);
}

.mark--md {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  font-size: 0.9rem;
}

.mark--lg {
  width: 78px;
  height: 78px;
  border-radius: 20px;
  font-size: 1.35rem;
}

.logo {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}
</style>
