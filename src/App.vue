<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import UnitToggler from '@/components/exercise/UnitToggler.vue'
import CitySearch from '@/components/final/CitySearch.vue'

const route = useRoute()
const isPracticeRoute = computed(() => route.path.startsWith('/practice/'))
</script>

<template>
  <div v-cloak class="site-shell">
    <div class="announcement">
      <span class="live-dot"></span>
      나의 운명의 도시 찾기
      <span class="announcement-divider"></span>
      도시의 날씨와 문화를 한 장면에서
    </div>

    <header class="site-header">
      <RouterLink to="/" class="brand" aria-label="홈으로 이동">
        <span class="brand-mark"><i></i></span>
        <span v-once>CITYVERSE</span>
      </RouterLink>

      <nav class="navigation" aria-label="주요 메뉴">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/destiny">Destiny</RouterLink>
        <RouterLink to="/favorites">Saved</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>

      <div v-if="!isPracticeRoute" class="header-actions">
        <CitySearch />
        <UnitToggler />
      </div>
    </header>

    <main class="site-main">
      <RouterView v-slot="{ Component }">
        <KeepAlive include="LandingView">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </main>

    <footer class="site-footer">
      <span>CITYVERSE</span>
      <p>Weather becomes a way to discover the world.</p>
      <span>Vue · OpenWeather</span>
    </footer>
  </div>
</template>

<style scoped>
.header-actions {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
