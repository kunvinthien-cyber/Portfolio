<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Volume2, VolumeX, X } from 'lucide-vue-next'
import { usePreferencesStore } from '@/stores/preferences'

const preferences = usePreferencesStore()
const theme = computed(() => preferences.seasonalTheme || 'default')
const soundEnabled = ref(false)
const introVisible = ref(true)
const particles = ref([])
const introKey = ref(0)
let particleId = 0
let lastPointerAt = 0
let introTimer
let audioContext
let mediaQuery
let onMotionChange

const themeCopy = {
  christmas: { icon: '🎄', title: 'A Magical Christmas', subtitle: 'Let the season sparkle', particle: '❄' },
  newyear: { icon: '🎆', title: 'Welcome, New Year', subtitle: 'A new chapter begins', particle: '✦' },
  valentines: { icon: '❤️', title: 'Made with Love', subtitle: 'A little magic in the air', particle: '♥' },
  halloween: { icon: '🎃', title: 'Enter the Night', subtitle: 'A little mystery awaits', particle: '✧' },
  spring: { icon: '🌸', title: 'Hello, Spring', subtitle: 'Let new ideas bloom', particle: '✿' },
  default: { icon: '💻', title: 'Welcome to ThienWeb', subtitle: 'Explore a world of creativity', particle: '✧' },
}
const activeCopy = computed(() => themeCopy[theme.value] || themeCopy.default)

function playChime() {
  if (!soundEnabled.value || !preferences.motionEnabled || preferences.performanceMode === 'off') return
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    audioContext ||= new AudioContextClass()
    if (audioContext.state === 'suspended') audioContext.resume()
    const now = audioContext.currentTime
    const notes = theme.value === 'halloween' ? [392, 330, 262] : theme.value === 'newyear' ? [523, 659, 784] : [659, 784, 988]
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator()
      const gain = audioContext.createGain()
      oscillator.type = theme.value === 'default' ? 'sine' : 'triangle'
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.11)
      gain.gain.setValueAtTime(0.0001, now + index * 0.11)
      gain.gain.exponentialRampToValueAtTime(0.055, now + index * 0.11 + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.11 + 0.42)
      oscillator.connect(gain)
      gain.connect(audioContext.destination)
      oscillator.start(now + index * 0.11)
      oscillator.stop(now + index * 0.11 + 0.44)
    })
  } catch (error) {
    console.debug('Seasonal chime unavailable in this browser.', error)
  }
}

function toggleSound() {
  soundEnabled.value = !soundEnabled.value
  try { window.localStorage.setItem('portfolio-seasonal-sound', soundEnabled.value ? 'on' : 'off') } catch {}
  if (soundEnabled.value) playChime()
}

function addParticle(event) {
  if (event.pointerType === 'touch' || !preferences.motionEnabled || preferences.performanceMode === 'off') return
  const now = performance.now()
  if (now - lastPointerAt < 38) return
  lastPointerAt = now
  const particle = {
    id: ++particleId,
    x: event.clientX,
    y: event.clientY,
    symbol: activeCopy.value.particle,
    rotation: Math.round(Math.random() * 70 - 35),
  }
  particles.value.push(particle)
  if (particles.value.length > 18) particles.value.shift()
  window.setTimeout(() => {
    particles.value = particles.value.filter((item) => item.id !== particle.id)
  }, 850)
}

function startIntro() {
  window.clearTimeout(introTimer)
  introVisible.value = true
  introKey.value += 1
  introTimer = window.setTimeout(() => { introVisible.value = false }, 2500)
}
function skipIntro() {
  window.clearTimeout(introTimer)
  introVisible.value = false
}
function onThemeChange() {
  startIntro()
  playChime()
}

watch(theme, onThemeChange)
onMounted(() => {
  try { soundEnabled.value = window.localStorage.getItem('portfolio-seasonal-sound') === 'on' } catch {}
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  onMotionChange = (event) => { if (event.matches) skipIntro() }
  mediaQuery.addEventListener?.('change', onMotionChange)
  window.addEventListener('pointermove', addParticle, { passive: true })
  startIntro()
})
onBeforeUnmount(() => {
  window.clearTimeout(introTimer)
  window.removeEventListener('pointermove', addParticle)
  mediaQuery?.removeEventListener?.('change', onMotionChange)
  audioContext?.close?.()
})
</script>

<template>
  <div class="seasonal-experience" :data-theme="theme" aria-live="off">
    <div class="seasonal-cursor-layer" aria-hidden="true">
      <span v-for="particle in particles" :key="particle.id" class="seasonal-cursor-particle"
        :style="{ left: `${particle.x}px`, top: `${particle.y}px`, transform: `rotate(${particle.rotation}deg)` }">
        {{ particle.symbol }}
      </span>
    </div>

    <Transition name="season-intro">
      <div v-if="introVisible" :key="introKey" class="seasonal-intro" aria-label="Seasonal introduction">
        <div class="seasonal-intro-orbit"></div>
        <div class="seasonal-intro-content">
          <span class="seasonal-intro-icon">{{ activeCopy.icon }}</span>
          <p class="seasonal-intro-kicker">THIENWEB · SEASONAL EXPERIENCE</p>
          <h2>{{ activeCopy.title }}</h2>
          <p class="seasonal-intro-subtitle">{{ activeCopy.subtitle }}</p>
          <button type="button" class="seasonal-intro-skip" @click="skipIntro">Explore website <X :size="13" /></button>
        </div>
      </div>
    </Transition>

    <button type="button" class="seasonal-sound-toggle" :aria-label="soundEnabled ? 'Turn seasonal sound off' : 'Turn seasonal sound on'"
      :aria-pressed="soundEnabled" @click="toggleSound">
      <Volume2 v-if="soundEnabled" :size="17" />
      <VolumeX v-else :size="17" />
      <span>{{ soundEnabled ? 'Sound on' : 'Sound off' }}</span>
    </button>
  </div>
</template>

<style>
.seasonal-experience { position:fixed; inset:0; z-index:40; pointer-events:none; --fx:#8bdcff; --fx-soft:#8bdcff55; }
.seasonal-experience[data-theme="christmas"]{--fx:#c8f2ff;--fx-soft:#c8f2ff66}
.seasonal-experience[data-theme="newyear"]{--fx:#ffd166;--fx-soft:#ffd16666}
.seasonal-experience[data-theme="valentines"]{--fx:#ff79b7;--fx-soft:#ff79b766}
.seasonal-experience[data-theme="halloween"]{--fx:#b58aff;--fx-soft:#b58aff66}
.seasonal-experience[data-theme="spring"]{--fx:#ffb8d4;--fx-soft:#ffb8d466}
.seasonal-cursor-layer{position:absolute;inset:0;overflow:hidden}
.seasonal-cursor-particle{position:absolute;color:var(--fx);font-size:15px;text-shadow:0 0 12px var(--fx);animation:cursor-season-fade .85s ease-out forwards;will-change:transform,opacity}
@keyframes cursor-season-fade{0%{opacity:0;scale:.45}20%{opacity:1;scale:1.15}100%{opacity:0;translate:0 -28px;scale:.35}}
.seasonal-sound-toggle{position:fixed;right:18px;bottom:18px;z-index:60;pointer-events:auto;display:flex;align-items:center;gap:8px;padding:10px 13px;border:1px solid var(--fx-soft);border-radius:999px;background:#071426d9;color:#f4f8ff;box-shadow:0 0 22px var(--fx-soft);backdrop-filter:blur(14px);font-size:12px;font-weight:650;transition:transform .2s,box-shadow .2s,border-color .2s}
.seasonal-sound-toggle:hover{transform:translateY(-3px);box-shadow:0 0 28px var(--fx-soft)}
.seasonal-intro{position:fixed;inset:0;z-index:55;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at center,#102e54ed,#020817f5 76%);pointer-events:auto}
.seasonal-intro:before,.seasonal-intro:after{content:"";position:absolute;width:min(70vw,650px);aspect-ratio:1;border:1px solid var(--fx-soft);border-radius:50%;box-shadow:0 0 70px var(--fx-soft),inset 0 0 70px var(--fx-soft);animation:intro-orbit 8s linear infinite}
.seasonal-intro:after{width:min(52vw,470px);animation-direction:reverse;opacity:.55}
.seasonal-intro-content{position:relative;z-index:1;text-align:center;padding:24px;animation:intro-content-in .8s cubic-bezier(.2,.8,.2,1) both}
.seasonal-intro-icon{display:block;font-size:clamp(48px,8vw,86px);filter:drop-shadow(0 0 24px var(--fx));animation:intro-icon-float 2.2s ease-in-out infinite}
.seasonal-intro-kicker{margin:18px 0 10px;color:var(--fx);font-size:10px;letter-spacing:.28em;font-weight:800}
.seasonal-intro h2{margin:0;color:#fff;font-size:clamp(27px,5vw,54px);font-weight:850;letter-spacing:-.045em;text-shadow:0 0 30px var(--fx-soft)}
.seasonal-intro-subtitle{margin:10px 0 22px;color:#cbd8ea;font-size:14px;letter-spacing:.06em}
.seasonal-intro-skip{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--fx-soft);border-radius:999px;padding:9px 15px;color:#fff;background:#ffffff0c;font-size:12px;transition:background .2s,transform .2s}
.seasonal-intro-skip:hover{background:var(--fx-soft);transform:translateY(-2px)}
@keyframes intro-orbit{to{transform:rotate(360deg) scale(1.04)}}
@keyframes intro-content-in{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes intro-icon-float{50%{transform:translateY(-9px) rotate(4deg)}}
.season-intro-enter-active,.season-intro-leave-active{transition:opacity .55s ease}
.season-intro-enter-from,.season-intro-leave-to{opacity:0}
@media(max-width:640px){.seasonal-sound-toggle{right:12px;bottom:12px;padding:9px 11px}.seasonal-sound-toggle span{display:none}.seasonal-intro:before{width:95vw}.seasonal-intro:after{width:75vw}}
@media(prefers-reduced-motion:reduce){.seasonal-cursor-layer,.seasonal-intro-orbit{display:none}.seasonal-intro:before,.seasonal-intro:after,.seasonal-intro-icon,.seasonal-intro-content{animation:none!important}.season-intro-enter-active,.season-intro-leave-active{transition:none}}
</style>
