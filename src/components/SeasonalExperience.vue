<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { usePreferencesStore } from '@/stores/preferences'

const props = defineProps({
  santaFlybyState: {
    type: String,
    default: 'idle',
  },
})
const preferences = usePreferencesStore()
const theme = computed(() => preferences.seasonalTheme || 'default')
const introVisible = ref(false)
const christmasDeliveryStarted = ref(false)
const introKey = ref(0)
const cursorParticleCount = 32
const cursorParticles = ref([])
const christmasWords = ['HAPPY', 'CHRISTMAS']
const christmasLetterColors = ['#fff3b0', '#ff6b75', '#9af0c1', '#8ee7ff', '#ffd166', '#ff9ccf']
let lastPointerAt = 0
let lastChristmasBurstAt = performance.now()
let cursorParticleIndex = 0
let christmasCursorTrailIndex = 0
let pointerFrame = null
let pendingPointer = null
let introTimer
let mediaQuery
let onMotionChange
const reducedMotion = ref(false)

const themeCopy = {
  christmas: { icon: '🎄', title: 'A Magical Christmas', subtitle: 'Santa is flying through a snowy night', particle: '✦', burst: ['✦', '★', '✧'] },
  newyear: { icon: '🎆', title: 'Welcome 2027', subtitle: 'A new chapter begins beneath the fireworks', particle: '✦', burst: ['✦', '✨', '★'] },
  valentines: { icon: '❤️', title: 'Made with Love', subtitle: 'Let every little moment bloom', particle: '♥', burst: ['♥', '♡', '💗'] },
  halloween: { icon: '🎃', title: 'Enter the Night', subtitle: 'Little ghosts are out to play', particle: '👻', burst: ['👻', '✧', '🎃'] },
  spring: { icon: '🌸', title: '春 · Haru · Spring', subtitle: 'A quiet Japanese garden in full bloom', particle: '🌸', burst: ['🌸', '🌺', '✿'] },
  default: { icon: '💻', title: 'Welcome to ThienWeb', subtitle: 'Explore a world of creativity', particle: '✧', burst: ['✧', '◇', '✦'] },
}
const activeCopy = computed(() => themeCopy[theme.value] || themeCopy.default)
const heartPoints = Array.from({ length: 18 }, (_, i) => ({ id: i, x: `${Math.cos((i / 18) * Math.PI * 2) * 23}vw`, y: `${Math.sin((i / 18) * Math.PI * 2) * 18}vh` }))
const introDecor = computed(() => {
  const count = theme.value === 'newyear' ? 34 : theme.value === 'christmas' ? 48 : 22
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    symbol:
      theme.value === 'christmas'
        ? i % 6 === 5
          ? '✦'
          : ['❄', '❅', '❆'][i % 3]
        : theme.value === 'newyear'
          ? ['✦', '•', '★'][i % 3]
          : theme.value === 'valentines'
            ? '♥'
            : theme.value === 'halloween'
              ? '🎃'
              : theme.value === 'spring'
                ? ['🌸', '✿', '🌺'][i % 3]
                : '◇',
    left: `${(i * 47 + 9) % 96}%`,
    delay: `${(i % 9) * -0.32}s`,
    duration: `${2.8 + (i % 6) * 0.45}s`,
  }))
})

function canAnimate() {
  return preferences.motionEnabled && preferences.performanceMode !== 'off' && !reducedMotion.value
}
function pushParticle(x, y, symbol, burst = false, index = 0, count = 1) {
  const element = cursorParticles.value[cursorParticleIndex]
  cursorParticleIndex = (cursorParticleIndex + 1) % cursorParticleCount
  if (!element) return

  const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35
  const distance = 26 + Math.random() * 44
  element.classList.remove('is-active', 'is-burst')
  element.textContent = symbol
  element.style.left = `${x}px`
  element.style.top = `${y}px`
  const isChristmas = theme.value === 'christmas'
  const particleColor = isChristmas
    ? '#ffe1a3'
    : null
  if (particleColor) {
    element.style.setProperty('--particle-color', particleColor)
    element.style.setProperty('--particle-glow', 'rgb(255 209 102 / 86%)')
    element.style.setProperty(
      '--particle-size',
      `${burst ? 7 + Math.random() * 7 : 6 + Math.random() * 8}px`,
    )
    element.style.setProperty('--particle-opacity', `${0.65 + Math.random() * 0.35}`)
  } else {
    element.style.removeProperty('--particle-color')
    element.style.removeProperty('--particle-glow')
    element.style.removeProperty('--particle-size')
    element.style.removeProperty('--particle-opacity')
  }
  element.style.setProperty('--drift-x', `${Math.cos(angle) * distance}px`)
  element.style.setProperty('--drift-y', `${Math.sin(angle) * distance + (burst ? 0 : 28)}px`)
  element.style.setProperty('--rotation', `${Math.round(Math.random() * 90 - 45)}deg`)
  void element.offsetWidth
  element.classList.add('is-active')
  if (burst) element.classList.add('is-burst')
}
function pushParticles(x, y, burst = false) {
  if (!canAnimate()) return
  const now = performance.now()
  const christmasBurst =
    !burst && theme.value === 'christmas' && now - lastChristmasBurstAt >= 2200
  if (christmasBurst) lastChristmasBurstAt = now
  const shouldBurst = burst || christmasBurst
  const symbols = shouldBurst
    ? activeCopy.value.burst
    : theme.value === 'christmas'
      ? [['✦', '✧', '★'][christmasCursorTrailIndex++ % 3]]
      : [activeCopy.value.particle]
  const count = burst ? 8 : christmasBurst ? 3 : 1
  for (let i = 0; i < count; i++) {
    pushParticle(x, y, symbols[i % symbols.length], shouldBurst, i, count)
  }
}
function updateCursorTrail() {
  pointerFrame = null
  if (!pendingPointer || !canAnimate()) return
  const { x, y } = pendingPointer
  pendingPointer = null
  const now = performance.now()
  if (now - lastPointerAt < 40) return
  lastPointerAt = now
  pushParticles(x, y)
}
function addParticle(event) {
  if (event.pointerType === 'touch' || !canAnimate()) return
  pendingPointer = { x: event.clientX, y: event.clientY }
  if (pointerFrame === null) pointerFrame = window.requestAnimationFrame(updateCursorTrail)
}
function burstOnClick(event) {
  if (
    event.pointerType !== 'touch' &&
    event.target instanceof Element &&
    event.target.closest('button, a, [role="button"]')
  ) {
    pushParticles(event.clientX, event.clientY, true)
  }
}
function releaseCursorParticle(event) {
  if (event.target instanceof HTMLElement && event.target.classList.contains('seasonal-cursor-particle')) {
    event.target.classList.remove('is-active', 'is-burst')
  }
}
function startIntro() {
  window.clearTimeout(introTimer)
  if (!canAnimate()) {
    introVisible.value = false
    return
  }
  introVisible.value = true
  introKey.value += 1
  const duration = theme.value === 'christmas' ? 4800 : theme.value === 'halloween' ? 3100 : 2800
  introTimer = window.setTimeout(() => { introVisible.value = false }, duration)
}
function skipIntro() { window.clearTimeout(introTimer); introVisible.value = false }
function onThemeChange() {
  christmasDeliveryStarted.value = false
  startIntro()
}
watch(theme, onThemeChange)
watch(
  () => props.santaFlybyState,
  (state) => {
    if (
      theme.value === 'christmas' &&
      (state === 'starting' || state === 'playing' || state === 'fallback')
    ) {
      christmasDeliveryStarted.value = true
    }
  },
)
watch(() => preferences.motionEnabled, (enabled) => {
  if (!enabled) skipIntro()
})
onMounted(() => {
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mediaQuery.matches
  onMotionChange = (event) => {
    reducedMotion.value = event.matches
    if (event.matches) skipIntro()
  }
  mediaQuery.addEventListener?.('change', onMotionChange)
  window.addEventListener('pointermove', addParticle, { passive: true })
  window.addEventListener('pointerdown', burstOnClick, { passive: true })
  startIntro()
})
onBeforeUnmount(() => {
  window.clearTimeout(introTimer)
  if (pointerFrame !== null) window.cancelAnimationFrame(pointerFrame)
  window.removeEventListener('pointermove', addParticle)
  window.removeEventListener('pointerdown', burstOnClick)
  mediaQuery?.removeEventListener?.('change', onMotionChange)
})
</script>

<template>
  <div class="seasonal-experience" :data-theme="theme" aria-live="off">
    <div class="seasonal-cursor-layer" aria-hidden="true" @animationend="releaseCursorParticle">
      <span
        v-for="index in cursorParticleCount"
        :key="index"
        ref="cursorParticles"
        class="seasonal-cursor-particle"
      ></span>
    </div>

    <Transition name="season-intro">
      <div v-if="introVisible" :key="introKey" class="seasonal-intro" :class="`intro-${theme}`" aria-label="Seasonal introduction">
        <div class="intro-backdrop-shape"></div>
        <div class="intro-particles" aria-hidden="true">
          <span v-for="item in introDecor" :key="item.id" :style="{ left: item.left, animationDelay: item.delay, animationDuration: item.duration }">{{ item.symbol }}</span>
        </div>
        <div v-if="theme === 'newyear'" class="intro-year" aria-hidden="true">2027</div>
        <div v-if="theme === 'halloween'" class="intro-pumpkins" aria-hidden="true"><span v-for="n in 5" :key="n" :style="{ '--n': n }">🎃</span></div>
        <div v-if="theme === 'valentines'" class="intro-heart-formation" aria-hidden="true"><span v-for="point in heartPoints" :key="point.id" :style="{ '--x': point.x, '--y': point.y, '--n': point.id }">♥</span></div>
        <div v-if="theme === 'spring'" class="intro-japan-scene" aria-hidden="true"><span class="japan-mount"></span><span class="japan-pagoda">🏯</span><span class="japan-torii">⛩️</span></div>
        <div class="seasonal-intro-content">
          <span class="seasonal-intro-icon">{{ activeCopy.icon }}</span>
          <p class="seasonal-intro-kicker">THIENWEB · SEASONAL EXPERIENCE</p>
          <div v-if="theme === 'christmas'" class="intro-christmas-wordmark" aria-label="Happy Christmas">
            <p
              v-for="(word, rowIndex) in christmasWords"
              :key="word"
              class="intro-christmas-word"
            >
              <span
                v-for="(letter, letterIndex) in word"
                :key="`${word}-${letterIndex}`"
                :style="{
                  animationDelay: `${(letterIndex + (rowIndex === 1 ? christmasWords[0].length + 1 : 0)) * 220}ms`,
                  '--letter-color': christmasLetterColors[
                    (letterIndex + rowIndex * (christmasWords[0].length + 1)) %
                      christmasLetterColors.length
                  ],
                }"
                :class="{ 'is-delivering': christmasDeliveryStarted }"
                aria-hidden="true"
                >{{ letter }}</span
              >
            </p>
          </div>
          <h2 v-else>{{ activeCopy.title }}</h2>
          <p class="seasonal-intro-subtitle">{{ activeCopy.subtitle }}</p>
          <button type="button" class="seasonal-intro-skip" @click="skipIntro">Explore website <X :size="13" /></button>
        </div>
      </div>
    </Transition>

  </div>
</template>

<style>
.seasonal-experience{position:fixed;inset:0;z-index:40;pointer-events:none;--fx:#8bdcff;--fx-soft:#8bdcff66}
.seasonal-experience[data-theme="christmas"]{--fx:#d9f5ff;--fx-soft:#b8eaff88}
.seasonal-experience[data-theme="newyear"]{--fx:#ffd166;--fx-soft:#ffd16688}
.seasonal-experience[data-theme="valentines"]{--fx:#ff79b7;--fx-soft:#ff79b788}
.seasonal-experience[data-theme="halloween"]{--fx:#b58aff;--fx-soft:#b58aff88}
.seasonal-experience[data-theme="spring"]{--fx:#ffb8d4;--fx-soft:#ffb8d488}
.seasonal-cursor-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.seasonal-cursor-particle{position:absolute;opacity:0;color:var(--particle-color,var(--fx));font-size:var(--particle-size,15px);line-height:1;text-shadow:0 0 12px var(--particle-glow,var(--fx));user-select:none;pointer-events:none}
.seasonal-cursor-particle.is-active{will-change:transform,opacity;animation:cursor-season-fade .9s ease-out forwards}
.seasonal-cursor-particle.is-active.is-burst{font-size:var(--particle-size,18px);animation:cursor-season-burst 850ms cubic-bezier(.16,.8,.3,1) forwards}
@keyframes cursor-season-fade{0%{opacity:0;transform:translate3d(0,0,0) scale(.45)}18%{opacity:1;transform:translate3d(0,0,0) scale(1.05)}100%{opacity:0;transform:translate3d(var(--drift-x),var(--drift-y),0) rotate(var(--rotation)) scale(.35)}}
@keyframes cursor-season-burst{0%{opacity:0;transform:translate3d(0,0,0) scale(.2) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate3d(var(--drift-x),var(--drift-y),0) scale(.25) rotate(var(--rotation))}}
.seasonal-experience[data-theme="christmas"] .seasonal-cursor-particle.is-active:not(.is-burst){color:#ffe1a3;animation:cursor-season-christmas-sparkle .95s ease-out forwards}
.seasonal-experience[data-theme="newyear"] .seasonal-cursor-particle.is-active:not(.is-burst){color:#ffd166;animation:cursor-season-sparkle .85s ease-out forwards}
.seasonal-experience[data-theme="valentines"] .seasonal-cursor-particle.is-active:not(.is-burst){color:#ff83b7;animation:cursor-season-heart .95s ease-out forwards}
.seasonal-experience[data-theme="halloween"] .seasonal-cursor-particle.is-active:not(.is-burst){color:#c3a0ff;animation:cursor-season-ghost 1s ease-out forwards}
.seasonal-experience[data-theme="spring"] .seasonal-cursor-particle.is-active:not(.is-burst){color:#ffd1e1;animation:cursor-season-petal 1.1s ease-out forwards}
@keyframes cursor-season-snow{0%{opacity:0;transform:translate3d(0,0,0) scale(.45)}12%,28%{opacity:1}100%{opacity:0;transform:translate3d(var(--drift-x),72px,0) rotate(100deg) scale(.45)}}
@keyframes cursor-season-christmas-sparkle{0%{opacity:0;transform:translate3d(0,0,0) scale(.25) rotate(0)}22%{opacity:var(--particle-opacity,.9);transform:translate3d(0,0,0) scale(1.05)}100%{opacity:0;transform:translate3d(var(--drift-x),-30px,0) rotate(var(--rotation)) scale(.25)}}
@keyframes cursor-season-sparkle{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.2)}100%{opacity:0;transform:translate3d(var(--drift-x),-28px,0) rotate(90deg) scale(.25)}}
@keyframes cursor-season-heart{20%{opacity:1}100%{opacity:0;transform:translate3d(var(--drift-x),-30px,0) rotate(var(--rotation)) scale(.45)}}
@keyframes cursor-season-ghost{15%{opacity:.9}100%{opacity:0;transform:translate3d(var(--drift-x),-22px,0) rotate(var(--rotation)) scale(.5)}}
@keyframes cursor-season-petal{15%{opacity:1}100%{opacity:0;transform:translate3d(var(--drift-x),40px,0) rotate(150deg) scale(.5)}}
.seasonal-intro{position:fixed;inset:0;z-index:55;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at center,rgba(16,46,84,.58),rgba(2,8,23,.68) 76%);pointer-events:none}
.seasonal-intro-content{position:relative;z-index:8;text-align:center;padding:24px;pointer-events:none;animation:intro-content-in .8s cubic-bezier(.2,.8,.2,1) both}
.seasonal-intro-icon{display:block;font-size:clamp(48px,8vw,86px);filter:drop-shadow(0 0 24px var(--fx));animation:intro-icon-float 2.2s ease-in-out infinite}
.seasonal-intro-kicker{margin:18px 0 10px;color:var(--fx);font-size:10px;letter-spacing:.28em;font-weight:800}
.seasonal-intro h2{margin:0;color:#fff;font-size:clamp(27px,5vw,54px);font-weight:850;letter-spacing:-.045em;text-shadow:0 0 30px var(--fx-soft)}
.intro-christmas-wordmark{display:grid;justify-items:center;margin:0 0 10px;color:#fff4d2;text-shadow:0 0 18px #f6c75f,0 3px 14px #061331}
.intro-christmas-word{display:flex;justify-content:center;gap:.035em;margin:0;font-size:clamp(32px,7vw,72px);font-weight:950;line-height:.98;letter-spacing:.035em}
.intro-christmas-word span{display:inline-block;opacity:0;color:var(--letter-color);text-shadow:0 0 16px color-mix(in srgb,var(--letter-color) 70%,transparent),0 3px 12px #061331}
.intro-christmas-word span.is-delivering{animation:christmas-letter-drop 980ms cubic-bezier(.16,.88,.25,1.1) forwards}
@keyframes christmas-letter-drop{0%{opacity:0;transform:translate3d(0,-65vh,0) rotate(-8deg)}65%{opacity:1;transform:translate3d(0,7px,0) rotate(2deg)}82%{transform:translate3d(0,-2px,0) rotate(-1deg)}100%{opacity:1;transform:translate3d(0,0,0) rotate(0)}}
.seasonal-intro-subtitle{margin:10px 0 22px;color:#d8e3f2;font-size:14px;letter-spacing:.04em}
.seasonal-intro-skip{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--fx-soft);border-radius:999px;padding:9px 15px;color:#fff;background:#ffffff0c;font-size:12px;pointer-events:auto;cursor:pointer;transition:background .2s,transform .2s}
.seasonal-intro-skip:hover{background:var(--fx-soft);transform:translateY(-2px)}
.intro-particles{position:absolute;inset:0;z-index:2;overflow:hidden}.intro-particles span{position:absolute;top:-12%;color:var(--fx);font-size:clamp(15px,2vw,28px);text-shadow:0 0 18px var(--fx);animation:intro-fall 4.5s linear infinite}
@keyframes intro-fall{to{transform:translate3d(45px,120vh,0) rotate(320deg);opacity:.1}}
.intro-christmas{background:radial-gradient(ellipse at 50% 78%,rgba(23,79,121,.58),rgba(7,26,56,.68) 58%,rgba(2,8,23,.78))}.intro-christmas .intro-backdrop-shape{position:absolute;inset:auto 0 0;height:30%;background:linear-gradient(#e7f7ff,#7da9c9);clip-path:polygon(0 45%,18% 8%,34% 50%,52% 0,72% 46%,88% 12%,100% 42%,100% 100%,0 100%);opacity:.42}
.intro-christmas .intro-particles span{font-size:clamp(12px,1.35vw,19px);color:#f4fcff;text-shadow:0 0 8px #dff7ff99}.intro-christmas .intro-particles span:nth-child(6n){color:#ffe6a3;text-shadow:0 0 12px #ffd36b}
.intro-newyear{background:radial-gradient(ellipse at 50% 55%,rgba(68,33,94,.58),rgba(16,13,52,.68) 58%,rgba(3,8,23,.78))}.intro-year{position:absolute;top:12%;left:0;right:0;text-align:center;font-size:clamp(76px,19vw,220px);font-weight:950;letter-spacing:-.08em;color:#ffd77c;background:linear-gradient(#fff4c2,#ffb52e 55%,#a94d12);background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 35px #ffb42c88);animation:year-reveal 1.6s cubic-bezier(.15,.8,.2,1) both}@keyframes year-reveal{from{opacity:0;transform:translateY(60px) scale(.7);filter:blur(16px)}to{opacity:1;transform:translateY(0) scale(1);filter:drop-shadow(0 0 35px #ffb42c88)}}
.intro-newyear .intro-particles span{animation:intro-firework 2.4s ease-out infinite}.intro-newyear .intro-particles span:nth-child(3n){color:#ff77ce}.intro-newyear .intro-particles span:nth-child(3n+1){color:#7be7ff}@keyframes intro-firework{0%{opacity:0;transform:translateY(30vh) scale(.1)}35%{opacity:1;transform:translateY(0) scale(1.8)}100%{opacity:0;transform:translateY(-50px) scale(.2)}}
.intro-valentines{background:radial-gradient(ellipse at center,rgba(168,46,104,.58),rgba(75,18,62,.68) 58%,rgba(22,10,40,.78))}.intro-heart-formation{position:absolute;inset:0;display:grid;place-items:center;z-index:3}.intro-heart-formation span{position:absolute;left:50%;top:50%;color:#ff9bc8;font-size:clamp(16px,2.4vw,30px);text-shadow:0 0 20px #ff4d9d;animation:heart-form 2.1s cubic-bezier(.2,.8,.2,1) both;--t:calc(var(--n)*20deg);--x:calc(cos(var(--t))*min(23vw,260px));--y:calc(sin(var(--t))*min(19vh,170px))}.intro-heart-formation span:nth-child(odd){color:#ff477f;animation-delay:.08s}@keyframes heart-form{0%{opacity:0;transform:translate(calc(-50% + (var(--n) - 9)*34px),calc(-50% + 40vh)) scale(.2)}65%{opacity:1}100%{opacity:.9;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.2)}}
.intro-halloween{background:radial-gradient(ellipse at 50% 22%,rgba(66,64,107,.58),rgba(23,19,46,.68) 48%,rgba(7,8,23,.78))}.intro-pumpkins{position:absolute;inset:0;z-index:4;pointer-events:none}.intro-pumpkins span{position:absolute;left:calc(var(--n)*17% - 5%);top:-18%;font-size:clamp(38px,7vw,86px);filter:drop-shadow(0 0 18px #ff8a2b);animation:pumpkin-drop 2.8s cubic-bezier(.45,.02,.7,.95) both;animation-delay:calc(var(--n)*.13s)}@keyframes pumpkin-drop{0%{transform:translateY(-20vh) rotate(-35deg);opacity:0}55%{opacity:1}82%{transform:translateY(72vh) rotate(18deg)}90%{transform:translateY(65vh) scaleY(.8)}100%{transform:translateY(69vh) rotate(0) scaleY(1);opacity:.9}}
.intro-spring{background:linear-gradient(rgba(115,184,238,.48),rgba(246,196,214,.55) 62%,rgba(248,217,213,.62))}.intro-spring .seasonal-intro h2,.intro-spring .seasonal-intro-subtitle{color:#263b55;text-shadow:none}.intro-spring .seasonal-intro-kicker{color:#9d456b}.intro-japan-scene{position:absolute;inset:0;z-index:1;overflow:hidden}.japan-mount{position:absolute;bottom:4%;left:25%;width:50%;height:43%;background:linear-gradient(160deg,#fff 0 16%,#a8c6cf 17% 45%,#638b94);clip-path:polygon(50% 0,64% 28%,75% 25%,100% 100%,0 100%,27% 29%,39% 36%);filter:drop-shadow(0 0 25px #fff)}.japan-pagoda{position:absolute;right:9%;bottom:11%;font-size:clamp(65px,12vw,145px);filter:drop-shadow(0 10px 15px #583b4655)}.japan-torii{position:absolute;left:9%;bottom:10%;font-size:clamp(55px,9vw,110px);filter:drop-shadow(0 0 12px #c54d5b)}.intro-spring .intro-particles span{color:#fff0f6;text-shadow:0 0 10px #e88fb5}
.intro-default{background:radial-gradient(ellipse at center,rgba(18,61,122,.58),rgba(7,20,47,.68) 60%,rgba(2,8,23,.78))}
@keyframes intro-content-in{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes intro-icon-float{50%{transform:translateY(-9px) rotate(4deg)}}
.season-intro-enter-active,.season-intro-leave-active{transition:opacity .55s ease}.season-intro-enter-from,.season-intro-leave-to{opacity:0}
/* Theme-aware hover bloom for all portfolio controls. */
.portfolio button,.portfolio a{position:relative;isolation:isolate;overflow:visible}
@media(hover:hover){.portfolio button:not(.seasonal-intro-skip):hover,.portfolio a:hover{filter:drop-shadow(0 0 8px var(--fx-soft,transparent))}.portfolio button:not(.seasonal-intro-skip):hover:after,.portfolio a:hover:after{content:"";position:absolute;inset:-7px;border:1px solid var(--fx-soft,rgba(255,255,255,.25));border-radius:inherit;opacity:0;pointer-events:none;animation:button-season-bloom .65s ease-out}}
@keyframes button-season-bloom{0%{opacity:.9;transform:scale(.92);box-shadow:0 0 0 0 var(--fx-soft)}100%{opacity:0;transform:scale(1.12);box-shadow:0 0 0 12px transparent}}
@media(max-width:640px){.intro-heart-formation span{font-size:15px}}
@media(prefers-reduced-motion:reduce){.seasonal-cursor-layer,.intro-particles,.intro-pumpkins,.intro-heart-formation{display:none}.seasonal-intro-icon,.seasonal-intro-content,.intro-year,.intro-christmas-word span{animation:none!important;opacity:1;transform:none}.season-intro-enter-active,.season-intro-leave-active{transition:none}}
</style>
