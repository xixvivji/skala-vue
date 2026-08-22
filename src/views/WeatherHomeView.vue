<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '@/stores/favoriteStore'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import SelectedCitySummary from '../components/exercise/SelectedCitySummary.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import WeatherSummary from '../components/exercise/WeatherSummary.vue'

const router = useRouter()
const favoriteStore = useFavoriteStore()

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, feelsLike: 30, status: '맑음', humidity: 65 },
  { id: 'city_02', name: '수원', temp: 24, feelsLike: 23, status: '비', humidity: 80 },
  { id: 'city_03', name: '부산', temp: 26, feelsLike: 28, status: '구름', humidity: 75 },
  { id: 'city_04', name: '울산', temp: 31, feelsLike: 33, status: '맑음', humidity: 60 },
])

const searchQuery = ref('')
const selectedCityInfo = ref(null)
const showHumidity = ref(true)

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return weatherList.value
  return weatherList.value.filter((city) => city.name.includes(query))
})

const averageTemperature = computed(() => {
  if (filteredWeatherList.value.length === 0) return 0
  const total = filteredWeatherList.value.reduce((sum, city) => sum + city.temp, 0)
  return Math.round(total / filteredWeatherList.value.length)
})

const selectedCityMessage = computed(() => (selectedCityInfo.value ? `${selectedCityInfo.value.name}이 선택되었습니다.` : '카드를 클릭하거나 검색해 보세요.'))

watch(selectedCityInfo, (city) => {
  if (city) console.log(`👁️‍🗨️ [watch 감지] ${city.name}이 선택되었습니다.`)
})

watch(showHumidity, (isVisible) => {
  console.log(`💧 [watch 감지] 습도 정보 표시 여부: ${isVisible}`)
})

watchEffect(() => {
  console.log(`🤖 [watchEffect 자동 호출] 현재 검색어: ${searchQuery.value}`)
})

const moveToDetail = (city) => {
  router.push(`/weather/${city.id}`)
}
</script>

<template>
  <div v-cloak class="weather-home">
    <BaseDashboardCard>
      <SearchBar :current-query="searchQuery" @update-query="(value) => (searchQuery = value)" />
      <WeatherSummary :average-temperature="averageTemperature" :show-humidity="showHumidity" @update-humidity="(value) => (showHumidity = value)" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template v-slot:header>
        <h3 v-once>🏙️ 지역별 날씨 현황</h3>
      </template>

      <p class="favorite-count">⭐ 즐겨찾기 도시: {{ favoriteStore.favoriteCount }}곳</p>

      <WeatherCard
        v-for="city in filteredWeatherList"
        :key="city.id"
        v-memo="[city, showHumidity]"
        :city-item="city"
        :show-humidity="showHumidity"
        @select-card="(selectedCity) => (selectedCityInfo = selectedCity)"
        @click-detail="moveToDetail"
      />

      <p v-if="filteredWeatherList.length === 0" class="empty-message">😭 검색 결과와 일치하는 도시가 없습니다.</p>
    </BaseDashboardCard>

    <SelectedCitySummary :selected-city="selectedCityInfo" />
    <div class="status-bar" v-text="selectedCityMessage"></div>
  </div>
</template>

<style scoped>
[v-cloak] {
  display: none;
}

.weather-home {
  width: min(100%, 720px);
  margin: 0 auto;
  padding: 64px 0;
  color: #20252b;
}

.empty-message {
  color: #e74c3c;
  text-align: center;
}

.status-bar {
  padding: 10px;
  color: #2e7d32;
  font-weight: bold;
  text-align: center;
  background: #e8f5e9;
  border-radius: 6px;
}

.favorite-count {
  color: #6c5ce7;
}
</style>
