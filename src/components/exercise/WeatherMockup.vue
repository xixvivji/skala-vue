<script setup>
import { computed, ref } from 'vue'

// 4일차 API 연동을 대비한 가상의 백엔드 데이터 배열 (v-for 및 :key 실습용)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, feelsLike: 30, status: '맑음', humidity: 65 },
  { id: 'city_02', name: '수원', temp: 24, feelsLike: 23, status: '비', humidity: 80 },
  { id: 'city_03', name: '부산', temp: 26, feelsLike: 28, status: '구름', humidity: 75 },
  { id: 'city_04', name: '울산', temp: 31, feelsLike: 33, status: '맑음', humidity: 60 },
])

// 검색어 및 알림창 제어용 데이터 (v-model 대용 한글 처리 및 이벤트 실습용)
const searchQuery = ref('')
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')
const showHumidity = ref(true)
const hoveredCityId = ref(null)

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return weatherList.value
  return weatherList.value.filter((item) => item.name.includes(query))
})

// 알림 대행 함수 (window 객체 격리 우회)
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

      <p v-if="filteredWeatherList.length === 0">검색 결과와 일치하는 도시가 없습니다.</p>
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
