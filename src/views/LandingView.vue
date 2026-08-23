<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import WorldGlobe from '@/components/final/WorldGlobe.vue'
import { cities } from '@/data/cities'

const router = useRouter()
const globeRef = ref(null)

const handleCitySelect = (city) => {
  router.push(`/city/${city.id}`)
}

const resetGlobeView = () => {
  globeRef.value?.resetView()
}
</script>

<template>
  <section class="minimal-hero">
    <div class="stars"></div>

    <div class="hero-content">
      <h1>나의 운명의 도시 찾기</h1>

      <WorldGlobe
        ref="globeRef"
        v-memo="[cities.length]"
        class="globe"
        :city-items="cities"
        @select-city="handleCitySelect"
      />

      <button class="reset-globe-button" type="button" @click="resetGlobeView">초기 위치</button>
      <RouterLink to="/destiny" class="start-button">시작하기</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.minimal-hero {
  position: relative;
  isolation: isolate;
  min-height: calc(100vh - 110px);
  overflow: hidden;
  display: grid;
  place-items: center;
  border: 1px solid var(--line-bright);
  border-radius: 28px;
  background:
    radial-gradient(circle at 50% 50%, rgba(112, 139, 174, 0.18), transparent 34rem),
    linear-gradient(180deg, #111419 0%, #08090b 70%);
}

.minimal-hero::before,
.minimal-hero::after {
  position: absolute;
  z-index: -1;
  content: '';
  border-radius: 50%;
  filter: blur(85px);
  pointer-events: none;
}

.minimal-hero::before {
  top: -24%;
  right: -8%;
  width: 52%;
  height: 62%;
  background: rgba(77, 111, 163, 0.17);
}

.minimal-hero::after {
  bottom: -32%;
  left: -10%;
  width: 48%;
  height: 58%;
  background: rgba(105, 75, 142, 0.12);
}

.stars,
.stars::before {
  position: absolute;
  inset: 0;
  content: '';
  pointer-events: none;
  background-image:
    radial-gradient(circle, rgba(255, 255, 255, 0.62) 0 1px, transparent 1.5px),
    radial-gradient(circle, rgba(185, 211, 255, 0.52) 0 1px, transparent 1.5px),
    radial-gradient(circle, rgba(255, 255, 255, 0.3) 0 0.7px, transparent 1.2px);
  background-position: 18px 24px, 54px 82px, 101px 38px;
  background-size: 127px 127px, 193px 193px, 83px 83px;
}

.stars::before {
  opacity: 0.5;
  transform: scale(0.72) rotate(7deg);
  animation: star-drift 42s linear infinite;
}

.stars::after {
  position: absolute;
  top: 23%;
  left: -18%;
  width: 130px;
  height: 1px;
  content: '';
  opacity: 0;
  background: linear-gradient(90deg, transparent, rgba(215, 231, 255, 0.75), transparent);
  box-shadow: 0 0 8px rgba(196, 220, 255, 0.5);
  transform: rotate(-18deg);
  animation: shooting-star 9s ease-in-out infinite 2s;
}

.hero-content {
  position: relative;
  z-index: 1;
  width: 100%;
  min-height: calc(100vh - 112px);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

h1 {
  position: absolute;
  top: clamp(14px, 2.5vh, 24px);
  left: 50%;
  z-index: 3;
  width: 100%;
  color: #f4f5f6;
  font-size: clamp(1.65rem, 3.5vw, 3.6rem);
  font-weight: 430;
  line-height: 1;
  letter-spacing: -0.06em;
  text-align: center;
  text-shadow: 0 8px 44px rgba(0, 0, 0, 0.9);
  transform: translateX(-50%);
  pointer-events: none;
}

.globe {
  position: absolute;
  inset: 0;
  z-index: 2;
}

.start-button {
  position: absolute;
  bottom: clamp(22px, 4vh, 42px);
  left: 50%;
  z-index: 4;
  min-width: 132px;
  min-height: 46px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 999px;
  color: #0b0d0f;
  background: #f4f5f6;
  font-size: 0.86rem;
  font-weight: 800;
  transition: 200ms ease;
  transform: translateX(-50%);
}

.reset-globe-button {
  position: absolute;
  right: clamp(22px, 4vw, 48px);
  bottom: clamp(26px, 4vh, 44px);
  z-index: 4;
  min-height: 38px;
  padding: 0 15px;
  border: 1px solid var(--line-bright);
  border-radius: 999px;
  color: var(--ink);
  background: rgba(17, 19, 21, 0.76);
  font-size: 0.74rem;
  font-weight: 700;
  backdrop-filter: blur(12px);
}

.reset-globe-button:hover {
  border-color: var(--lime);
  color: var(--lime);
}

.start-button:hover {
  border-color: var(--lime);
  background: var(--lime);
  transform: translate(-50%, -3px);
}

@keyframes star-drift {
  to {
    transform: translate3d(34px, 18px, 0) scale(0.72) rotate(7deg);
  }
}

@keyframes shooting-star {
  0%,
  70% {
    left: -18%;
    opacity: 0;
  }

  73% {
    opacity: 1;
  }

  84% {
    left: 112%;
    opacity: 0;
  }

  100% {
    left: 112%;
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stars::before,
  .stars::after {
    animation: none;
  }
}

@media (max-width: 640px) {
  .minimal-hero,
  .hero-content {
    min-height: calc(100vh - 164px);
  }

  h1 {
    top: 12px;
    padding: 0 16px;
    font-size: clamp(1.55rem, 7vw, 2.3rem);
  }

  .start-button {
    bottom: 18px;
  }

  .reset-globe-button {
    right: 14px;
    bottom: 22px;
  }
}
</style>
