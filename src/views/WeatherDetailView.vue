<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()
const cityData = ref(null)

const mockDetails = {
  city_01: { name: '서울특별시', temp: 28, feelsLike: 30, status: '맑음', humidity: 65, wind: '2.5m/s' },
  city_02: { name: '경기도 수원시', temp: 24, feelsLike: 23, status: '비', humidity: 80, wind: '4.1m/s' },
  city_03: { name: '부산광역시', temp: 26, feelsLike: 28, status: '구름', humidity: 75, wind: '5.0m/s' },
  city_04: { name: '울산광역시', temp: 31, feelsLike: 33, status: '맑음', humidity: 60, wind: '3.2m/s' },
}

onMounted(() => {
  cityData.value = mockDetails[route.params.cityId] ?? null
})

const displayTemp = computed(() => {
  if (!cityData.value) return 0
  if (configStore.unit === 'fahrenheit') {
    return Math.round((cityData.value.temp * 9) / 5 + 32)
  }
  return cityData.value.temp
})

const displayFeelsLike = computed(() => {
  if (!cityData.value) return 0
  if (configStore.unit === 'fahrenheit') {
    return Math.round((cityData.value.feelsLike * 9) / 5 + 32)
  }
  return cityData.value.feelsLike
})
</script>

<template>
  <section class="detail-container">
    <h3>📊 지역별 상세 기상 관측 정보</h3>
    <hr />

    <div v-if="cityData" class="info-card">
      <h4>📍 지정 지역: {{ cityData.name }}</h4>
      <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <p v-show="configStore.showFeelsLike">체감 온도: {{ displayFeelsLike }}{{ configStore.unitSymbol }}</p>
      <p>날씨: {{ cityData.status }}</p>
      <p>습도: {{ cityData.humidity }}%</p>
      <p>풍속: {{ cityData.wind }}</p>
    </div>

    <p v-else>해당 도시의 날씨 정보가 없습니다.</p>
    <button @click="router.push('/weather')">← 날씨 대시보드로 돌아가기</button>
  </section>
</template>

<style scoped>
.detail-container,
.info-card {
  padding: 15px;
  color: #20252b;
  background: #f8f9fa;
  border-radius: 6px;
}

.info-card {
  margin: 15px 0;
  background: #f1f2f6;
}
</style>
