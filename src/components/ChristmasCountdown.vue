<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const preferences = usePreferencesStore()
const currentTime = ref(Date.now())
const reducedMotion = ref(false)
let intervalId
let motionMedia
let motionChangeHandler

const animationsEnabled = computed(
  () =>
    preferences.motionEnabled &&
    preferences.performanceMode !== 'off' &&
    !reducedMotion.value,
)

const countdownValues = computed(() => {
  const now = new Date(currentTime.value)
  const christmas = new Date(now.getFullYear(), 11, 25)
  const nextDay = new Date(now.getFullYear(), 11, 26)

  if (now >= christmas && now < nextDay) return [0, 0, 0, 0]

  const target = now < christmas ? christmas : new Date(now.getFullYear() + 1, 11, 25)
  const secondsLeft = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000))
  return [
    Math.floor(secondsLeft / 86400),
    Math.floor((secondsLeft % 86400) / 3600),
    Math.floor((secondsLeft % 3600) / 60),
    secondsLeft % 60,
  ]
})

const labels = computed(() =>
  preferences.isKhmer
    ? ['ថ្ងៃ', 'ម៉ោង', 'នាទី', 'វិនាទី']
    : ['DAYS', 'HOURS', 'MINUTES', 'SECONDS'],
)
const title = computed(() =>
  preferences.isKhmer ? 'រាប់ថយក្រោយដល់បុណ្យណូអែល' : 'COUNTDOWN TO CHRISTMAS',
)
const units = computed(() =>
  countdownValues.value.map((value, index) => ({
    id: index,
    value: index === 0 ? String(value).padStart(3, '0') : String(value).padStart(2, '0'),
    label: labels.value[index],
  })),
)

onMounted(() => {
  motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = motionMedia.matches
  motionChangeHandler = (event) => {
    reducedMotion.value = event.matches
  }
  motionMedia.addEventListener?.('change', motionChangeHandler)
  intervalId = window.setInterval(() => {
    currentTime.value = Date.now()
  }, 1000)
})

onBeforeUnmount(() => {
  window.clearInterval(intervalId)
  motionMedia?.removeEventListener?.('change', motionChangeHandler)
})
</script>

<template>
  <div
    class="christmas-countdown"
    :data-animations-enabled="animationsEnabled"
    role="timer"
    aria-live="off"
    :aria-label="title"
  >
    <span class="christmas-countdown-title">{{ title }}</span>
    <div class="christmas-countdown-units">
      <div v-for="unit in units" :key="unit.id" class="christmas-countdown-unit">
        <span :key="unit.value" class="christmas-countdown-number">{{ unit.value }}</span>
        <span class="christmas-countdown-label">{{ unit.label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.christmas-countdown {
  display: grid;
  gap: 0.4rem;
  min-width: 17rem;
  padding: 0.65rem 0.85rem;
  border: 1px solid rgb(191 219 254 / 22%);
  border-radius: 0.9rem;
  background: rgb(6 20 42 / 72%);
  box-shadow: inset 0 1px rgb(255 255 255 / 5%);
  color: #eff7ff;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.christmas-countdown-title {
  color: #ffe6a3;
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-align: center;
}

.christmas-countdown-units {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.45rem;
}

.christmas-countdown-unit {
  display: grid;
  justify-items: center;
  gap: 0.08rem;
  min-width: 0;
  font-variant-numeric: tabular-nums;
}

.christmas-countdown-number {
  display: block;
  color: #fff;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1.15;
  text-shadow: 0 0 10px rgb(255 219 135 / 36%);
  transform-origin: center;
  backface-visibility: hidden;
}

.christmas-countdown[data-animations-enabled='true'] .christmas-countdown-number {
  animation: countdown-number-flip 420ms ease-out both;
}

.christmas-countdown-label {
  color: #c9d6e8;
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

@keyframes countdown-number-flip {
  from {
    opacity: 0.35;
    transform: perspective(120px) rotateX(-65deg) translateY(-2px);
  }

  to {
    opacity: 1;
    transform: perspective(120px) rotateX(0) translateY(0);
  }
}

@media (max-width: 420px) {
  .christmas-countdown {
    min-width: 15.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .christmas-countdown-number {
    animation: none !important;
  }
}
</style>

