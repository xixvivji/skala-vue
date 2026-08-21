<script setup>
import { ref, computed, watch, watchEffect } from 'vue'

// 1. [1일차 데이터] 가상의 백엔드 데이터 배열
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, feelsLike: 30, status: '맑음', humidity: 65 },
  { id: 'city_02', name: '수원', temp: 24, feelsLike: 23, status: '비', humidity: 80 },
  { id: 'city_03', name: '부산', temp: 26, feelsLike: 28, status: '구름', humidity: 75 },
  { id: 'city_04', name: '울산', temp: 31, feelsLike: 33, status: '맑음', humidity: 60 },
])

// 2. [1일차 데이터] 검색어 및 알림창 제어용 데이터
const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')
const showHumidity = ref(true)
const hoveredCityId = ref(null)

// 3. [2일차 추가] computed를 활용한 실시간 검색 필터링 연산기 (★핵심)
const filteredWeatherList = computed(() => {
  // 사용자가 입력한 검색어의 앞뒤 공백을 제거합니다.
  const query = searchQuery.value.trim()

  // 검색어가 비어있다면 원본 weatherList를 그대로 보여줍니다.
  if (!query) {
    return weatherList.value
  }

  // 검색어가 포함된 도시만 칼같이 필터링하여 실시간으로 뱉어냅니다.
  return weatherList.value.filter((item) => item.name.includes(query))
})

// 본인만의 computed: 현재 검색 결과의 평균 기온
const averageTemperature = computed(() => {
  if (filteredWeatherList.value.length === 0) return 0

  const total = filteredWeatherList.value.reduce((sum, city) => sum + city.temp, 0)
  return Math.round(total / filteredWeatherList.value.length)
})

// 4. [2일차 추가] watch를 활용한 선택 도시 추적 센서
// selectedCityInfo의 문구 변화를 감시하여 후속 로그를 처리합니다.
watch(selectedCityInfo, (newInfo) => {
  console.log(`👁️‍🗨️ [watch 감지] 상태 바 문구가 업데이트되었습니다 -> "${newInfo}"`)
})

// 본인만의 watcher: 습도 표시 상태 변화 감시
watch(showHumidity, (isVisible) => {
  console.log(`💧 [watch 감지] 습도 정보 표시 여부: ${isVisible}`)
})

// 5. [2일차 추가] watchEffect를 활용한 자동 의존성 API 로그 시뮬레이션
// 타이핑할 때마다 변하는 searchQuery를 AI CCTV처럼 자동 추적합니다.
watchEffect(() => {
  console.log(`🤖 [watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 API 데이터를 필터링합니다.`)
})

// 알림 대행 함수
const showDetail = (city) => {
  window.alert(
    `${city.name}의 날씨 정보\n현재 기온: ${city.temp}°C\n체감 온도: ${city.feelsLike}°C\n날씨: ${city.status}\n습도: ${city.humidity}%`,
  )
}
</script>

<template>
  <div v-cloak class="dashboard-wrapper">
    <section class="search-box">
      <h3 v-once>🔍 도시 검색</h3>
      <input
        type="text"
        :value="searchQuery"
        placeholder="검색할 도시 이름 입력"
        @input="(e) => (searchQuery = e.target.value)"
        @keyup.esc="searchQuery = ''"
      />
      <p>
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </p>
      <label class="humidity-toggle">
        <input v-model="showHumidity" type="checkbox" />
        습도 표시
      </label>
      <p>검색 결과 평균 기온: {{ averageTemperature }}°C</p>
    </section>

    <section class="list-box">
      <h3>🏙️ 지역별 날씨 현황</h3>

      <div
        v-for="item in filteredWeatherList"
        :key="item.id"
        v-memo="[item, showHumidity, hoveredCityId]"
        class="weather-card"
        @click="selectedCityInfo = `${item.name}이 선택되었습니다.`"
        @mouseenter="hoveredCityId = item.id"
        @mouseleave="hoveredCityId = null"
      >
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>

        <span v-if="item.temp >= 30" class="badge hot">🔥🔥 매우 더움</span>
        <span v-else-if="item.temp >= 25" class="badge hot">🔥 더움 (25도 이상)</span>
        <span v-else class="badge cool">❄️ 선선함 (25도 미만)</span>

        <p>체감 온도: {{ item.feelsLike }}°C</p>
        <p v-show="showHumidity">습도: {{ item.humidity }}%</p>
        <small v-show="hoveredCityId === item.id">카드를 클릭하면 도시가 선택됩니다.</small>

        <button class="btn-detail" @click.stop="showDetail(item)">상세보기</button>
      </div>

      <p v-if="filteredWeatherList.length === 0" style="text-align: center; color: #e74c3c; padding: 10px 0">😭 검색 결과와 일치하는 도시가 없습니다.</p>
    </section>

    <div class="status-bar" v-text="selectedCityInfo"></div>
  </div>
</template>

<style scoped>
.humidity-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
}

.humidity-toggle input {
  width: auto;
}

.weather-card small {
  display: block;
  margin-top: 8px;
}
</style>
