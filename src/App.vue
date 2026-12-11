<!-- App.vue -->
<script setup>
import { RouterView, useRoute } from 'vue-router'
import ChristmasBackdrop from '@/components/ChristmasBackdrop.vue'
import { usePreferencesStore } from '@/stores/preferences'

const preferences = usePreferencesStore()
const route = useRoute()
</script>

<template>
  <div
    class="app-shell flex min-h-screen w-full flex-col items-center overflow-x-clip"
    :data-seasonal-theme="route.name === 'home' ? preferences.seasonalTheme : 'default'"
    :class="{
      'motion-enabled': preferences.motionEnabled,
      'christmas-mode': preferences.seasonalTheme === 'christmas' && route.name === 'home',
    }"
  >
    <RouterView v-slot="{ Component }">
      <Transition name="route" mode="out-in" appear>
        <component :is="Component" />
      </Transition>
    </RouterView>
  </div>
  <ChristmasBackdrop
    v-if="preferences.seasonalTheme === 'christmas' && route.name === 'home'"
    :animated="preferences.motionEnabled && preferences.performanceMode !== 'off'"
    :quality="preferences.performanceMode"
    :three-dimensional="true"
  />
</template>
