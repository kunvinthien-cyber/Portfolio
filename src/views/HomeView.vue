<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import HeroSection from '@/components/Page/HeroSection.vue'
import AboutPage from '@/components/Page/AboutPage.vue'
import EducationPage from '@/components/Page/EducationPage.vue'
import SkillsPage from '@/components/Page/SkillsPage.vue'
import ExperiencePage from '@/components/Page/ExperiencePage.vue'
import ProjectsList from '@/components/Page/ProjectsList.vue'
import ContactPage from '@/components/Page/ContactPage.vue'
import SeasonalCanvas from '@/components/SeasonalCanvas.vue'
import SeasonalEnvironment from '@/components/SeasonalEnvironment.vue'
import SeasonalExperience from '@/components/SeasonalExperience.vue'
import SantaFlybyFallback from '@/components/SantaFlybyFallback.vue'
import ChatBot from '@/components/ChatBot.vue'
import { usePreferencesStore } from '@/stores/preferences'
import { translations } from '@/data/translations'

const portfolio = ref(null)
const preferences = usePreferencesStore()
const t = computed(() => translations[preferences.language])
const scrollProgress = ref(0)
const revealReady = ref(false)
const santaFlybyState = ref('idle')
const christmasStarColors = ['#fff3b0', '#8ee7ff', '#ff9ccf', '#c9a7ff', '#9af0c1', '#ffffff']
const christmasStars = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 7) % 96}%`,
  top: `${(index * 29 + 6) % 66}%`,
  size: `${index % 5 === 0 ? 17 : index % 3 === 0 ? 13 : 10}px`,
  delay: `${(index % 8) * -0.47}s`,
  color: christmasStarColors[index % christmasStarColors.length],
}))
const christmasShootingStars = ref([
  { id: 0, active: false, top: '8%', angle: '-32deg', x: '125vw', y: '58vh', duration: '3s' },
  { id: 0, active: false, top: '24%', angle: '-32deg', x: '125vw', y: '58vh', duration: '3s' },
])
const featuredSkills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Tailwind CSS',
  'Vue.js',
  'Laravel',
  'MySQL',
  'Git',
]
let revealObserver
let motionPreference
let scrollFrame = null
const shootingStarTimers = []

const canAnimateChristmasSky = () =>
  preferences.seasonalTheme === 'christmas' &&
  preferences.motionEnabled &&
  preferences.performanceMode !== 'off' &&
  !motionPreference?.matches

const scheduleShootingStar = (index, delay) => {
  window.clearTimeout(shootingStarTimers[index])
  shootingStarTimers[index] = window.setTimeout(() => {
    shootingStarTimers[index] = undefined
    if (!canAnimateChristmasSky()) return

    const previous = christmasShootingStars.value[index]
    christmasShootingStars.value[index] = {
      id: previous.id + 1,
      active: true,
      top: `${5 + Math.random() * 32}%`,
      angle: `${-20 - Math.random() * 24}deg`,
      x: `${112 + Math.random() * 24}vw`,
      y: `${28 + Math.random() * 42}vh`,
      duration: `${2.8 + Math.random() * 1.4}s`,
    }
  }, delay)
}

const syncShootingStars = () => {
  if (!canAnimateChristmasSky()) {
    shootingStarTimers.forEach((timer) => window.clearTimeout(timer))
    shootingStarTimers.length = 0
    christmasShootingStars.value = christmasShootingStars.value.map((star) => ({
      ...star,
      active: false,
    }))
    return
  }

  christmasShootingStars.value.forEach((star, index) => {
    if (star.active || shootingStarTimers[index] !== undefined) return
    scheduleShootingStar(index, 1800 + Math.random() * 6000 + index * 6500)
  })
}

const handleShootingStarEnd = (index, event) => {
  if (event.animationName !== 'christmas-shooting-star') return
  const star = christmasShootingStars.value[index]
  if (!star?.active) return
  christmasShootingStars.value[index] = { ...star, active: false }
  if (canAnimateChristmasSky()) scheduleShootingStar(index, 12000 + Math.random() * 11000)
}

const updateScrollState = () => {
  scrollFrame = null
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0
}

const requestScrollState = () => {
  if (scrollFrame === null) scrollFrame = window.requestAnimationFrame(updateScrollState)
}

const setupRevealObserver = () => {
  revealObserver?.disconnect()
  revealObserver = undefined
  if (!portfolio.value) return

  const sections = portfolio.value.querySelectorAll('.reveal')
  if (
    !preferences.motionEnabled ||
    preferences.performanceMode === 'off' ||
    !('IntersectionObserver' in window)
  ) {
    revealReady.value = false
    sections.forEach((section) => section.classList.remove('is-visible'))
    return
  }

  sections.forEach((section) => section.classList.remove('is-visible'))
  revealReady.value = true
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  )

  sections.forEach((section) => revealObserver.observe(section))
}

const handleMotionPreferenceChange = (event) => {
  preferences.syncMotionPreference(event.matches)
  setupRevealObserver()
  syncShootingStars()
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  preferences.syncMotionPreference(motionPreference.matches)
  motionPreference.addEventListener('change', handleMotionPreferenceChange)
  setupRevealObserver()
  syncShootingStars()
  updateScrollState()
  window.addEventListener('scroll', requestScrollState, { passive: true })
  window.addEventListener('resize', requestScrollState, { passive: true })
})

watch(() => preferences.performanceMode, () => {
  setupRevealObserver()
  syncShootingStars()
})
watch(
  [() => preferences.seasonalTheme, () => preferences.motionEnabled],
  syncShootingStars,
)

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  motionPreference?.removeEventListener('change', handleMotionPreferenceChange)
  shootingStarTimers.forEach((timer) => window.clearTimeout(timer))
  window.removeEventListener('scroll', requestScrollState)
  window.removeEventListener('resize', requestScrollState)
  if (scrollFrame !== null) window.cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div
    ref="portfolio"
    class="portfolio min-h-screen w-full"
    :data-theme="preferences.seasonalTheme === 'default' ? preferences.theme : 'dark'"
    :data-seasonal-theme="preferences.seasonalTheme"
    :lang="preferences.language === 'kh' ? 'km' : 'en'"
    :class="{
      'font-khmer': preferences.isKhmer,
      'motion-enabled': preferences.motionEnabled,
      'reveal-ready': revealReady,
    }"
  >
    <SeasonalEnvironment v-if="preferences.seasonalTheme !== 'christmas'" />
    <SeasonalExperience :santa-flyby-state="santaFlybyState" />
    <SeasonalCanvas :santa-flyby-state="santaFlybyState" />
    <div
      v-if="preferences.seasonalTheme === 'christmas'"
      class="christmas-stars-overlay"
      :data-animations-enabled="canAnimateChristmasSky()"
      aria-hidden="true"
    >
      <span
        v-for="star in christmasStars"
        :key="star.id"
        class="christmas-star"
        :style="{
          left: star.left,
          top: star.top,
          '--star-size': star.size,
          '--star-delay': star.delay,
          '--star-color': star.color,
        }"
      ></span>
      <i
        v-for="(star, index) in christmasShootingStars"
        :key="`${index}-${star.id}`"
        class="christmas-shooting-star"
        :class="{ 'is-active': star.active }"
        :style="{
          '--shooting-top': star.top,
          '--shooting-angle': star.angle,
          '--shooting-x': star.x,
          '--shooting-y': star.y,
          '--shooting-duration': star.duration,
        }"
        @animationend="handleShootingStarEnd(index, $event)"
      ></i>
    </div>
    <SantaFlybyFallback @state-change="santaFlybyState = $event" />
    <div
      class="scroll-progress"
      aria-hidden="true"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    ></div>
    <main class="w-full">
      <HeroSection :t="t" @motion-change="setupRevealObserver" />

      <div class="skills-marquee" aria-hidden="true">
        <div class="skills-marquee-viewport">
          <div class="skills-marquee-track">
            <ul class="skills-marquee-set">
              <li v-for="skill in featuredSkills" :key="skill" class="skills-marquee-item">
                {{ skill }}
              </li>
            </ul>
            <ul class="skills-marquee-set" aria-hidden="true">
              <li v-for="skill in featuredSkills" :key="skill" class="skills-marquee-item">
                {{ skill }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <section id="about" class="reveal w-full scroll-mt-24 py-10 sm:py-14">
        <AboutPage :t="t" />
      </section>
      <section id="education" class="reveal w-full scroll-mt-24 py-6 sm:py-10">
        <EducationPage :t="t" />
      </section>
      <section id="skills" class="reveal w-full scroll-mt-24 py-6 sm:py-10">
        <SkillsPage :t="t" />
      </section>
      <section id="experience" class="reveal w-full scroll-mt-24 py-6 sm:py-10">
        <ExperiencePage :t="t" />
      </section>
      <section id="projects" class="reveal w-full scroll-mt-24 py-6 sm:py-10">
        <ProjectsList :t="t" />
      </section>
      <section id="contact" class="reveal w-full scroll-mt-24 py-6 sm:py-10">
        <ContactPage :t="t" />
      </section>
    </main>

    <div id="chatbot">
      <ChatBot :t="t" />
    </div>

    <footer class="site-footer mt-10 border-t border-white/10 bg-slate-950/50">
      <div
        class="section-shell flex flex-col gap-4 py-7 text-sm sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p class="font-semibold tracking-wide text-white">KUN VINTHIEN</p>
          <p class="mt-1 text-xs text-slate-400">{{ t.footerRole }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-slate-400">
          <a
            href="https://github.com/kunvinthien-cyber"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-cyan-200"
            >GitHub</a
          >
          <a href="#contact" class="transition-colors hover:text-cyan-200">{{ t.contact }}</a>
          <span class="text-xs text-slate-400"
            >© {{ new Date().getFullYear() }} Kun Vinthien. {{ t.footerRights }}</span
          >
        </div>
      </div>
    </footer>
  </div>
</template>
