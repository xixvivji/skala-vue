<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import CityInfoPanel from '@/components/final/CityInfoPanel.vue'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { findCityById } from '@/data/cities'
import { getAirPollution, getCurrentWeather } from '@/api/openWeatherApi'
import { getCitySummary } from '@/api/wikipediaApi'

const route = useRoute()
const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()

const currentWeather = ref(null)
const airPollution = ref(null)
const cityGuide = ref(null)
const isWeatherLoading = ref(false)
const isGuideLoading = ref(false)
const errorMessage = ref('')
const guideErrorMessage = ref('')

const city = computed(() => findCityById(route.params.cityId))
const heroImageStyle = computed(() => {
  const imageUrl = cityGuide.value?.originalimage?.source || cityGuide.value?.thumbnail?.source
  return imageUrl ? { '--hero-image': `url("${imageUrl}")` } : {}
})

const isCurrentCityFavorite = computed(() => {
  return city.value ? favoriteStore.isFavorite(city.value.id) : false
})

const toggleCurrentCityFavorite = () => {
  if (city.value) favoriteStore.toggleFavorite(city.value.id)
}

const convertTemperature = (temperature) => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((temperature * 9) / 5 + 32)
  }
  return Math.round(temperature)
}

const displayTemperature = computed(() => {
  if (!currentWeather.value) return '-'
  return convertTemperature(currentWeather.value.main.temp)
})

const displayFeelsLike = computed(() => {
  if (!currentWeather.value) return '-'
  return convertTemperature(currentWeather.value.main.feels_like)
})

const displayMinTemperature = computed(() => {
  if (!currentWeather.value) return '-'
  return convertTemperature(currentWeather.value.main.temp_min)
})

const displayMaxTemperature = computed(() => {
  if (!currentWeather.value) return '-'
  return convertTemperature(currentWeather.value.main.temp_max)
})

const formatCityTime = (timestamp) => {
  if (!currentWeather.value || timestamp === undefined) return '-'

  const timezoneOffset = currentWeather.value.timezone
  const localDate = new Date((timestamp + timezoneOffset) * 1000)

  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'UTC',
    hour: '2-digit',
    minute: '2-digit',
  }).format(localDate)
}

const localTime = computed(() => formatCityTime(Math.floor(Date.now() / 1000)))
const sunriseTime = computed(() => formatCityTime(currentWeather.value?.sys?.sunrise))
const sunsetTime = computed(() => formatCityTime(currentWeather.value?.sys?.sunset))

const visibility = computed(() => {
  if (currentWeather.value?.visibility === undefined) return '-'
  return `${(currentWeather.value.visibility / 1000).toFixed(1)}km`
})

const weatherTip = computed(() => {
  if (!currentWeather.value) return ''

  const weatherId = currentWeather.value.weather[0].id
  const temperature = currentWeather.value.main.temp
  const aqi = airPollution.value?.main?.aqi

  if (aqi >= 4) return '대기질이 좋지 않아요. 야외 활동은 짧게 하고 실내 명소를 둘러보세요.'
  if (weatherId >= 200 && weatherId < 600) return '비가 올 수 있어요. 우산을 챙기고 실내 명소도 함께 계획해 보세요.'
  if (temperature >= 30) return '기온이 높아요. 한낮을 피해 이동하고 물을 충분히 준비하세요.'
  if (temperature <= 5) return '쌀쌀한 날씨예요. 따뜻한 겉옷을 챙기고 실내외 일정을 섞어 보세요.'
  if (weatherId >= 800 && weatherId <= 802) return '도시를 걷기 좋은 날씨예요. 대표 명소를 천천히 둘러보세요.'

  return '날씨 변화를 확인하면서 여유 있게 도시를 둘러보세요.'
})

const airQualityLabel = computed(() => {
  const labels = ['좋음', '양호', '보통', '나쁨', '매우 나쁨']
  const aqi = airPollution.value?.main?.aqi
  return aqi ? labels[aqi - 1] : '-'
})

const airQualityTagType = computed(() => {
  const tagTypes = ['success', 'success', 'warning', 'danger', 'danger']
  const aqi = airPollution.value?.main?.aqi
  return aqi ? tagTypes[aqi - 1] : 'info'
})

const getErrorMessage = (error) => {
  if (error.response?.status === 401) {
    return 'API 키가 유효하지 않거나 아직 활성화되지 않았습니다.'
  }
  if (error.response?.status === 429) {
    return 'API 호출 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.'
  }
  return error.response?.data?.message || error.message || '날씨 정보를 가져오지 못했습니다.'
}

const loadCityGuide = async () => {
  cityGuide.value = null
  guideErrorMessage.value = ''

  if (!city.value) return

  isGuideLoading.value = true

  try {
    cityGuide.value = await getCitySummary(city.value.wikipediaTitle || city.value.name)
  } catch (error) {
    guideErrorMessage.value = '도시 소개 정보를 가져오지 못했습니다.'
    console.error('Wikipedia API 요청 실패:', error)
  } finally {
    isGuideLoading.value = false
  }
}

const loadCityWeather = async () => {
  currentWeather.value = null
  airPollution.value = null
  errorMessage.value = ''

  if (!city.value) {
    errorMessage.value = '등록되지 않은 도시입니다.'
    return
  }

  isWeatherLoading.value = true

  try {
    const [currentData, airData] = await Promise.all([
      getCurrentWeather(city.value.lat, city.value.lon),
      getAirPollution(city.value.lat, city.value.lon),
    ])

    currentWeather.value = currentData
    airPollution.value = airData.list[0]
  } catch (error) {
    errorMessage.value = getErrorMessage(error)
    console.error('OpenWeather API 요청 실패:', error)
  } finally {
    isWeatherLoading.value = false
  }
}

const loadCityPage = async () => {
  await Promise.all([loadCityWeather(), loadCityGuide()])
}

watch(() => route.params.cityId, loadCityPage, { immediate: true })
</script>

<template>
  <section>
    <header v-if="city" class="city-hero" :style="heroImageStyle">
      <div class="hero-content">
        <p>{{ city.country }}</p>
        <h1>{{ city.name }}</h1>
        <p>현재 날씨와 대기질을 실제 API 데이터로 확인합니다.</p>
        <el-button
          class="favorite-button"
          :type="isCurrentCityFavorite ? 'warning' : 'default'"
          :plain="!isCurrentCityFavorite"
          @click="toggleCurrentCityFavorite"
        >
          {{ isCurrentCityFavorite ? '★ 저장됨' : '☆ 즐겨찾기 저장' }}
        </el-button>
      </div>
    </header>

    <CityInfoPanel class="city-guide">
      <template #header>
        <p class="card-label">도시 이야기 · Wikipedia API</p>
      </template>

      <el-skeleton v-if="isGuideLoading" class="guide-state" :rows="3" animated />

      <div v-else-if="cityGuide" class="guide-content">
        <div>
          <h2>{{ cityGuide.title }}</h2>
          <p v-text="cityGuide.extract"></p>
          <a :href="cityGuide.content_urls.desktop.page" target="_blank" rel="noopener">
            Wikipedia에서 더 보기
          </a>
        </div>
      </div>

      <p v-else class="guide-state">{{ guideErrorMessage }}</p>
    </CityInfoPanel>

    <div v-if="isWeatherLoading" class="panel state-panel">
      <el-skeleton :rows="4" animated />
    </div>

    <div v-else-if="errorMessage" class="panel state-panel error-state">
      <div>
        <el-alert
          title="날씨 정보를 표시할 수 없습니다."
          :description="errorMessage"
          type="error"
          show-icon
          :closable="false"
        />
        <el-button
          v-if="city"
          class="retry-button"
          @click="loadCityWeather"
        >
          다시 시도
        </el-button>
      </div>
    </div>

    <template v-else-if="currentWeather">
      <div class="weather-grid">
        <CityInfoPanel class="current-card">
          <template #header>
            <p class="card-label">현재 날씨</p>
          </template>

          <strong class="temperature">{{ displayTemperature }}{{ configStore.unitSymbol }}</strong>
          <p class="weather-description">{{ currentWeather.weather[0].description }}</p>
          <dl>
            <div v-show="configStore.showFeelsLike">
              <dt>체감 온도</dt>
              <dd>{{ displayFeelsLike }}{{ configStore.unitSymbol }}</dd>
            </div>
            <div>
              <dt>습도</dt>
              <dd>{{ currentWeather.main.humidity }}%</dd>
            </div>
            <div>
              <dt>풍속</dt>
              <dd>{{ currentWeather.wind.speed }}m/s</dd>
            </div>
            <div>
              <dt>최저 / 최고</dt>
              <dd>{{ displayMinTemperature }} / {{ displayMaxTemperature }}{{ configStore.unitSymbol }}</dd>
            </div>
          </dl>
        </CityInfoPanel>

        <CityInfoPanel class="air-card">
          <template #header>
            <p class="card-label">대기질</p>
          </template>

          <el-tag class="air-quality" :type="airQualityTagType" size="large" effect="dark">
            {{ airQualityLabel }}
          </el-tag>
          <dl>
            <div>
              <dt>미세먼지 PM10</dt>
              <dd>{{ airPollution.components.pm10 }}㎍/㎥</dd>
            </div>
            <div>
              <dt>초미세먼지 PM2.5</dt>
              <dd>{{ airPollution.components.pm2_5 }}㎍/㎥</dd>
            </div>
          </dl>
        </CityInfoPanel>
      </div>

      <div class="detail-grid">
        <CityInfoPanel class="city-profile-card">
          <template #header>
            <p class="card-label">도시 한눈에 보기</p>
          </template>

          <p class="city-atmosphere">{{ city.atmosphere }}</p>
          <dl>
            <div>
              <dt>현지 시각</dt>
              <dd>{{ localTime }}</dd>
            </div>
            <div>
              <dt>추천 방문 시기</dt>
              <dd>{{ city.bestSeason }}</dd>
            </div>
            <div>
              <dt>위치</dt>
              <dd>{{ city.lat.toFixed(2) }}, {{ city.lon.toFixed(2) }}</dd>
            </div>
          </dl>
          <div class="highlight-list">
            <span>대표 명소</span>
            <div>
              <el-tag v-for="highlight in city.highlights" :key="highlight" effect="plain">
                {{ highlight }}
              </el-tag>
            </div>
          </div>
        </CityInfoPanel>

        <CityInfoPanel class="travel-card">
          <template #header>
            <p class="card-label">오늘의 도시 안내</p>
          </template>

          <p class="weather-tip">{{ weatherTip }}</p>
          <dl>
            <div>
              <dt>일출 / 일몰</dt>
              <dd>{{ sunriseTime }} / {{ sunsetTime }}</dd>
            </div>
            <div>
              <dt>기압</dt>
              <dd>{{ currentWeather.main.pressure }}hPa</dd>
            </div>
            <div>
              <dt>가시거리</dt>
              <dd>{{ visibility }}</dd>
            </div>
            <div>
              <dt>구름량</dt>
              <dd>{{ currentWeather.clouds.all }}%</dd>
            </div>
          </dl>
        </CityInfoPanel>
      </div>

    </template>
  </section>
</template>

<style scoped>
.city-hero {
  min-height: min(58vh, 560px);
  margin: 28px 0 20px;
  padding: clamp(28px, 6vw, 70px);
  display: flex;
  align-items: flex-end;
  border: 1px solid var(--line);
  border-radius: 28px;
  overflow: hidden;
  background-image:
    linear-gradient(180deg, rgba(5, 7, 9, 0.12) 0%, rgba(5, 7, 9, 0.34) 42%, rgba(5, 7, 9, 0.94) 100%),
    var(--hero-image, radial-gradient(circle at 70% 20%, #334158, #101316 62%));
  background-position: center;
  background-size: cover;
  box-shadow: inset 0 -120px 140px rgba(0, 0, 0, 0.26);
}

.hero-content {
  max-width: 760px;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.72);
}

.hero-content > p:first-child {
  color: var(--lime);
  font-size: 0.78rem;
  font-weight: 850;
  letter-spacing: 0.1em;
}

.hero-content h1 {
  margin: 10px 0 12px;
  color: #fff;
  font-size: clamp(3.5rem, 9vw, 7.5rem);
  font-weight: 500;
  line-height: 0.9;
  letter-spacing: -0.06em;
}

.hero-content > p:last-of-type {
  color: rgba(255, 255, 255, 0.82);
}

.favorite-button {
  margin-top: 18px;
  border-radius: 999px;
  font-weight: 800;
}

.state-panel {
  min-height: 220px;
  display: grid;
  place-items: center;
  text-align: center;
}

.city-guide {
  margin-bottom: 20px;
}

.guide-content {
  margin-top: 14px;
}

.guide-content h2 {
  margin-bottom: 10px;
}

.guide-content p {
  line-height: 1.7;
}

.guide-content a {
  display: inline-block;
  margin-top: 12px;
  font-weight: 800;
}

.guide-state {
  margin-top: 14px;
  color: #62748a;
}

.error-state {
  padding: 24px;
}

.error-state > div {
  width: min(100%, 560px);
}

.retry-button {
  margin-top: 14px;
}

.weather-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
  margin-bottom: 20px;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
  margin-bottom: 40px;
}

.city-atmosphere,
.weather-tip {
  min-height: 58px;
  margin: 6px 0 18px;
  color: #34455a;
  font-size: 1.05rem;
  line-height: 1.65;
}

.weather-tip {
  padding: 16px;
  border-radius: 14px;
  background: #f3f7ec;
  color: #34431f;
}

.highlight-list {
  margin-top: 20px;
}

.highlight-list > span {
  display: block;
  margin-bottom: 10px;
  color: #62748a;
}

.highlight-list > div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.card-label {
  color: #62748a;
  font-weight: 800;
}

.temperature {
  display: block;
  margin: 14px 0 0;
  font-size: 4.8rem;
  font-weight: 900;
  line-height: 1;
}

.weather-description {
  margin: 8px 0 26px;
  font-size: 1.15rem;
}

.air-quality {
  margin: 14px 0 28px;
  font-weight: 800;
}

dl > div {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  padding: 10px 0;
  border-bottom: 1px solid #e8edf3;
}

dt {
  color: #62748a;
}

dd {
  font-weight: 800;
}

@media (max-width: 800px) {
  .weather-grid,
  .detail-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 520px) {
  .weather-grid,
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .city-hero {
    min-height: 440px;
    margin-top: 12px;
  }
}
</style>
