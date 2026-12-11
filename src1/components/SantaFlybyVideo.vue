<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { usePreferencesStore } from '../stores/preferences'
import santaVideo from '@/assets/Video/santa-flyby-alpha-vp8.webm'

const emit = defineEmits(['state-change'])
const preferences = usePreferencesStore()
const video = ref(null)
const isVisible = ref(false)
const isReady = ref(false)
const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
const reducedMotion = ref(motionMedia.matches)
let attempted = false
let generation = 0
let fallbackHandled = false

const isEligible = computed(
  () =>
    preferences.seasonalTheme === 'christmas' &&
    preferences.motionEnabled &&
    preferences.performanceMode !== 'off' &&
    !reducedMotion.value,
)

function hasTransparency(element) {
  const probe = document.createElement('canvas')
  probe.width = 8
  probe.height = 8
  const context = probe.getContext('2d', { willReadFrequently: true })
  if (!context || element.videoWidth === 0 || element.videoHeight === 0) return false

  context.drawImage(element, 0, 0, probe.width, probe.height)
  const pixels = context.getImageData(0, 0, probe.width, probe.height).data
  const corners = [3, 7 * 4 + 3, 7 * 8 * 4 + 3, (7 * 8 + 7) * 4 + 3]
  return corners.every((index) => pixels[index] < 16)
}

function waitForVideoData(element) {
  if (element.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) return Promise.resolve()

  return new Promise((resolve, reject) => {
    const cleanup = () => {
      element.removeEventListener('loadeddata', onLoaded)
      element.removeEventListener('error', onError)
    }
    const onLoaded = () => {
      cleanup()
      resolve()
    }
    const onError = () => {
      cleanup()
      reject(new Error('The Santa video could not be decoded.'))
    }

    element.addEventListener('loadeddata', onLoaded, { once: true })
    element.addEventListener('error', onError, { once: true })
  })
}

function removeVideo() {
  const element = video.value
  if (element) {
    element.pause()
    element.removeAttribute('src')
    element.load()
  }
  isReady.value = false
  isVisible.value = false
}

function useThreeJsFallback(error) {
  if (fallbackHandled) return
  fallbackHandled = true
  removeVideo()
  emit('state-change', 'fallback')
  console.warn('The transparent Santa video could not play; using the Three.js fallback.', error)
}

async function startFlyby() {
  if (attempted || !isEligible.value) return
  attempted = true
  fallbackHandled = false
  const currentGeneration = ++generation
  isVisible.value = true
  emit('state-change', 'starting')

  await nextTick()
  const element = video.value
  if (!element) {
    useThreeJsFallback(new Error('The Santa video element was not mounted.'))
    return
  }

  try {
    await waitForVideoData(element)
    if (currentGeneration !== generation || !isEligible.value) return
    if (!hasTransparency(element)) {
      throw new Error('The browser did not decode an alpha channel for the Santa video.')
    }

    await element.play()
    if (currentGeneration !== generation || !isEligible.value) return
    isReady.value = true
    emit('state-change', 'playing')
  } catch (error) {
    if (currentGeneration === generation) useThreeJsFallback(error)
  }
}

function handleEnded() {
  if (!isVisible.value) return
  generation += 1
  removeVideo()
  emit('state-change', 'complete')
}

function handleVideoError() {
  if (attempted && isVisible.value) {
    useThreeJsFallback(new Error('The Santa video encountered a playback error.'))
  }
}

function syncFlyby() {
  if (isEligible.value) {
    startFlyby()
  } else if (isVisible.value) {
    generation += 1
    removeVideo()
    emit('state-change', 'fallback')
  }
}

async function handleSantaGiftFlight() {
  if (!isEligible.value) return

  if (isVisible.value && isReady.value && video.value) {
    const element = video.value
    const currentGeneration = ++generation
    isReady.value = false
    element.pause()
    element.currentTime = 0

    await nextTick()
    try {
      await element.play()
      if (currentGeneration !== generation || !isEligible.value) return
      isReady.value = true
      emit('state-change', 'playing')
    } catch (error) {
      if (currentGeneration === generation) useThreeJsFallback(error)
    }
    return
  }

  if (isVisible.value) {
    generation += 1
    removeVideo()
    emit('state-change', 'fallback')
    await nextTick()
  }
  attempted = false
  startFlyby()
}

function handleMotionPreferenceChange(event) {
  reducedMotion.value = event.matches
}

watch(isEligible, syncFlyby, { immediate: true, flush: 'post' })

onMounted(() => {
  motionMedia.addEventListener('change', handleMotionPreferenceChange)
  window.addEventListener('santa-gift-flight', handleSantaGiftFlight)
  syncFlyby()
})

onBeforeUnmount(() => {
  generation += 1
  motionMedia.removeEventListener('change', handleMotionPreferenceChange)
  window.removeEventListener('santa-gift-flight', handleSantaGiftFlight)
  removeVideo()
})
</script>

<template>
  <div v-if="isVisible" class="santa-flyby-layer" aria-hidden="true">
    <video
      ref="video"
      class="santa-flyby-video"
      :class="{ 'santa-flyby-video-ready': isReady }"
      :src="santaVideo"
      muted
      autoplay
      playsinline
      preload="auto"
      tabindex="-1"
      @ended="handleEnded"
      @error="handleVideoError"
    ></video>
  </div>
</template>
