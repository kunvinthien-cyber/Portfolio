<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ChevronDown, Gauge } from 'lucide-vue-next'
import { seasonalThemeOptions } from '../config/seasonalThemes'
import { usePreferencesStore } from '../stores/preferences'

const props = defineProps({ t: { type: Object, required: true } })
const preferences = usePreferencesStore()
const root = ref(null)
const isOpen = ref(false)

const performanceOptions = [
  { id: 'full', labelKey: 'performanceFull' },
  { id: 'reduced', labelKey: 'performanceReduced' },
  { id: 'off', labelKey: 'performanceOff' },
]

const selectedLabel = computed(() => {
  if (preferences.seasonalSelection === 'auto') return props.t.seasonalAuto
  const option = seasonalThemeOptions.find(({ id }) => id === preferences.seasonalSelection)
  return option ? props.t[option.labelKey] : props.t.themeDefault
})
const activeThemeIcon = computed(
  () => seasonalThemeOptions.find(({ id }) => id === preferences.seasonalTheme)?.icon ?? '💻',
)

const selectSeasonalTheme = (theme) => {
  preferences.setSeasonalSelection(theme)
  isOpen.value = false
}

const selectPerformanceMode = (mode) => {
  preferences.setPerformanceMode(mode)
  isOpen.value = false
}

const closeOnOutsideClick = (event) => {
  if (isOpen.value && !root.value?.contains(event.target)) isOpen.value = false
}

const closeOnEscape = (event) => {
  if (event.key === 'Escape') isOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', closeOnOutsideClick)
  document.addEventListener('keydown', closeOnEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOnOutsideClick)
  document.removeEventListener('keydown', closeOnEscape)
})
</script>

<template>
  <div ref="root" class="seasonal-selector relative">
    <button
      type="button"
      class="theme-toggle inline-flex gap-1.5 px-2"
      :aria-label="`${props.t.seasonalThemes}: ${selectedLabel}`"
      aria-haspopup="menu"
      :aria-expanded="isOpen"
      @click="isOpen = !isOpen"
    >
      <span class="seasonal-theme-icon" aria-hidden="true">{{ activeThemeIcon }}</span>
      <span class="hidden text-xs xl:inline">{{ selectedLabel }}</span>
      <ChevronDown :size="13" class="hidden xl:block" aria-hidden="true" />
    </button>

    <div
      v-if="isOpen"
      class="seasonal-selector-menu absolute right-0 top-[calc(100%+0.65rem)] z-[120] w-64 rounded-2xl border border-white/10 bg-slate-950/95 p-2 text-slate-200 shadow-2xl backdrop-blur-xl"
      role="menu"
      :aria-label="props.t.seasonalThemeOptions"
    >
      <button
        type="button"
        role="menuitemradio"
        :aria-checked="preferences.seasonalSelection === 'auto'"
        :class="{ 'seasonal-option-active': preferences.seasonalSelection === 'auto' }"
        class="seasonal-option"
        @click="selectSeasonalTheme('auto')"
      >
        <span aria-hidden="true">✨</span>
        <span>{{ props.t.seasonalAuto }}</span>
        <span
          v-if="preferences.seasonalSelection === 'auto'"
          class="seasonal-option-indicator"
          aria-hidden="true"
        ></span>
      </button>

      <div class="seasonal-selector-divider" role="separator"></div>
      <button
        v-for="option in seasonalThemeOptions"
        :key="option.id"
        type="button"
        role="menuitemradio"
        :aria-checked="preferences.seasonalSelection === option.id"
        :class="{ 'seasonal-option-active': preferences.seasonalSelection === option.id }"
        class="seasonal-option"
        @click="selectSeasonalTheme(option.id)"
      >
        <span aria-hidden="true">{{ option.icon }}</span>
        <span>{{ props.t[option.labelKey] }}</span>
        <span
          v-if="preferences.seasonalSelection === option.id"
          class="seasonal-option-indicator"
          aria-hidden="true"
        ></span>
      </button>

      <div class="seasonal-selector-divider" role="separator"></div>
      <div class="seasonal-performance-heading">
        <Gauge :size="14" aria-hidden="true" />
        <span>{{ props.t.performance }}</span>
      </div>
      <button
        v-for="option in performanceOptions"
        :key="option.id"
        type="button"
        role="menuitemradio"
        :aria-checked="preferences.performanceMode === option.id"
        :class="{ 'seasonal-option-active': preferences.performanceMode === option.id }"
        class="seasonal-option seasonal-performance-option"
        @click="selectPerformanceMode(option.id)"
      >
        <span>{{ props.t[option.labelKey] }}</span>
        <span
          v-if="preferences.performanceMode === option.id"
          class="seasonal-option-indicator"
          aria-hidden="true"
        ></span>
      </button>
    </div>
  </div>
</template>
