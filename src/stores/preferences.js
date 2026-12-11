import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  getAutomaticSeasonalTheme,
  performanceModes,
  seasonalSelectionIds,
} from '@/config/seasonalThemes'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('portfolio-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const getInitialMotionEnabled = () => {
  if (typeof window === 'undefined') return true
  const saved = window.localStorage.getItem('portfolio-motion')
  if (saved === 'on') return true
  if (saved === 'off') return false
  return true
}

const getInitialSeasonalSelection = () => {
  if (typeof window === 'undefined') return 'auto'
  const saved = window.localStorage.getItem('portfolio-seasonal-selection')
  return seasonalSelectionIds.includes(saved) ? saved : 'auto'
}

const getInitialPerformanceMode = () => {
  if (typeof window === 'undefined') return 'full'
  const saved = window.localStorage.getItem('portfolio-performance-mode')
  return performanceModes.includes(saved) ? saved : 'full'
}

export const usePreferencesStore = defineStore('preferences', () => {
  const theme = ref(getInitialTheme())
  const motionEnabled = ref(getInitialMotionEnabled())
  const hasMotionOverride = ref(
    typeof window !== 'undefined' &&
      ['on', 'off'].includes(window.localStorage.getItem('portfolio-motion')),
  )
  const language = ref(
    typeof window !== 'undefined' && window.localStorage.getItem('portfolio-language') === 'kh'
      ? 'kh'
      : 'en',
  )
  const seasonalSelection = ref(getInitialSeasonalSelection())
  const seasonalTheme = computed(() =>
    seasonalSelection.value === 'auto' ? getAutomaticSeasonalTheme() : seasonalSelection.value,
  )
  const performanceMode = ref(getInitialPerformanceMode())

  function setTheme(value) {
    theme.value = value
    window.localStorage.setItem('portfolio-theme', value)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function toggleMotion() {
    motionEnabled.value = !motionEnabled.value
    hasMotionOverride.value = true
    window.localStorage.setItem('portfolio-motion', motionEnabled.value ? 'on' : 'off')
  }

  function syncMotionPreference(prefersReducedMotion) {
    if (!hasMotionOverride.value) motionEnabled.value = !prefersReducedMotion
  }

  function setLanguage(value) {
    if (value !== 'en' && value !== 'kh') return
    language.value = value
    window.localStorage.setItem('portfolio-language', value)
  }

  function setSeasonalSelection(value) {
    if (!seasonalSelectionIds.includes(value)) {
      throw new RangeError(`Unknown seasonal theme selection: ${value}`)
    }
    seasonalSelection.value = value
    window.localStorage.setItem('portfolio-seasonal-selection', value)
  }

  function setPerformanceMode(value) {
    if (!performanceModes.includes(value)) {
      throw new RangeError(`Unknown seasonal performance mode: ${value}`)
    }
    performanceMode.value = value
    window.localStorage.setItem('portfolio-performance-mode', value)
  }

  return {
    theme,
    motionEnabled,
    language,
    isKhmer: computed(() => language.value === 'kh'),
    seasonalSelection,
    seasonalTheme,
    performanceMode,
    setTheme,
    toggleTheme,
    toggleMotion,
    syncMotionPreference,
    setLanguage,
    setSeasonalSelection,
    setPerformanceMode,
  }
})
