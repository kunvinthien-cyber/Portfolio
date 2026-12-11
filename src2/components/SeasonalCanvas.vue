<script setup>
import { onBeforeUnmount, onMounted, watch } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'
import { createEnvironment } from '@/seasons/environment'

const props = defineProps({
  santaFlybyState: {
    type: String,
    default: 'idle',
  },
})

const preferences = usePreferencesStore()
const themeLoaders = {
  default: () => import('@/seasons/default'),
  christmas: () => import('@/seasons/christmas'),
  newyear: () => import('@/seasons/newyear'),
  valentines: () => import('@/seasons/valentines'),
  halloween: () => import('@/seasons/halloween'),
  spring: () => import('@/seasons/spring'),
}
const themeLighting = {
  default: { key: 0x67e8f9, fill: 0x818cf8 },
  christmas: { key: 0xffc15c, fill: 0x78bfff },
  newyear: { key: 0xffd166, fill: 0xff54bc },
  valentines: { key: 0xff638e, fill: 0xc13e91 },
  halloween: { key: 0xb36aff, fill: 0xff7b2c },
  spring: { key: 0xffa4c7, fill: 0x9fe0bb },
}

let canvas
let THREE
let renderer
let scene
let camera
let ambientLight
let keyLight
let fillLight
let resizeObserver
let animationFrame = null
let previousTime = 0
let activeScene = null
let previousScene = null
let transitionStart = 0
let transitionLighting = null
let resizeHandler
let pointerMoveHandler
let visibilityHandler
let motionMedia
let motionPreferenceHandler
let contextLostHandler
let disposed = false
let loadSequence = 0
const pointer = { x: 0, y: 0 }

const isAnimationEnabled = () =>
  preferences.motionEnabled &&
  preferences.performanceMode !== 'off' &&
  !motionMedia?.matches &&
  !document.hidden

function resizeCanvas() {
  if (!renderer || !camera) return
  const width = Math.max(window.innerWidth, 1)
  const height = Math.max(window.innerHeight, 1)
  camera.aspect = width / height
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, preferences.performanceMode === 'reduced' ? 1 : 1.5),
  )
  renderer.setSize(width, height, false)
  activeScene?.resize?.({ width, height })
  previousScene?.resize?.({ width, height })
  renderFrame()
}

function updatePointer(event) {
  if (event.pointerType && event.pointerType !== 'mouse') return
  pointer.x = Math.max(-1, Math.min(1, (event.clientX / window.innerWidth) * 2 - 1))
  pointer.y = Math.max(-1, Math.min(1, (event.clientY / window.innerHeight) * 2 - 1))
}

function setSceneOpacity(instance, opacity) {
  instance?.group.traverse((object) => {
    if (!object.material) return
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    materials.forEach((material) => {
      if (material.userData.seasonalBaseOpacity === undefined) {
        material.userData.seasonalBaseOpacity = material.opacity
      }
      material.transparent = opacity < 1 || material.transparent
      material.depthWrite = opacity >= 1
      material.opacity = material.userData.seasonalBaseOpacity * opacity
    })
  })
}

function disposeScene(instance) {
  if (!instance) return
  scene?.remove(instance.group)
  instance.dispose?.()
  const geometries = new Set()
  const materials = new Set()
  const textures = new Set()
  instance.group.traverse((object) => {
    if (object.geometry && !geometries.has(object.geometry)) {
      geometries.add(object.geometry)
      object.geometry.dispose()
    }
    const objectMaterials = Array.isArray(object.material)
      ? object.material
      : object.material
        ? [object.material]
        : []
    objectMaterials.forEach((material) => {
      if (materials.has(material)) return
      materials.add(material)
      Object.values(material).forEach((value) => {
        if (value?.isTexture && !textures.has(value)) {
          textures.add(value)
          value.dispose()
        }
      })
      material.dispose()
    })
  })
}

function finishTransition() {
  if (previousScene) disposeScene(previousScene)
  previousScene = null
  setSceneOpacity(activeScene, 1)
  transitionLighting = null
}

function renderFrame() {
  if (!renderer || !scene || !camera || document.hidden) return
  renderer.render(scene, camera)
}

function animate(time) {
  animationFrame = null
  if (disposed || !renderer || !activeScene || !isAnimationEnabled()) {
    renderFrame()
    return
  }

  const delta = previousTime === 0 ? 0 : Math.min((time - previousTime) / 1000, 0.05)
  previousTime = time
  const elapsed = time / 1000
  activeScene.update?.({ delta, elapsed, pointer, animationsEnabled: true })
  previousScene?.update?.({ delta, elapsed, pointer, animationsEnabled: true })

  if (previousScene) {
    const progress = Math.min((time - transitionStart) / 650, 1)
    setSceneOpacity(previousScene, 1 - progress)
    setSceneOpacity(activeScene, progress)
    if (transitionLighting) {
      keyLight.color.copy(transitionLighting.fromKey).lerp(transitionLighting.toKey, progress)
      fillLight.color.copy(transitionLighting.fromFill).lerp(transitionLighting.toFill, progress)
    }
    if (progress === 1) finishTransition()
  }

  renderFrame()
  animationFrame = window.requestAnimationFrame(animate)
}

function stopAnimation() {
  if (animationFrame !== null) {
    window.cancelAnimationFrame(animationFrame)
    animationFrame = null
  }
  previousTime = 0
  if (previousScene) finishTransition()
  renderFrame()
}

function syncAnimation() {
  if (!isAnimationEnabled()) {
    stopAnimation()
    return
  }
  if (animationFrame === null && activeScene) {
    animationFrame = window.requestAnimationFrame(animate)
  }
}

async function switchScene(theme, force = false) {
  if (!THREE || !scene || !themeLoaders[theme] || (activeScene?.theme === theme && !force)) return

  const sequence = ++loadSequence
  if (previousScene) finishTransition()
  const previous = activeScene

  try {
    const module = await themeLoaders[theme]()
    if (disposed || sequence !== loadSequence) return

    const instance = module.createScene(THREE, {
      quality: preferences.performanceMode,
      animationsEnabled: isAnimationEnabled(),
      santaFlybyState: props.santaFlybyState,
    })
    // Add a theme-specific scenic layer to the existing 3D scene without
    // creating another renderer or changing the portfolio layout.
    const atmosphere = createEnvironment(THREE, {
      theme,
      quality: preferences.performanceMode,
    })
    if (atmosphere?.group) {
      instance.group.add(atmosphere.group)
      const originalUpdate = instance.update
      instance.update = (frame) => {
        originalUpdate?.(frame)
        atmosphere.update?.(frame)
      }
    }
    instance.theme = theme
    instance.resize?.({ width: window.innerWidth, height: window.innerHeight })
    scene.fog = instance.fog ?? null
    renderer.shadowMap.enabled = Boolean(instance.shadows)
    instance.setSantaFlybyState?.(props.santaFlybyState)
    scene.add(instance.group)
    instance.update?.({
      delta: 0,
      elapsed: 0,
      pointer,
      animationsEnabled: isAnimationEnabled(),
    })
    activeScene = instance
    canvas.dataset.seasonalScene = theme
    if (instance.environment) {
      canvas.dataset.seasonalEnvironment = instance.environment
    } else {
      delete canvas.dataset.seasonalEnvironment
    }
    if (previous && isAnimationEnabled()) {
      previousScene = previous
      transitionStart = performance.now()
      setSceneOpacity(previousScene, 1)
      setSceneOpacity(activeScene, 0)
      const lighting = themeLighting[theme]
      transitionLighting = {
        fromKey: keyLight.color.clone(),
        fromFill: fillLight.color.clone(),
        toKey: new THREE.Color(lighting.key),
        toFill: new THREE.Color(lighting.fill),
      }
    } else {
      if (previous) disposeScene(previous)
      setSceneOpacity(activeScene, 1)
      const lighting = themeLighting[theme]
      keyLight.color.setHex(lighting.key)
      fillLight.color.setHex(lighting.fill)
      renderFrame()
    }
  } catch (error) {
    console.error(`Failed to load the ${theme} seasonal scene.`, error)
  } finally {
    if (sequence === loadSequence) {
      syncAnimation()
    }
  }
}

function handleVisibilityChange() {
  if (document.hidden) stopAnimation()
  else syncAnimation()
}

function handleContextLost(event) {
  event.preventDefault()
  stopAnimation()
  console.error('The seasonal WebGL context was lost.')
}

async function initialize() {
  try {
    canvas = document.querySelector('.seasonal-canvas')
    if (!canvas) return
    THREE = await import('three')
    if (disposed) return

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100,
    )
    camera.position.z = 9
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.devicePixelRatio <= 1,
      powerPreference: 'low-power',
    })
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.setClearColor(0x000000, 0)
    ambientLight = new THREE.AmbientLight(0xffffff, 0.35)
    keyLight = new THREE.PointLight(themeLighting.default.key, 24, 20)
    keyLight.position.set(3, 2, 5)
    fillLight = new THREE.PointLight(themeLighting.default.fill, 12, 24)
    fillLight.position.set(-4, -2, 3)
    scene.add(ambientLight, keyLight, fillLight)

    resizeHandler = resizeCanvas
    pointerMoveHandler = updatePointer
    visibilityHandler = handleVisibilityChange
    contextLostHandler = handleContextLost
    canvas.addEventListener('webglcontextlost', contextLostHandler, false)
    window.addEventListener('resize', resizeHandler, { passive: true })
    window.addEventListener('pointermove', pointerMoveHandler, { passive: true })
    document.addEventListener('visibilitychange', visibilityHandler)
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(resizeCanvas)
      resizeObserver.observe(document.documentElement)
    }

    motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionPreferenceHandler = syncAnimation
    motionMedia.addEventListener('change', motionPreferenceHandler)
    resizeCanvas()
    await switchScene(preferences.seasonalTheme)
  } catch (error) {
    console.error('Failed to initialize the seasonal canvas.', error)
  }
}

watch(
  () => preferences.seasonalTheme,
  (theme) => switchScene(theme),
)

watch(
  () => preferences.performanceMode,
  () => switchScene(preferences.seasonalTheme, true),
)

watch(
  () => props.santaFlybyState,
  (state) => activeScene?.setSantaFlybyState?.(state),
)

watch(() => preferences.motionEnabled, syncAnimation)

onMounted(initialize)

onBeforeUnmount(() => {
  disposed = true
  loadSequence += 1
  stopAnimation()
  resizeObserver?.disconnect()
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  if (pointerMoveHandler) window.removeEventListener('pointermove', pointerMoveHandler)
  if (visibilityHandler) document.removeEventListener('visibilitychange', visibilityHandler)
  if (motionMedia && motionPreferenceHandler) {
    motionMedia.removeEventListener('change', motionPreferenceHandler)
  }
  if (canvas && contextLostHandler) {
    canvas.removeEventListener('webglcontextlost', contextLostHandler)
  }
  disposeScene(activeScene)
  disposeScene(previousScene)
  scene?.clear()
  renderer?.dispose()
  renderer?.forceContextLoss()
  renderer = undefined
})
</script>

<template>
  <canvas
    class="seasonal-canvas fixed inset-0 -z-10 pointer-events-none"
    aria-hidden="true"
    role="presentation"
  ></canvas>
</template>
