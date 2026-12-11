<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import santaVideo from '@/assets/Video/santa-flyby-alpha-vp8.webm'
import { usePreferencesStore } from '@/stores/preferences'

const emit = defineEmits(['state-change'])
const preferences = usePreferencesStore()
const video = ref(null)
const isVisible = ref(false)
const isReady = ref(false)
const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
const reducedMotion = ref(motionMedia.matches)
let attempted = false
let generation = 0

const isEligible = computed(
  () =>
    preferences.seasonalTheme === 'christmas' &&
    preferences.motionEnabled &&
    preferences.performanceMode !== 'off' &&
    !reducedMotion.value,
)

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

async function startFlyby() {
  if (attempted || !isEligible.value) return
  attempted = true
  const currentGeneration = ++generation
  isVisible.value = true
  emit('state-change', 'starting')

  await nextTick()
  const element = video.value
  if (!element) {
    emit('state-change', 'idle')
    return
  }

  try {
    await waitForVideoData(element)
    if (currentGeneration !== generation || !isEligible.value) return
    await element.play()
    if (currentGeneration !== generation || !isEligible.value) return
    isReady.value = true
    emit('state-change', 'playing')
  } catch (error) {
    console.error('The Santa flyby video could not play.', error)
    if (currentGeneration === generation) {
      removeVideo()
      emit('state-change', 'idle')
    }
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
    removeVideo()
    emit('state-change', 'idle')
  }
}

function syncFlyby() {
  if (isEligible.value) startFlyby()
  else if (isVisible.value) {
    generation += 1
    removeVideo()
    emit('state-change', 'idle')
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
      console.error('The Santa flyby video could not replay.', error)
      if (currentGeneration === generation) {
        removeVideo()
        emit('state-change', 'idle')
      }
    }
    return
  }

  if (isVisible.value) {
    generation += 1
    removeVideo()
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
