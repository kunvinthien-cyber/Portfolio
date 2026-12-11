<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const preferences = usePreferencesStore()
const state = ref('idle')
const soundEnabled = ref(false)
const soundUnavailable = ref(false)
const reducedMotion = ref(false)
const animationsEnabled = computed(
  () =>
    preferences.motionEnabled &&
    preferences.performanceMode !== 'off' &&
    !reducedMotion.value,
)
const revealVisible = computed(() => state.value === 'reveal' || state.value === 'opened')
const soundSupported = typeof window.AudioContext === 'function'
const copy = computed(() =>
  preferences.isKhmer
    ? {
        title: 'រីករាយថ្ងៃបុណ្យណូអែល!',
        message: 'សូមជូនពរឱ្យអ្នកមានថ្ងៃឈប់សម្រាកពោរពេញដោយសេចក្តីរីករាយ និងភាពកក់ក្តៅ។',
        reopen: 'បើកម្តងទៀត',
        enableSound: 'បើកសំឡេង',
        disableSound: 'បិទសំឡេង',
        soundUnavailable: 'កម្មវិធីរុករកនេះមិនគាំទ្រសំឡេងទេ។',
      }
    : {
        title: 'Merry Christmas!',
        message: 'Wishing you a joyful holiday filled with warmth and wonder.',
        reopen: 'Open Again',
        enableSound: 'Enable sound',
        disableSound: 'Mute sound',
        soundUnavailable: 'Sound is unavailable in this browser.',
      },
)
const sparkles = Array.from({ length: 8 }, (_, index) => {
  const angle = (Math.PI * 2 * index) / 8
  const distance = 25 + (index % 3) * 7
  return {
    id: index,
    x: `${Math.cos(angle) * distance}px`,
    y: `${Math.sin(angle) * distance - 8}px`,
    delay: `${index * 35}ms`,
  }
})
const confetti = Array.from({ length: 14 }, (_, index) => {
  const angle = (Math.PI * 2 * index) / 14
  const distance = 38 + (index % 4) * 12
  return {
    id: index,
    x: `${Math.cos(angle) * distance}px`,
    y: `${Math.sin(angle) * distance - 34}px`,
    rotation: `${index * 47}deg`,
    color: ['#ffe293', '#ff6a70', '#9be8ff', '#8ee7b5'][index % 4],
    delay: `${(index % 7) * 35}ms`,
  }
})
let motionMedia
let motionChangeHandler
let audioContext
let openingTimer
let revealTimer
let autoCloseTimer

function playTone(frequency, duration, delay = 0, endFrequency = frequency) {
  if (!soundEnabled.value || !audioContext) return

  const startTime = audioContext.currentTime + delay
  const oscillator = audioContext.createOscillator()
  const gain = audioContext.createGain()
  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(frequency, startTime)
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration)
  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.exponentialRampToValueAtTime(0.035, startTime + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)
  oscillator.connect(gain)
  gain.connect(audioContext.destination)
  oscillator.start(startTime)
  oscillator.stop(startTime + duration)
}

function playSound(kind) {
  if (kind === 'hover') {
    playTone(880, 0.09, 0, 660)
  } else if (kind === 'unwrap') {
    playTone(540, 0.18, 0, 370)
    playTone(420, 0.24, 0.1, 300)
  } else if (kind === 'reveal') {
    playTone(660, 0.42, 0, 990)
    playTone(880, 0.48, 0.08, 1320)
  }
}

async function toggleSound() {
  if (soundEnabled.value) {
    soundEnabled.value = false
    return
  }
  if (!soundSupported) {
    soundUnavailable.value = true
    return
  }

  try {
    if (!audioContext) audioContext = new window.AudioContext()
    await audioContext.resume()
    soundEnabled.value = true
    soundUnavailable.value = false
  } catch (error) {
    soundUnavailable.value = true
    console.error('Could not enable optional Christmas gift sounds.', error)
  }
}

function enterGift() {
  if (state.value === 'idle') state.value = 'hover'
  playSound('hover')
}

function leaveGift() {
  if (state.value === 'hover') state.value = 'idle'
}

function clearTimers() {
  window.clearTimeout(openingTimer)
  window.clearTimeout(revealTimer)
  window.clearTimeout(autoCloseTimer)
}

function openGift() {
  if (state.value === 'opening' || state.value === 'reveal' || state.value === 'opened') return
  clearTimers()
  playSound('unwrap')

  if (!animationsEnabled.value) {
    state.value = 'opened'
    playSound('reveal')
    autoCloseTimer = window.setTimeout(() => {
      if (state.value === 'opened') state.value = 'idle'
    }, 5000)
    return
  }

  state.value = 'opening'
  openingTimer = window.setTimeout(() => {
    state.value = 'reveal'
    playSound('reveal')
    autoCloseTimer = window.setTimeout(() => {
      if (state.value === 'reveal' || state.value === 'opened') state.value = 'idle'
    }, 5000)
    revealTimer = window.setTimeout(() => {
      if (state.value === 'reveal') state.value = 'opened'
    }, 1600)
  }, 700)
}

function reopenGift() {
  clearTimers()
  state.value = 'idle'
  openGift()
}

onMounted(() => {
  motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = motionMedia.matches
  motionChangeHandler = (event) => {
    reducedMotion.value = event.matches
  }
  motionMedia.addEventListener?.('change', motionChangeHandler)
})

onBeforeUnmount(() => {
  clearTimers()
  motionMedia?.removeEventListener?.('change', motionChangeHandler)
  if (audioContext) {
    audioContext.close().catch((error) => {
      console.error('Could not close the Christmas gift audio context.', error)
    })
  }
})
</script>

<template>
  <div class="christmas-gift-wrap">
    <button
      type="button"
      class="christmas-gift"
      :data-state="state"
      :data-animations-enabled="animationsEnabled"
      :aria-expanded="revealVisible"
      aria-controls="christmas-gift-message"
      aria-label="A Special Christmas Gift For You"
      @click="openGift"
      @mouseenter="enterGift"
      @mouseleave="leaveGift"
      @focus="enterGift"
      @blur="leaveGift"
    >
      <span class="christmas-gift-art" aria-hidden="true">
        <span class="christmas-gift-glow"></span>
        <span class="christmas-gift-box"></span>
        <span class="christmas-gift-ribbon"></span>
        <span class="christmas-gift-lid"></span>
        <span class="christmas-gift-bow">
          <i></i>
          <b></b>
        </span>
        <span class="christmas-gift-star">★</span>
        <span
          v-for="spark in sparkles"
          :key="spark.id"
          class="christmas-gift-spark"
          :style="{
            '--spark-x': spark.x,
            '--spark-y': spark.y,
            '--spark-delay': spark.delay,
          }"
        >✦</span>
        <template v-if="state === 'reveal'">
          <span
            v-for="piece in confetti"
            :key="`confetti-${piece.id}`"
            class="christmas-gift-confetti"
            :style="{
              '--confetti-x': piece.x,
              '--confetti-y': piece.y,
              '--confetti-rotation': piece.rotation,
              '--confetti-color': piece.color,
              '--confetti-delay': piece.delay,
            }"
          ></span>
        </template>
      </span>
      <span class="christmas-gift-label">A Special Christmas Gift For You</span>
    </button>

    <button
      type="button"
      class="christmas-gift-sound"
      :aria-pressed="soundEnabled"
      :aria-label="soundEnabled ? copy.disableSound : copy.enableSound"
      :title="soundEnabled ? copy.disableSound : copy.enableSound"
      :disabled="!soundSupported"
      @click.stop="toggleSound"
    >
      <span aria-hidden="true">{{ soundEnabled ? '🔊' : '🔇' }}</span>
    </button>

    <Transition name="gift-message" :css="animationsEnabled">
      <div
        v-if="revealVisible"
        id="christmas-gift-message"
        class="christmas-gift-message"
        role="status"
        aria-live="polite"
      >
        <span class="christmas-gift-message-star" aria-hidden="true">★</span>
        <h3>{{ copy.title }}</h3>
        <p>{{ copy.message }}</p>
        <button type="button" class="christmas-gift-reopen" @click="reopenGift">
          {{ copy.reopen }}
        </button>
      </div>
    </Transition>
    <span v-if="soundUnavailable" class="christmas-gift-sound-status" role="status">
      {{ copy.soundUnavailable }}
    </span>
  </div>
</template>

<style scoped>
.christmas-gift-wrap {
  position: relative;
  z-index: 20;
  display: inline-flex;
}

.christmas-gift {
  position: relative;
  display: inline-flex;
  min-height: 3.9rem;
  align-items: center;
  gap: 0.65rem;
  overflow: visible;
  border: 1px solid rgb(255 216 135 / 35%);
  border-radius: 0.9rem;
  padding: 0.5rem 0.8rem;
  background: rgb(43 32 30 / 86%);
  color: #fff4d2;
  cursor: pointer;
  transition:
    border-color 250ms ease,
    background-color 250ms ease,
    transform 250ms ease,
    box-shadow 250ms ease;
}

.christmas-gift:hover,
.christmas-gift[data-state='hover'] {
  transform: scale(1.035);
  border-color: rgb(255 216 135 / 85%);
  background: rgb(60 40 34 / 94%);
  box-shadow:
    0 0 1.1rem rgb(255 198 88 / 35%),
    0 0 2.4rem rgb(255 184 75 / 22%);
}

.christmas-gift:focus-visible,
.christmas-gift-sound:focus-visible,
.christmas-gift-reopen:focus-visible {
  outline: 2px solid #fff3cc;
  outline-offset: 3px;
}

.christmas-gift[data-state='idle'] .christmas-gift-art {
  animation: gift-float 3.5s ease-in-out infinite;
}

.christmas-gift[data-state='opening'] .christmas-gift-art {
  animation: gift-3d-pop 700ms cubic-bezier(0.18, 0.8, 0.25, 1) both;
}

.christmas-gift[data-state='hover'] .christmas-gift-bow {
  animation: gift-bow-glint 1s ease-in-out infinite alternate;
}

.christmas-gift[data-animations-enabled='false'],
.christmas-gift[data-animations-enabled='false'] * {
  transition: none;
}

.christmas-gift-art {
  position: relative;
  z-index: 1;
  display: block;
  flex: 0 0 2rem;
  width: 2rem;
  height: 2.2rem;
  transform-style: preserve-3d;
}

.christmas-gift-box {
  position: absolute;
  z-index: 1;
  right: 3px;
  bottom: 1px;
  left: 3px;
  height: 1.2rem;
  border: 1px solid #ffdb8f;
  border-radius: 3px;
  background: linear-gradient(135deg, #ed5363, #a9223d);
  box-shadow: 0 0 10px rgb(255 115 99 / 30%);
}

.christmas-gift-ribbon {
  position: absolute;
  z-index: 2;
  top: 0.55rem;
  bottom: 1px;
  left: 50%;
  width: 0.28rem;
  background: #ffe293;
  transform: translateX(-50%);
}

.christmas-gift-lid {
  position: absolute;
  z-index: 4;
  top: 0.48rem;
  left: 1px;
  width: 1.9rem;
  height: 0.42rem;
  border: 1px solid #ffe6a3;
  border-radius: 3px;
  background: #ff6a70;
  transform-origin: 12% 100%;
  transform-style: preserve-3d;
}

.christmas-gift-bow {
  position: absolute;
  z-index: 5;
  top: 0.08rem;
  left: 50%;
  width: 1.05rem;
  height: 0.48rem;
  transform: translateX(-50%);
}

.christmas-gift-bow i,
.christmas-gift-bow b {
  position: absolute;
  top: 0;
  width: 0.52rem;
  height: 0.36rem;
  border: 2px solid #ffe6a3;
  border-radius: 75% 75% 35% 75%;
  box-shadow: 0 0 7px rgb(255 218 129 / 60%);
}

.christmas-gift-bow i {
  left: 0;
  transform: rotate(30deg);
}

.christmas-gift-bow b {
  right: 0;
  transform: rotate(60deg) scaleX(-1);
}

.christmas-gift-glow {
  position: absolute;
  z-index: 0;
  top: 60%;
  left: 50%;
  width: 2.6rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(255 228 142 / 88%), rgb(255 183 48 / 25%) 42%, transparent 72%);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.1);
}

.christmas-gift[data-state='opening'] .christmas-gift-ribbon {
  animation: gift-ribbon-release 400ms ease-out forwards;
}

.christmas-gift[data-state='opening'] .christmas-gift-bow {
  animation: gift-bow-release 400ms ease-out forwards;
}

.christmas-gift[data-state='opening'] .christmas-gift-lid {
  animation: gift-lid-open 700ms cubic-bezier(0.2, 0.8, 0.3, 1) forwards;
}

.christmas-gift[data-state='opening'] .christmas-gift-glow {
  animation: gift-golden-burst 900ms ease-out forwards;
}

.christmas-gift[data-state='reveal'] .christmas-gift-glow {
  animation: gift-golden-burst 900ms ease-out forwards;
}

.christmas-gift[data-state='reveal'] .christmas-gift-ribbon,
.christmas-gift[data-state='opened'] .christmas-gift-ribbon {
  opacity: 0;
  transform: translate(-50%, 0.5rem) rotate(-35deg) scaleY(0.4);
}

.christmas-gift[data-state='reveal'] .christmas-gift-bow,
.christmas-gift[data-state='opened'] .christmas-gift-bow {
  opacity: 0;
  transform: translate(-50%, -0.75rem) rotate(-18deg);
}

.christmas-gift[data-state='reveal'] .christmas-gift-lid,
.christmas-gift[data-state='opened'] .christmas-gift-lid {
  transform: perspective(260px) rotateX(-120deg) translateZ(5px);
}

.christmas-gift[data-state='reveal'] .christmas-gift-glow,
.christmas-gift[data-state='opened'] .christmas-gift-glow {
  opacity: 0.8;
  transform: translate(-50%, -50%) scale(1);
}

.christmas-gift-star {
  position: absolute;
  z-index: 6;
  top: -0.9rem;
  left: 50%;
  color: #fff1ad;
  font-size: 1.8rem;
  line-height: 1;
  opacity: 0;
  text-shadow:
    0 0 0.5rem #fff4b1,
    0 0 1.4rem #ffc43d;
  pointer-events: none;
  transform: translate(-50%, 0.8rem) scale(0.25);
}

.christmas-gift[data-state='reveal'] .christmas-gift-star {
  animation: gift-star-reveal 900ms cubic-bezier(0.16, 0.8, 0.3, 1) forwards;
}

.christmas-gift[data-state='opened'] .christmas-gift-star {
  opacity: 1;
  transform: translate(-50%, -0.5rem) scale(1);
}

.christmas-gift-spark {
  position: absolute;
  z-index: 7;
  top: 50%;
  left: 50%;
  color: #ffe294;
  font-size: 0.8rem;
  line-height: 1;
  opacity: 0;
  text-shadow: 0 0 8px #ffc857;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.3);
}

.christmas-gift[data-state='reveal'] .christmas-gift-spark,
.christmas-gift[data-state='opened'] .christmas-gift-spark {
  animation: gift-spark-burst 720ms ease-out var(--spark-delay) both;
}

.christmas-gift-confetti {
  position: absolute;
  z-index: 8;
  top: 50%;
  left: 50%;
  width: 0.3rem;
  height: 0.5rem;
  border-radius: 2px;
  background: var(--confetti-color);
  box-shadow: 0 0 0.4rem var(--confetti-color);
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.3);
}

.christmas-gift[data-state='reveal'] .christmas-gift-confetti {
  animation: gift-confetti-burst 1.6s ease-out var(--confetti-delay) both;
}

.christmas-gift-label {
  max-width: 11.5rem;
  color: #fff4d2;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: left;
}

.christmas-gift-sound {
  position: absolute;
  z-index: 5;
  top: -0.45rem;
  right: -0.45rem;
  display: grid;
  width: 1.75rem;
  height: 1.75rem;
  place-items: center;
  border: 1px solid rgb(255 226 161 / 48%);
  border-radius: 50%;
  background: #10233c;
  color: #ffe6a3;
  font-size: 0.78rem;
  cursor: pointer;
  transition:
    transform 200ms ease,
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.christmas-gift-sound:hover:not(:disabled) {
  transform: scale(1.08);
  border-color: #ffe6a3;
  box-shadow: 0 0 0.8rem rgb(255 207 104 / 45%);
}

.christmas-gift-sound:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.christmas-gift-message {
  position: absolute;
  z-index: 30;
  bottom: calc(100% + 0.75rem);
  left: 50%;
  width: min(18rem, calc(100vw - 2rem));
  max-height: min(42vh, 20rem);
  overflow-y: auto;
  padding: 1rem 1.15rem 0.95rem;
  border: 1px solid rgb(255 222 157 / 48%);
  border-radius: 1rem;
  background:
    radial-gradient(circle at 50% 0, rgb(255 206 103 / 18%), transparent 58%),
    rgb(7 20 42 / 94%);
  box-shadow:
    0 1rem 2.4rem rgb(0 0 0 / 38%),
    0 0 1.8rem rgb(255 202 86 / 16%);
  color: #fff5d8;
  text-align: center;
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transform: translateX(-50%);
  transform-origin: top center;
}

.gift-message-enter-active {
  transition:
    opacity 800ms cubic-bezier(0.16, 0.8, 0.3, 1),
    transform 800ms cubic-bezier(0.16, 0.8, 0.3, 1);
}

.gift-message-leave-active {
  transition:
    opacity 350ms ease,
    transform 350ms ease;
}

.gift-message-enter-from,
.gift-message-leave-to {
  opacity: 0;
  transform: perspective(700px) translate(-50%, 0.8rem) rotateX(-18deg) scale(0.82);
}

.christmas-gift-message-star {
  display: block;
  color: #ffe293;
  font-size: 2rem;
  line-height: 1;
  text-shadow:
    0 0 0.65rem #fff2a8,
    0 0 1.5rem #ffc344;
}

.christmas-gift-message h3 {
  margin: 0.35rem 0 0.25rem;
  color: #fff0bd;
  font-size: 1rem;
  font-weight: 800;
}

.christmas-gift-message p {
  margin: 0 auto 0.85rem;
  color: #d7e3f2;
  font-size: 0.78rem;
  line-height: 1.5;
}

.christmas-gift-reopen {
  border: 1px solid rgb(255 222 157 / 45%);
  border-radius: 999px;
  padding: 0.4rem 0.8rem;
  background: rgb(255 218 134 / 10%);
  color: #ffe7b0;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 180ms ease,
    transform 180ms ease;
}

.christmas-gift-reopen:hover {
  transform: translateY(-1px);
  background: rgb(255 218 134 / 20%);
}

.christmas-gift-sound-status {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 50%;
  width: max-content;
  max-width: calc(100vw - 2rem);
  color: #ffd8a1;
  font-size: 0.68rem;
  transform: translateX(-50%);
}

@keyframes gift-float {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-4px);
  }
}

@keyframes gift-3d-pop {
  0% {
    transform:
      perspective(600px)
      translateY(0)
      translateZ(0)
      rotateX(0)
      rotateY(0)
      scale(1);
  }

  38% {
    transform:
      perspective(600px)
      translateY(-0.65rem)
      translateZ(1.8rem)
      rotateX(-16deg)
      rotateY(12deg)
      scale(1.3);
  }

  72% {
    transform:
      perspective(600px)
      translateY(-0.2rem)
      translateZ(0.6rem)
      rotateX(7deg)
      rotateY(-6deg)
      scale(1.12);
  }

  100% {
    transform:
      perspective(600px)
      translateY(0)
      translateZ(0)
      rotateX(0)
      rotateY(0)
      scale(1);
  }
}

@keyframes gift-bow-glint {
  to {
    filter: drop-shadow(0 0 7px #ffe293);
    transform: translateX(-50%) scale(1.08);
  }
}

@keyframes gift-ribbon-release {
  to {
    opacity: 0;
    transform: translate(-50%, 0.5rem) rotate(-35deg) scaleY(0.4);
  }
}

@keyframes gift-bow-release {
  to {
    opacity: 0;
    transform: translate(-50%, -0.75rem) rotate(-18deg);
  }
}

@keyframes gift-lid-open {
  to {
    transform: perspective(260px) rotateX(-120deg) translateZ(5px);
  }
}

@keyframes gift-golden-burst {
  20% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.5);
  }

  100% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.35);
  }
}

@keyframes gift-star-reveal {
  0% {
    opacity: 0;
    transform: translate(-50%, 0.8rem) scale(0.25) rotate(-30deg);
  }

  45% {
    opacity: 1;
    transform: translate(-50%, -1.7rem) scale(1.25) rotate(12deg);
  }

  100% {
    opacity: 1;
    transform: translate(-50%, -0.5rem) scale(1) rotate(0);
  }
}

@keyframes gift-spark-burst {
  to {
    opacity: 0;
    transform: translate(
        calc(-50% + var(--spark-x)),
        calc(-50% + var(--spark-y))
      )
      scale(1.1);
  }
}

@keyframes gift-confetti-burst {
  15% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: translate(
        calc(-50% + var(--confetti-x)),
        calc(-50% + var(--confetti-y))
      )
      rotate(var(--confetti-rotation))
      scale(0.45);
  }
}

@media (prefers-reduced-motion: reduce) {
  .christmas-gift,
  .christmas-gift *,
  .christmas-gift-sound,
  .christmas-gift-reopen,
  .christmas-gift-message,
  .gift-message-enter-active,
  .gift-message-leave-active {
    animation: none !important;
    transition: none !important;
  }

  .christmas-gift[data-state='idle'] .christmas-gift-art {
    transform: none;
  }

  .christmas-gift[data-state='reveal'] .christmas-gift-star,
  .christmas-gift[data-state='opened'] .christmas-gift-star {
    opacity: 1;
    transform: translate(-50%, -0.5rem) scale(1);
  }

  .christmas-gift[data-state='reveal'] .christmas-gift-confetti {
    opacity: 0;
  }

  .christmas-gift-message {
    opacity: 1;
    transform: translateX(-50%);
  }
}
</style>
