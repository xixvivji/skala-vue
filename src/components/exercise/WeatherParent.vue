<script setup>
import { ref, computed, watch, watchEffect } from 'vue'
// 1. 컴포넌트 파일명 국룰 표기법(PascalCase) 매칭 수입
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'
import WeatherSummary from './WeatherSummary.vue'
import SelectedCitySummary from './SelectedCitySummary.vue'

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, feelsLike: 30, status: '맑음', humidity: 65 },
  { id: 'city_02', name: '수원', temp: 24, feelsLike: 23, status: '비', humidity: 80 },
  { id: 'city_03', name: '부산', temp: 26, feelsLike: 28, status: '구름', humidity: 75 },
  { id: 'city_04', name: '울산', temp: 31, feelsLike: 33, status: '맑음', humidity: 60 },
])

const searchQuery = ref('')
const selectedCityInfo = ref(null)
const showHumidity = ref(true)

// 기존 핵심 비즈니스 로직(computed, watch)의 소유권은 안전하게 부모 콘텍스트가 격리 유지
const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return weatherList.value
  return weatherList.value.filter((item) => item.name.includes(query))
})

const averageTemperature = computed(() => {
  if (filteredWeatherList.value.length === 0) return 0
  const total = filteredWeatherList.value.reduce((sum, city) => sum + city.temp, 0)
  return Math.round(total / filteredWeatherList.value.length)
})

const selectedCityMessage = computed(() => (selectedCityInfo.value ? `${selectedCityInfo.value.name}이 선택되었습니다.` : '카드를 클릭하거나 검색해 보세요.'))

watch(selectedCityInfo, (newInfo) => {
  if (newInfo) {
    console.log(`👁️‍🗨️ [watch 감지] 상태 바 문구가 업데이트되었습니다 -> "${newInfo.name}이 선택되었습니다."`)
  }
})

watch(showHumidity, (isVisible) => {
  console.log(`💧 [watch 감지] 습도 정보 표시 여부: ${isVisible}`)
})

watchEffect(() => {
  console.log(`🤖 [watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 API 데이터를 필터링합니다.`)
})

const showDetail = (city) => {
  window.alert(`${city.name}의 날씨 정보\n현재 기온: ${city.temp}°C\n체감 온도: ${city.feelsLike}°C\n날씨: ${city.status}\n습도: ${city.humidity}%`)
}
</script>

<template>
  <div v-cloak class="dashboard-wrapper">
    <BaseDashboardCard>
      <template v-slot:header>
        <h3>🔍 도시 검색</h3>
      </template>

      <template #default>
        <SearchBar :current-query="searchQuery" @update-query="(val) => (searchQuery = val)" />
        <WeatherSummary :average-temperature="averageTemperature" :show-humidity="showHumidity" @update-humidity="(value) => (showHumidity = value)" />
      </template>
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template v-slot:header>
        <h3 v-once>🏙️ 지역별 날씨 현황</h3>
      </template>

      <template #default>
        <WeatherCard
          v-for="item in filteredWeatherList"
          :key="item.id"
          v-memo="[item, showHumidity]"
          :city-item="item"
          :show-humidity="showHumidity"
          @select-card="(city) => (selectedCityInfo = city)"
          @click-detail="showDetail"
        />

        <p v-if="filteredWeatherList.length === 0" class="empty-message">😭 검색 결과와 일치하는 도시가 없습니다.</p>
      </template>
    </BaseDashboardCard>

    <SelectedCitySummary :selected-city="selectedCityInfo" />
    <div class="status-bar" v-text="selectedCityMessage"></div>
  </div>
</template>

<style scoped>
[v-cloak] {
  display: none;
}

.dashboard-wrapper {
  width: 600px;
  margin: 0 auto;
}

.empty-message {
  padding: 10px 0;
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
</style>
