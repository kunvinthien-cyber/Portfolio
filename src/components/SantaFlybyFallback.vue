<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const emit = defineEmits(['state-change'])
const preferences = usePreferencesStore()
const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
const reducedMotion = ref(motionMedia.matches)
const isEligible = computed(
  () =>
    preferences.seasonalTheme === 'christmas' &&
    preferences.motionEnabled &&
    preferences.performanceMode !== 'off' &&
    !reducedMotion.value,
)
let fallbackTimer = null

function cancelFallback() {
  if (fallbackTimer === null) return
  window.clearTimeout(fallbackTimer)
  fallbackTimer = null
}

function startFlyby() {
  if (!isEligible.value) return
  cancelFallback()
  emit('state-change', 'starting')
  fallbackTimer = window.setTimeout(() => {
    fallbackTimer = null
    if (isEligible.value) emit('state-change', 'fallback')
  }, 0)
}

function syncFlyby(eligible) {
  if (eligible) startFlyby()
  else {
    cancelFallback()
    emit('state-change', 'idle')
  }
}

function handleMotionPreferenceChange(event) {
  reducedMotion.value = event.matches
}

watch(isEligible, syncFlyby, { immediate: true, flush: 'post' })

onMounted(() => {
  motionMedia.addEventListener('change', handleMotionPreferenceChange)
  window.addEventListener('santa-gift-flight', startFlyby)
})

onBeforeUnmount(() => {
  cancelFallback()
  motionMedia.removeEventListener('change', handleMotionPreferenceChange)
  window.removeEventListener('santa-gift-flight', startFlyby)
})
</script>

<template>
  <span class="hidden" aria-hidden="true"></span>
</template>
