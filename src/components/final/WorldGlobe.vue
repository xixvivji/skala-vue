<script setup>
import { nextTick, onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue'
import Globe from 'globe.gl'
import { feature } from 'topojson-client'
import worldAtlas from 'world-atlas/countries-110m.json'

const props = defineProps({
  cityItems: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['select-city'])

const globeContainer = ref(null)
let globe = null
let resizeObserver = null

const resizeGlobe = () => {
  if (!globe || !globeContainer.value) return

  const { width, height } = globeContainer.value.getBoundingClientRect()
  globe.width(width).height(height)
}

const pauseAutoRotate = () => {
  if (globe) globe.controls().autoRotate = false
}

const resumeAutoRotate = () => {
  if (globe) globe.controls().autoRotate = true
}

const resetView = () => {
  if (!globe) return

  globe.pointOfView({ lat: 18, lng: 15, altitude: 1.78 }, 700)
}

defineExpose({ resetView })

onMounted(async () => {
  await nextTick()

  const countryFeatures = feature(worldAtlas, worldAtlas.objects.countries).features
  globe = new Globe(globeContainer.value, {
    animateIn: true,
    rendererConfig: {
      alpha: true,
      antialias: true,
    },
  })
    .backgroundColor('rgba(0, 0, 0, 0)')
    .backgroundImageUrl('/textures/night-sky.png')
    .globeImageUrl('/textures/earth-blue-marble.jpg')
    .bumpImageUrl('/textures/earth-topology.png')
    .showAtmosphere(true)
    .atmosphereColor('#78aaff')
    .atmosphereAltitude(0.16)
    .showGraticules(false)
    .polygonsData(countryFeatures)
    .polygonCapColor(() => 'rgba(0, 0, 0, 0)')
    .polygonSideColor(() => 'rgba(0, 0, 0, 0)')
    .polygonStrokeColor(() => 'rgba(220, 235, 255, 0.13)')
    .polygonAltitude(0.004)
    .polygonsTransitionDuration(0)
    .pointsData(props.cityItems)
    .pointLat('lat')
    .pointLng('lon')
    .pointColor(() => '#dfff8f')
    .pointAltitude(0.045)
    .pointRadius(0.28)
    .pointLabel((city) => `${city.name} · ${city.country}`)
    .pointsTransitionDuration(0)
    .onPointClick((city) => emit('select-city', city))
    .ringsData(props.cityItems)
    .ringLat('lat')
    .ringLng('lon')
    .ringAltitude(0.012)
    .ringColor(() => ['rgba(223, 255, 143, 0.7)', 'rgba(223, 255, 143, 0)'])
    .ringMaxRadius(1.4)
    .ringPropagationSpeed(0.65)
    .ringRepeatPeriod(1800)

  const globeMaterial = globe.globeMaterial()
  globeMaterial.color.set('#ffffff')
  globeMaterial.emissive.set('#030507')
  globeMaterial.emissiveIntensity = 0.08
  globeMaterial.shininess = 12
  globeMaterial.bumpScale = 8

  const controls = globe.controls()
  controls.autoRotate = true
  controls.autoRotateSpeed = 0.55
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.minDistance = 180
  controls.maxDistance = 520

  globe.pointOfView({ lat: 18, lng: 15, altitude: 1.78 }, 0)

  resizeGlobe()
  resizeObserver = new ResizeObserver(resizeGlobe)
  resizeObserver.observe(globeContainer.value)
})

onActivated(async () => {
  await nextTick()
  resizeGlobe()
  resumeAutoRotate()
})

onDeactivated(() => {
  pauseAutoRotate()
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  globe?._destructor()
  globe = null
})
</script>

<template>
  <div
    ref="globeContainer"
    class="world-globe"
    @mouseenter="pauseAutoRotate"
    @mouseleave="resumeAutoRotate"
  ></div>
</template>

<style scoped>
.world-globe {
  width: 100%;
  height: 100%;
  cursor: grab;
  filter: drop-shadow(0 32px 70px rgba(0, 0, 0, 0.62));
}

.world-globe:active {
  cursor: grabbing;
}

.world-globe :deep(canvas) {
  display: block;
  outline: none;
}

</style>
