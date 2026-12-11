<template>
  <span class="mark" aria-hidden="true">
    <svg viewBox="0 0 64 64" role="presentation">
      <path
        d="M14 22.5 21.5 42l7-15 7 15 7-19.5 7 12"
        fill="none"
        stroke="#fff"
        stroke-width="4.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </span>
</template>

<style scoped>
.mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #38bdf8, #4f46e5 55%, #a855f7);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    0 8px 18px -8px rgba(79, 70, 229, 0.8);
  flex: none;
}

.mark svg {
  width: 100%;
  height: 100%;
}
</style>
