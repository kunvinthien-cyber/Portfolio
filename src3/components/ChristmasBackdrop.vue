<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  animated: { type: Boolean, default: true },
  quality: { type: String, default: 'full' },
  threeDimensional: { type: Boolean, default: false },
})
const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')

const snowflakes = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: (index * 37 + 8) % 100,
  delay: -((index * 1.3) % 15),
  duration: 10 + ((index * 5) % 9),
  drift: ((index * 23) % 120) - 60,
  size: 2 + (index % 3),
}))
const visibleSnowflakes = computed(() => {
  if (props.quality === 'off') return []
  return snowflakes.slice(0, props.quality === 'reduced' ? 12 : snowflakes.length)
})
const chimneyPuffs = Array.from({ length: 5 }, (_, index) => index)
const treeLights = [
  { left: 47, top: 28, color: '#ffe67d' },
  { left: 31, top: 35, color: '#ff5265' },
  { left: 62, top: 38, color: '#57dcff' },
  { left: 22, top: 46, color: '#ffcf5c' },
  { left: 48, top: 48, color: '#fb668d' },
  { left: 73, top: 51, color: '#71f4b4' },
  { left: 34, top: 57, color: '#67c9ff' },
  { left: 60, top: 61, color: '#ff5364' },
  { left: 18, top: 69, color: '#ffe67d' },
  { left: 43, top: 70, color: '#72f1ae' },
  { left: 76, top: 72, color: '#66ceff' },
  { left: 28, top: 82, color: '#ff6178' },
  { left: 56, top: 82, color: '#ffd36e' },
  { left: 70, top: 88, color: '#72f1ae' },
]

const pines = Array.from({ length: 17 }, (_, index) => ({
  id: index,
  left: `${index * 6.2 - 2}%`,
  width: `${36 + ((index * 13) % 38)}px`,
  height: `${90 + ((index * 31) % 120)}px`,
  delay: `${(index % 7) * -0.6}s`,
}))
const burstHost = ref(null)
const hoverBursts = ref([])
let lastHoveredElement = null
let burstId = 0
const burstTimers = new Set()

function handlePointerOver(event) {
  if (
    !props.animated ||
    reducedMotionMedia.matches ||
    event.pointerType === 'touch' ||
    !(event.target instanceof Element)
  ) {
    return
  }
  const target = event.target.closest(
    'button, a[href], [role="button"], .project-card, .hero-title',
  )
  if (!target || target === lastHoveredElement) return
  lastHoveredElement = target

  const bounds = target.getBoundingClientRect()
  const originX = Math.max(bounds.left, Math.min(event.clientX, bounds.right))
  const originY = Math.max(bounds.top, Math.min(event.clientY, bounds.bottom))
  const burst = {
    id: ++burstId,
    x: originX,
    y: originY,
    particles: Array.from({ length: props.quality === 'reduced' ? 5 : 9 }, (_, index) => {
      const angle = (Math.PI * 2 * index) / (props.quality === 'reduced' ? 5 : 9)
      const distance = 20 + ((index * 13) % 25)
      return {
        id: index,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 8,
        size: 3 + (index % 3),
      }
    }),
  }
  hoverBursts.value.push(burst)

  const timer = window.setTimeout(() => {
    hoverBursts.value = hoverBursts.value.filter(({ id }) => id !== burst.id)
    burstTimers.delete(timer)
  }, 1250)
  burstTimers.add(timer)
}

function clearHoveredTarget(event) {
  if (
    !(event.relatedTarget instanceof Node) ||
    !lastHoveredElement?.contains(event.relatedTarget)
  ) {
    lastHoveredElement = null
  }
}

function triggerSantaFlight() {
  window.dispatchEvent(new CustomEvent('santa-gift-flight'))
}

onMounted(() => {
  window.addEventListener('pointerover', handlePointerOver, { passive: true })
  window.addEventListener('pointerout', clearHoveredTarget, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointerover', handlePointerOver)
  window.removeEventListener('pointerout', clearHoveredTarget)
  burstTimers.forEach((timer) => window.clearTimeout(timer))
  burstTimers.clear()
})
</script>

<template>
  <div
    class="winter-backdrop"
    :class="{ 'three-dimensional-village': props.threeDimensional }"
    :data-animations-enabled="props.animated"
    aria-hidden="true"
  >
    <div class="winter-aurora"></div>
    <div class="winter-moon"><i></i><b></b><span></span></div>
    <div class="winter-stars"></div>
    <div class="winter-clouds">
      <i class="winter-cloud cloud-one"></i>
      <i class="winter-cloud cloud-two"></i>
      <i class="winter-cloud cloud-three"></i>
    </div>
    <div class="winter-mountain mountain-distant"></div>
    <div class="mountain-snowcap snowcap-distant"></div>
    <div class="winter-mountain mountain-near"></div>
    <div class="mountain-snowcap snowcap-near"></div>
    <div class="winter-mist"></div>

    <div class="winter-pines">
      <i
        v-for="pine in pines"
        :key="pine.id"
        class="winter-pine"
        :style="{
          left: pine.left,
          width: pine.width,
          height: pine.height,
          animationDelay: pine.delay,
        }"
      ></i>
    </div>

    <div class="winter-cabin">
      <div class="cabin-roof"></div>
      <div class="cabin-chimney">
        <i
          v-for="puff in chimneyPuffs"
          :key="puff"
          class="chimney-smoke-puff"
          :style="{ animationDelay: `${puff * -0.84}s` }"
        ></i>
      </div>
      <div class="cabin-rooflights">
        <i v-for="light in 7" :key="light" :style="{ animationDelay: `${light * -0.21}s` }"></i>
      </div>
      <div class="cabin-wall"><i></i><i></i><i></i></div>
      <div class="cabin-door"></div>
      <div class="cabin-wreath"><i></i><b></b><span></span></div>
    </div>

    <div class="winter-tree">
      <i class="tree-star"></i>
      <i class="tree-tier tree-tier-back"></i>
      <i class="tree-tier tree-tier-middle"></i>
      <i class="tree-tier tree-tier-front"></i>
      <i class="tree-garland"></i>
      <i class="tree-trunk"></i>
      <b
        v-for="(light, index) in treeLights"
        :key="index"
        class="tree-light"
        :style="{
          left: `${light.left}%`,
          top: `${light.top}%`,
          '--bulb-color': light.color,
          animationDelay: `${(index % 7) * 0.19}s`,
        }"
      ></b>
      <b class="tree-ornament ornament-a"></b><b class="tree-ornament ornament-b"></b>
      <b class="tree-ornament ornament-c"></b>
    </div>

    <div class="winter-snowman">
      <i class="snowman-bottom"></i>
      <i class="snowman-body"></i>
      <i class="snowman-head"></i>
      <i class="snowman-hat"></i>
      <i class="snowman-scarf"></i>
      <i class="snowman-nose"></i>
      <i class="snowman-eyes"></i>
    </div>
  </div>

  <div ref="burstHost" class="winter-hover-bursts" aria-hidden="true">
    <span
      v-for="burst in hoverBursts"
      :key="burst.id"
      class="winter-hover-burst"
      :style="{
        left: `${burst.x}px`,
        top: `${burst.y}px`,
        '--burst-delay': `${burst.id % 4}ms`,
      }"
    >
      <i
        v-for="particle in burst.particles"
        :key="particle.id"
        :style="{
          '--burst-x': `${particle.x}px`,
          '--burst-y': `${particle.y}px`,
          '--burst-size': `${particle.size}px`,
        }"
      ></i>
    </span>
  </div>
  <button
    class="santa-flight-trigger"
    type="button"
    aria-label="Santa's gift flight"
    title="Send Santa flying with presents"
    @click="triggerSantaFlight"
  >
    <span aria-hidden="true">🎅</span>
    <i aria-hidden="true">✦</i>
  </button>

  <div
    class="winter-snowfall"
    :data-animations-enabled="props.animated"
    :data-three-dimensional="props.threeDimensional"
    aria-hidden="true"
  >
    <i
      v-for="flake in visibleSnowflakes"
      :key="flake.id"
      class="winter-snowflake"
      :style="{
        left: `${flake.left}%`,
        animationDelay: `${flake.delay}s`,
        animationDuration: `${flake.duration}s`,
        '--flake-drift': `${flake.drift}px`,
        '--flake-size': `${flake.size}px`,
      }"
    ></i>
  </div>
</template>

<style scoped>
.winter-backdrop {
  position: fixed;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(ellipse at 22% 78%, rgb(12 83 155 / 38%), transparent 48%),
    linear-gradient(180deg, #061331 0%, #0a2856 56%, #102d54 100%);
}

.winter-backdrop.three-dimensional-village {
  background: transparent;
}

.winter-backdrop.three-dimensional-village > .winter-aurora,
.winter-backdrop.three-dimensional-village > .winter-moon,
.winter-backdrop.three-dimensional-village > .winter-stars,
.winter-backdrop.three-dimensional-village > .winter-clouds,
.winter-backdrop.three-dimensional-village > .winter-mountain,
.winter-backdrop.three-dimensional-village > .mountain-snowcap,
.winter-backdrop.three-dimensional-village > .winter-mist,
.winter-backdrop.three-dimensional-village > .winter-pines,
.winter-backdrop.three-dimensional-village > .winter-cabin,
.winter-backdrop.three-dimensional-village > .winter-tree,
.winter-backdrop.three-dimensional-village > .winter-snowman,
.winter-snowfall[data-three-dimensional='true'] {
  display: none;
}

.winter-aurora {
  position: absolute;
  top: 5%;
  left: 17%;
  width: 68%;
  height: 45%;
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 50% 50%, rgb(35 189 231 / 21%), transparent 68%),
    radial-gradient(ellipse at 22% 55%, rgb(58 99 224 / 24%), transparent 64%);
  filter: blur(28px);
  transform: rotate(-12deg);
}

.winter-moon {
  position: absolute;
  top: 4%;
  right: 12%;
  width: clamp(7rem, 15vw, 13rem);
  aspect-ratio: 1;
  border: 1px solid rgb(255 250 227 / 72%);
  border-radius: 50%;
  background:
    radial-gradient(circle at 29% 27%, rgb(255 255 255 / 90%) 0 2%, transparent 2.5%),
    radial-gradient(circle at 67% 36%, rgb(181 194 228 / 58%) 0 7%, transparent 7.8%),
    radial-gradient(circle at 38% 70%, rgb(180 193 225 / 52%) 0 10%, transparent 10.8%),
    radial-gradient(circle at 70% 77%, rgb(255 255 255 / 60%) 0 3%, transparent 3.8%),
    radial-gradient(circle at 35% 31%, #fffef2 0%, #e8edfb 54%, #aebfe0 100%);
  box-shadow:
    0 0 1.2rem rgb(255 244 206 / 62%),
    0 0 5rem rgb(139 177 255 / 35%);
  opacity: 0.9;
}

.winter-moon i,
.winter-moon b,
.winter-moon span {
  position: absolute;
  display: block;
  border-radius: 50%;
  background: rgb(102 123 166 / 18%);
}

.winter-moon i {
  top: 22%;
  left: 19%;
  width: 17%;
  height: 12%;
}

.winter-moon b {
  top: 55%;
  left: 59%;
  width: 14%;
  height: 9%;
}

.winter-moon span {
  top: 68%;
  left: 29%;
  width: 8%;
  height: 6%;
}

.winter-stars {
  position: absolute;
  inset: 0;
  opacity: 0.78;
  background-image:
    radial-gradient(1px 1px at 12% 18%, #fff 99%, transparent),
    radial-gradient(1.5px 1.5px at 28% 11%, #c9e8ff 99%, transparent),
    radial-gradient(1px 1px at 42% 26%, #fff 99%, transparent),
    radial-gradient(1.4px 1.4px at 58% 13%, #d7edff 99%, transparent),
    radial-gradient(1px 1px at 71% 28%, #fff 99%, transparent),
    radial-gradient(1.3px 1.3px at 91% 21%, #fff 99%, transparent),
    radial-gradient(1px 1px at 83% 48%, #c9e8ff 99%, transparent),
    radial-gradient(1.3px 1.3px at 19% 46%, #fff 99%, transparent),
    radial-gradient(1px 1px at 51% 43%, #d7edff 99%, transparent);
  background-size:
    317px 283px,
    401px 367px,
    523px 419px,
    461px 331px,
    379px 487px,
    557px 391px,
    433px 521px,
    601px 449px,
    353px 577px;
}

.winter-clouds {
  position: absolute;
  inset: 12% 0 auto;
  height: 30%;
  overflow: hidden;
  opacity: 0.62;
}

.winter-cloud {
  position: absolute;
  display: block;
  width: clamp(10rem, 24vw, 23rem);
  height: clamp(1.7rem, 4vw, 3.8rem);
  border-radius: 50%;
  background:
    radial-gradient(ellipse at 28% 80%, rgb(217 235 255 / 27%), transparent 58%),
    linear-gradient(180deg, rgb(203 222 247 / 7%), rgb(209 230 255 / 19%) 58%, transparent);
  filter: blur(9px);
  animation: winter-cloud-drift 54s linear infinite;
}

.winter-cloud::before,
.winter-cloud::after {
  position: absolute;
  bottom: 30%;
  border-radius: 50%;
  background: inherit;
  content: '';
}

.winter-cloud::before {
  left: 18%;
  width: 40%;
  height: 115%;
}

.winter-cloud::after {
  right: 17%;
  width: 36%;
  height: 90%;
}

.cloud-one {
  top: 5%;
  left: -24%;
}

.cloud-two {
  top: 44%;
  left: 48%;
  transform: scale(0.7);
  animation-delay: -25s;
}

.cloud-three {
  top: 67%;
  left: 105%;
  transform: scale(0.55);
  animation-delay: -43s;
}

.winter-mountain {
  position: absolute;
  right: -8%;
  bottom: 8%;
  left: -8%;
  height: 40%;
  background: linear-gradient(
    155deg,
    #eef7ff 0 3%,
    #a9c5e1 4% 9%,
    #7898bc 10% 18%,
    #263f64 19% 62%,
    #132a4b 100%
  );
  filter: drop-shadow(0 -8px 18px rgb(172 209 255 / 13%));
}

.mountain-distant {
  z-index: 0;
  bottom: 12%;
  height: 35%;
  opacity: 0.52;
  clip-path: polygon(
    0 85%,
    12% 49%,
    21% 72%,
    34% 21%,
    48% 74%,
    63% 31%,
    78% 72%,
    88% 40%,
    100% 76%,
    100% 100%,
    0 100%
  );
}

.mountain-near {
  z-index: 2;
  height: 30%;
  background: linear-gradient(170deg, #eaf5ff 0 2%, #54769f 3% 30%, #172f53 31% 100%);
  clip-path: polygon(
    0 52%,
    14% 82%,
    27% 44%,
    41% 76%,
    57% 29%,
    71% 74%,
    85% 43%,
    100% 70%,
    100% 100%,
    0 100%
  );
}

.mountain-snowcap {
  position: absolute;
  z-index: 1;
  right: -8%;
  left: -8%;
  pointer-events: none;
  background: linear-gradient(165deg, #fff 0%, #e8f4ff 46%, #b8d2eb 100%);
  filter: drop-shadow(0 1px 5px rgb(235 247 255 / 68%));
}

.snowcap-distant {
  bottom: 12%;
  height: 35%;
  clip-path: polygon(
    0 83%,
    12% 49%,
    18% 68%,
    21% 60%,
    34% 21%,
    46% 67%,
    50% 62%,
    63% 31%,
    75% 68%,
    78% 61%,
    88% 40%,
    100% 74%,
    100% 80%,
    88% 46%,
    78% 69%,
    75% 76%,
    63% 40%,
    50% 70%,
    46% 75%,
    34% 30%,
    21% 68%,
    18% 75%,
    12% 58%,
    0 90%
  );
  opacity: 0.88;
}

.snowcap-near {
  z-index: 3;
  bottom: 8%;
  height: 30%;
  clip-path: polygon(
    0 52%,
    14% 82%,
    27% 44%,
    41% 76%,
    57% 29%,
    71% 74%,
    85% 43%,
    100% 70%,
    100% 77%,
    85% 51%,
    71% 82%,
    57% 39%,
    41% 84%,
    27% 54%,
    14% 90%,
    0 61%
  );
  opacity: 0.72;
}

.winter-mist {
  position: absolute;
  z-index: 2;
  right: -10%;
  bottom: 18%;
  left: -10%;
  height: 11%;
  background: linear-gradient(180deg, transparent, rgb(224 242 255 / 19%), transparent);
  filter: blur(12px);
  animation: winter-mist-drift 18s ease-in-out infinite alternate;
}

.winter-pines {
  position: absolute;
  z-index: 4;
  right: 0;
  bottom: 7%;
  left: 0;
  height: 36%;
}

.winter-pine {
  position: absolute;
  bottom: 0;
  display: block;
  background: linear-gradient(110deg, #06192d, #123b55 56%, #0a2039);
  clip-path: polygon(
    50% 0,
    60% 19%,
    56% 19%,
    70% 39%,
    64% 39%,
    81% 62%,
    72% 62%,
    94% 88%,
    60% 88%,
    60% 100%,
    40% 100%,
    40% 88%,
    6% 88%,
    28% 62%,
    19% 62%,
    36% 39%,
    30% 39%,
    44% 19%,
    40% 19%
  );
  filter: drop-shadow(0 0 8px rgb(111 202 255 / 10%));
  opacity: 0.82;
}

.winter-cabin {
  position: absolute;
  z-index: 5;
  bottom: 10%;
  left: 45%;
  width: clamp(12rem, 28vw, 25rem);
  height: clamp(8rem, 24vh, 15rem);
  filter: drop-shadow(0 1rem 1.6rem rgb(1 8 22 / 50%));
}

.cabin-wall {
  position: absolute;
  right: 4%;
  bottom: 0;
  left: 4%;
  height: 69%;
  border: 2px solid rgb(218 233 255 / 24%);
  background: linear-gradient(135deg, #233957, #0c203c 78%);
  box-shadow: inset 0 0 2.5rem rgb(2 9 23 / 55%);
}

.cabin-wall i {
  position: absolute;
  top: 27%;
  width: 18%;
  height: 35%;
  border: 3px solid #d5e6f4;
  background:
    linear-gradient(90deg, transparent 46%, #9ab2c8 47% 53%, transparent 54%),
    linear-gradient(0deg, transparent 46%, #9ab2c8 47% 53%, transparent 54%),
    radial-gradient(circle, #ffe2a0, #e08c3d 78%);
  box-shadow:
    0 0 1rem rgb(255 174 75 / 72%),
    inset 0 0 0.6rem rgb(255 240 186 / 65%);
}

.cabin-wall i:first-child {
  left: 15%;
}

.cabin-wall i:nth-child(2) {
  right: 15%;
}

.cabin-wall i:nth-child(3) {
  top: 42%;
  left: 45%;
  width: 12%;
  height: 58%;
  border-radius: 45% 45% 0 0;
}

.cabin-roof {
  position: absolute;
  z-index: 2;
  top: 0;
  left: -4%;
  width: 108%;
  height: 43%;
  background: linear-gradient(166deg, #eaf4ff 0 10%, #91abc9 12% 24%, #1b3555 25% 100%);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  filter: drop-shadow(0 5px 4px rgb(0 0 0 / 45%));
}

.cabin-chimney {
  position: absolute;
  z-index: 1;
  top: 2%;
  right: 22%;
  width: 9%;
  height: 31%;
  overflow: visible;
  border-top: 5px solid #edf5ff;
  background: linear-gradient(90deg, #172c48, #455d76);
}

.chimney-smoke-puff {
  position: absolute;
  bottom: 92%;
  left: 18%;
  width: 70%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle at 38% 38%,
    rgb(240 247 255 / 68%),
    rgb(174 198 224 / 12%) 72%,
    transparent
  );
  filter: blur(3px);
  opacity: 0;
  animation: chimney-smoke-rise 4.2s ease-out infinite;
  animation-delay: calc(var(--smoke-index) * -0.84s);
}

.chimney-smoke-puff:nth-child(even) {
  left: -18%;
  width: 95%;
}

.cabin-rooflights {
  position: absolute;
  z-index: 3;
  top: 20%;
  left: 12%;
  display: flex;
  width: 76%;
  justify-content: space-around;
  transform: rotate(0.5deg);
}

.cabin-rooflights i {
  width: 0.43rem;
  height: 0.55rem;
  border-radius: 50%;
  background: #ffe989;
  box-shadow: 0 0 0.7rem 0.16rem rgb(255 207 88 / 82%);
  animation: tree-twinkle 1.7s ease-in-out infinite alternate;
  animation-delay: calc(var(--light-index) * -0.21s);
}

.cabin-rooflights i:nth-child(3n + 1) {
  background: #ff6575;
  box-shadow: 0 0 0.75rem 0.14rem rgb(255 66 93 / 78%);
}

.cabin-rooflights i:nth-child(3n + 2) {
  background: #61ddff;
  box-shadow: 0 0 0.75rem 0.14rem rgb(77 208 255 / 80%);
}

.cabin-wreath {
  position: absolute;
  z-index: 4;
  bottom: 35%;
  left: 48%;
  width: 1.8rem;
  aspect-ratio: 1;
  border: 0.32rem solid #258557;
  border-radius: 50%;
  background: radial-gradient(circle, #ffdb76 0 14%, transparent 19%);
  box-shadow: 0 0 0.7rem rgb(85 229 147 / 30%);
}

.cabin-wreath i,
.cabin-wreath b,
.cabin-wreath span {
  position: absolute;
  bottom: -0.23rem;
  left: 36%;
  width: 0.45rem;
  height: 0.28rem;
  border-radius: 60% 20%;
  background: #df4858;
}

.cabin-wreath b {
  left: 17%;
  transform: rotate(30deg);
}

.cabin-wreath span {
  left: 55%;
  transform: rotate(-30deg);
}

.cabin-door {
  position: absolute;
  z-index: 3;
  right: 43%;
  bottom: 0;
  width: 13%;
  height: 42%;
  border: 2px solid #8298ae;
  border-radius: 40% 40% 0 0;
  background: linear-gradient(90deg, #16263a, #263a50);
}

.winter-tree {
  position: absolute;
  z-index: 5;
  right: 2.5%;
  bottom: 7%;
  width: clamp(8.5rem, 18vw, 16rem);
  height: clamp(15rem, 48vh, 28rem);
  filter: drop-shadow(0 0 1.5rem rgb(15 101 159 / 28%));
}

.tree-tier {
  position: absolute;
  left: 0;
  width: 100%;
  background: linear-gradient(105deg, #0c523e 0%, #18815d 42%, #064632 100%);
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}

.tree-tier-back {
  top: 10%;
  height: 43%;
  filter: brightness(0.78);
}

.tree-tier-middle {
  top: 28%;
  height: 48%;
  transform: scale(0.88);
}

.tree-tier-front {
  top: 48%;
  height: 48%;
  transform: scale(0.7);
}

.tree-star {
  position: absolute;
  z-index: 3;
  top: 0;
  left: 44%;
  width: 14%;
  aspect-ratio: 1;
  background: #ffe9a2;
  clip-path: polygon(
    50% 0,
    61% 36%,
    100% 38%,
    69% 59%,
    81% 100%,
    50% 74%,
    19% 100%,
    31% 59%,
    0 38%,
    39% 36%
  );
  filter: drop-shadow(0 0 0.8rem #ffd86d);
}

.tree-trunk {
  position: absolute;
  bottom: 0;
  left: 43%;
  width: 15%;
  height: 16%;
  background: linear-gradient(90deg, #51301f, #996037, #422619);
}

.tree-garland {
  position: absolute;
  z-index: 2;
  top: 31%;
  left: 19%;
  width: 63%;
  height: 48%;
  border-right: 3px solid rgb(255 207 98 / 75%);
  border-bottom: 3px solid rgb(255 207 98 / 80%);
  border-radius: 0 0 55% 60%;
  transform: rotate(12deg);
  filter: drop-shadow(0 0 5px #ffcf62);
}

.tree-light,
.tree-ornament {
  position: absolute;
  z-index: 4;
  display: block;
  width: 0.48rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--bulb-color, #ffe89a);
  box-shadow: 0 0 0.8rem 0.18rem rgb(255 224 134 / 80%);
  box-shadow: 0 0 0.8rem 0.18rem color-mix(in srgb, var(--bulb-color, #ffe89a) 78%, transparent);
  animation: tree-twinkle 1.8s ease-in-out infinite alternate;
}

.tree-ornament {
  width: 1.05rem;
  height: 1.05rem;
  background: radial-gradient(circle at 32% 28%, #fff1d2, #dc3e42 45%, #7c0f2c 100%);
  box-shadow: 0 0 0.55rem rgb(255 57 70 / 55%);
  animation: none;
}

.ornament-a {
  top: 45%;
  left: 49%;
}

.ornament-b {
  top: 64%;
  left: 16%;
  background: radial-gradient(circle at 32% 28%, #e4ffff, #4bc7ea 48%, #15517f);
}

.ornament-c {
  top: 74%;
  left: 57%;
  background: radial-gradient(circle at 32% 28%, #fff5d5, #e9b64d 48%, #84531c);
}

.winter-snowman {
  position: absolute;
  z-index: 5;
  right: 21%;
  bottom: 5%;
  width: clamp(4.3rem, 7vw, 6.5rem);
  height: clamp(7.5rem, 18vh, 10rem);
  filter: drop-shadow(0 0.7rem 0.9rem rgb(0 9 24 / 42%));
}

.snowman-bottom,
.snowman-body,
.snowman-head {
  position: absolute;
  left: 50%;
  display: block;
  border: 1px solid rgb(255 255 255 / 76%);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 26%, #fff, #dce9f5 70%, #9eb4ca);
  box-shadow: inset -0.45rem -0.5rem 1rem rgb(56 84 120 / 22%);
  transform: translateX(-50%);
}

.snowman-bottom {
  bottom: 0;
  width: 76%;
  aspect-ratio: 1;
}

.snowman-body {
  bottom: 37%;
  width: 57%;
  aspect-ratio: 1;
}

.snowman-head {
  bottom: 64%;
  width: 44%;
  aspect-ratio: 1;
}

.snowman-hat {
  position: absolute;
  z-index: 2;
  bottom: 90%;
  left: 30%;
  width: 43%;
  height: 27%;
  border-top: 0.4rem solid #f4f4ed;
  border-radius: 0.2rem 0.2rem 0 0;
  background: linear-gradient(90deg, #151d39, #35486a, #111a31);
  transform: rotate(-6deg);
}

.snowman-scarf {
  position: absolute;
  z-index: 3;
  bottom: 51%;
  left: 21%;
  width: 58%;
  height: 9%;
  border-radius: 50%;
  background: linear-gradient(90deg, #9e1835, #e64b4c, #811129);
  box-shadow: 0 0.3rem 0 #9e1835;
  transform: rotate(-9deg);
}

.snowman-nose {
  position: absolute;
  z-index: 3;
  bottom: 77%;
  left: 51%;
  width: 24%;
  height: 5%;
  border-radius: 90% 15% 15% 90%;
  background: linear-gradient(90deg, #ffbe66, #e06c2f);
  transform: rotate(-9deg);
}

.snowman-eyes {
  position: absolute;
  z-index: 3;
  bottom: 80%;
  left: 41%;
  width: 0.22rem;
  height: 0.22rem;
  border-radius: 50%;
  background: #17243b;
  box-shadow: 0.7rem 0 #17243b;
}

.winter-snowfall {
  position: fixed;
  z-index: 2;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.winter-snowflake {
  position: absolute;
  top: -0.75rem;
  width: var(--flake-size);
  height: var(--flake-size);
  border-radius: 50%;
  background: #f3f8ff;
  opacity: 0;
  box-shadow: 0 0 0.55rem rgb(211 233 255 / 82%);
  animation: snowfall linear infinite;
}

.winter-hover-bursts {
  position: fixed;
  z-index: 82;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.winter-hover-burst {
  position: absolute;
  display: block;
  width: 0;
  height: 0;
  animation: snow-burst-fade 1.1s ease-out both;
  animation-delay: var(--burst-delay);
}

.winter-hover-burst i {
  position: absolute;
  top: 0;
  left: 0;
  width: var(--burst-size);
  height: var(--burst-size);
  border-radius: 50%;
  background: #f5fbff;
  box-shadow: 0 0 0.6rem rgb(204 236 255 / 90%);
  animation: snow-burst-particle 1.1s cubic-bezier(0.16, 0.8, 0.28, 1) both;
  animation-delay: var(--burst-delay);
}

.winter-hover-burst i:nth-child(3n) {
  width: 0.23rem;
  height: 0.23rem;
  border-radius: 1px;
  background: #c5ebff;
  transform: rotate(45deg);
}

.santa-flight-trigger {
  position: fixed;
  z-index: 84;
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  left: max(1.25rem, env(safe-area-inset-left));
  display: grid;
  width: 3.8rem;
  height: 3.8rem;
  place-items: center;
  border: 1px solid rgb(255 235 194 / 76%);
  border-radius: 50%;
  background:
    radial-gradient(circle at 34% 26%, rgb(255 255 255 / 30%), transparent 42%),
    linear-gradient(145deg, #c82b42, #711426);
  box-shadow:
    0 0 0 0.28rem rgb(217 58 76 / 18%),
    0 0.45rem 1.5rem rgb(0 0 0 / 35%),
    0 0 1.8rem rgb(255 96 87 / 24%);
  color: white;
  cursor: pointer;
  pointer-events: auto;
  transition:
    transform 200ms ease,
    box-shadow 200ms ease,
    filter 200ms ease;
}

.santa-flight-trigger > span {
  font-size: 2rem;
  line-height: 1;
  filter: drop-shadow(0 2px 3px rgb(46 5 10 / 48%));
}

.santa-flight-trigger > i {
  position: absolute;
  top: 0.22rem;
  right: 0.2rem;
  color: #ffe69a;
  font-size: 0.9rem;
  font-style: normal;
  filter: drop-shadow(0 0 0.4rem #ffcc63);
}

.santa-flight-trigger:hover,
.santa-flight-trigger:focus-visible {
  transform: translateY(-3px) scale(1.08);
  box-shadow:
    0 0 0 0.34rem rgb(217 58 76 / 28%),
    0 0.7rem 1.8rem rgb(0 0 0 / 42%),
    0 0 2.2rem rgb(255 125 86 / 42%);
}

.santa-flight-trigger:focus-visible {
  outline: 2px solid #fff3cc;
  outline-offset: 4px;
}

.winter-backdrop[data-animations-enabled='false'] .winter-cloud,
.winter-backdrop[data-animations-enabled='false'] .winter-mist,
.winter-backdrop[data-animations-enabled='false'] .chimney-smoke-puff,
.winter-backdrop[data-animations-enabled='false'] .cabin-rooflights i,
.winter-backdrop[data-animations-enabled='false'] .tree-light {
  animation: none;
}

@keyframes winter-cloud-drift {
  from {
    translate: 0 0;
  }

  to {
    translate: 145vw 12px;
  }
}

@keyframes winter-mist-drift {
  from {
    transform: translateX(-3%) scaleX(0.94);
    opacity: 0.46;
  }

  to {
    transform: translateX(3%) scaleX(1.06);
    opacity: 0.82;
  }
}

@keyframes chimney-smoke-rise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.55);
    opacity: 0;
  }

  18% {
    opacity: 0.54;
  }

  100% {
    transform: translate3d(18px, -62px, 0) scale(1.8);
    opacity: 0;
  }
}

@keyframes snow-burst-particle {
  from {
    transform: translate3d(0, 0, 0) scale(0.3);
    opacity: 0.95;
  }

  to {
    transform: translate3d(var(--burst-x), var(--burst-y), 0) scale(0.1);
    opacity: 0;
  }
}

@keyframes snow-burst-fade {
  to {
    opacity: 0;
  }
}

.winter-backdrop[data-animations-enabled='false'] .tree-light {
  animation: none;
  opacity: 0.7;
}

.winter-snowfall[data-animations-enabled='false'] .winter-snowflake {
  animation: none;
  opacity: 0.7;
}

@keyframes snowfall {
  0% {
    opacity: 0;
    transform: translate3d(0, -0.5rem, 0);
  }

  12%,
  82% {
    opacity: 0.78;
  }

  100% {
    opacity: 0;
    transform: translate3d(var(--flake-drift), 105vh, 0);
  }
}

@keyframes tree-twinkle {
  from {
    opacity: 0.55;
    transform: scale(0.82);
  }

  to {
    opacity: 1;
    transform: scale(1.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .winter-snowflake,
  .tree-light,
  .winter-cloud,
  .winter-mist,
  .chimney-smoke-puff,
  .cabin-rooflights i,
  .winter-hover-burst,
  .winter-hover-burst i {
    animation: none;
    opacity: 0.7;
  }

  .santa-flight-trigger {
    transition: none;
  }
}

@media (max-width: 640px) {
  .winter-moon {
    top: 10%;
    right: 5%;
    opacity: 0.62;
  }

  .winter-cabin {
    left: 27%;
    width: 52vw;
    opacity: 0.8;
  }

  .winter-tree {
    right: -5%;
    height: 36vh;
    opacity: 0.78;
  }

  .winter-snowman {
    right: 19%;
    opacity: 0.86;
  }

  .santa-flight-trigger {
    bottom: max(1rem, env(safe-area-inset-bottom));
    left: max(1rem, env(safe-area-inset-left));
    width: 3.4rem;
    height: 3.4rem;
  }
}
</style>
