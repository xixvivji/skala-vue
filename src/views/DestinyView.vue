<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getAirPollution, getCurrentWeather } from '@/api/openWeatherApi'
import { cities } from '@/data/cities'
import { useConfigStore } from '@/stores/configStore'

const router = useRouter()
const configStore = useConfigStore()

const userName = ref('')
const birthDate = ref('')
const recommendedCity = ref(null)
const currentWeather = ref(null)
const airPollution = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')

const airQualityLabel = computed(() => {
  const labels = ['좋음', '양호', '보통', '나쁨', '매우 나쁨']
  const aqi = airPollution.value?.main?.aqi
  return aqi ? labels[aqi - 1] : '-'
})

const displayTemperature = computed(() => {
  const temperature = currentWeather.value?.main?.temp
  if (temperature === undefined) return '-'

  if (configStore.unit === 'fahrenheit') {
    return Math.round((temperature * 9) / 5 + 32)
  }

  return Math.round(temperature)
})

const recommendationReason = computed(() => {
  if (!recommendedCity.value || !birthDate.value) return ''

  const month = Number(birthDate.value.split('-')[1])
  const season =
    month >= 3 && month <= 5
      ? '새로운 시작을 즐기는 봄의 기운'
      : month >= 6 && month <= 8
        ? '활기차고 자유로운 여름의 기운'
        : month >= 9 && month <= 11
          ? '깊이 있고 감성적인 가을의 기운'
          : '차분하면서도 단단한 겨울의 기운'

  return `${userName.value}님의 ${season}과 ${recommendedCity.value.name}의 분위기가 잘 어울려요.`
})

const createSeed = (value) => {
  let seed = 0

  for (const character of value) {
    seed = (seed * 31 + character.codePointAt(0)) >>> 0
  }

  return seed
}

const isFutureDate = (date) => date.getTime() > Date.now()

const getErrorMessage = (error) => {
  return error.response?.data?.message || error.message || '날씨 정보를 가져오지 못했습니다.'
}

const findDestinyCity = async () => {
  if (!userName.value || !birthDate.value) {
    ElMessage.warning('이름과 생년월일을 모두 입력해 주세요.')
    return
  }

  const seed = createSeed(`${userName.value.trim()}-${birthDate.value}`)
  recommendedCity.value = cities[seed % cities.length]
  currentWeather.value = null
  airPollution.value = null
  errorMessage.value = ''
  isLoading.value = true

  try {
    const [weatherData, airData] = await Promise.all([
      getCurrentWeather(recommendedCity.value.lat, recommendedCity.value.lon),
      getAirPollution(recommendedCity.value.lat, recommendedCity.value.lon),
    ])

    currentWeather.value = weatherData
    airPollution.value = airData.list[0]
  } catch (error) {
    errorMessage.value = getErrorMessage(error)
  } finally {
    isLoading.value = false
  }
}

const resetRecommendation = () => {
  userName.value = ''
  birthDate.value = ''
  recommendedCity.value = null
  currentWeather.value = null
  airPollution.value = null
  errorMessage.value = ''
}

const goToCityDetail = () => {
  router.push(`/city/${recommendedCity.value.id}`)
}
</script>

<template>
  <section class="destiny-page">
    <el-form
      v-if="!recommendedCity"
      class="destiny-form"
      label-position="top"
      @submit.prevent="findDestinyCity"
    >
      <header>
        <span>DESTINY CITY</span>
        <h1>당신을 알려주세요.</h1>
        <p>두 가지 정보로 어울리는 도시를 찾아드릴게요.</p>
      </header>

      <el-form-item label="이름" required>
        <el-input
          v-model.trim="userName"
          size="large"
          placeholder="이름을 입력하세요"
          maxlength="20"
          clearable
          @keyup.enter="findDestinyCity"
        />
      </el-form-item>

      <el-form-item label="생년월일" required>
        <el-date-picker
          v-model="birthDate"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="생년월일을 선택하세요"
          size="large"
          :disabled-date="isFutureDate"
        />
      </el-form-item>

      <el-button
        class="submit-button"
        native-type="submit"
        size="large"
        :loading="isLoading"
      >
        운명의 도시 찾기
      </el-button>
    </el-form>

    <article v-else class="destiny-result">
      <p class="result-label">YOUR DESTINY CITY</p>
      <p class="country">{{ recommendedCity.country }}</p>
      <h1>{{ recommendedCity.name }}</h1>
      <p class="reason">{{ recommendationReason }}</p>

      <div v-if="isLoading" class="weather-state">
        <el-skeleton :rows="3" animated />
      </div>

      <el-alert
        v-else-if="errorMessage"
        title="실시간 정보를 불러오지 못했습니다."
        :description="errorMessage"
        type="error"
        show-icon
        :closable="false"
      />

      <div v-else-if="currentWeather" class="weather-summary">
        <div>
          <span>현재 날씨</span>
          <strong>{{ currentWeather.weather[0].description }}</strong>
        </div>
        <div>
          <span>현재 기온</span>
          <strong>{{ displayTemperature }}{{ configStore.unitSymbol }}</strong>
        </div>
        <div>
          <span>습도</span>
          <strong>{{ currentWeather.main.humidity }}%</strong>
        </div>
        <div>
          <span>대기질</span>
          <strong>{{ airQualityLabel }}</strong>
        </div>
      </div>

      <div class="result-actions">
        <el-button class="detail-button" size="large" @click="goToCityDetail">
          {{ recommendedCity.name }} 자세히 보기
        </el-button>
        <el-button class="reset-button" size="large" @click="resetRecommendation">
          다시 찾기
        </el-button>
      </div>
    </article>
  </section>
</template>

<style scoped>
.destiny-page {
  min-height: calc(100vh - 110px);
  display: grid;
  place-items: center;
  padding: 40px 0;
}

.destiny-form,
.destiny-result {
  width: min(100%, 620px);
  padding: clamp(28px, 5vw, 54px);
  border: 1px solid var(--line-bright);
  border-radius: 28px;
  background:
    radial-gradient(circle at 80% 5%, rgba(139, 184, 255, 0.14), transparent 18rem),
    var(--surface);
}

header {
  margin-bottom: 38px;
}

header > span,
.result-label {
  color: var(--lime);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

h1 {
  margin: 14px 0 10px;
  color: var(--ink);
  font-size: clamp(2.2rem, 6vw, 4.5rem);
  font-weight: 470;
  line-height: 1;
  letter-spacing: -0.055em;
}

header p,
.reason {
  color: var(--muted);
  line-height: 1.7;
}

.destiny-form :deep(.el-form-item__label) {
  color: #aeb4bc;
  font-size: 0.78rem;
  font-weight: 700;
}

.destiny-form :deep(.el-form-item) {
  margin-top: 22px;
  margin-bottom: 0;
}

.destiny-form :deep(.el-input),
.destiny-form :deep(.el-date-editor) {
  width: 100%;
}

.destiny-form :deep(.el-input__wrapper) {
  min-height: 52px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.045);
  box-shadow: 0 0 0 1px var(--line) inset;
}

.destiny-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px rgba(223, 255, 143, 0.72) inset;
}

.destiny-form :deep(.el-input__inner) {
  color: var(--ink);
}

.submit-button,
.detail-button {
  width: 100%;
  min-height: 52px;
  border: 0;
  border-radius: 999px;
  color: #0b0d0f;
  background: #f4f5f6;
  font-weight: 850;
  transition: 200ms ease;
}

.submit-button {
  margin-top: 30px;
}

.submit-button:hover,
.detail-button:hover {
  border-color: var(--lime);
  color: #0b0d0f;
  background: var(--lime);
  transform: translateY(-2px);
}

.country {
  margin-top: 26px;
  color: var(--blue);
  font-weight: 750;
}

.weather-state,
.weather-summary,
.destiny-result :deep(.el-alert) {
  margin-top: 34px;
}

.weather-summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}

.weather-summary > div {
  padding: 20px;
  display: grid;
  gap: 6px;
  border-right: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.weather-summary > div:nth-child(2n) {
  border-right: 0;
}

.weather-summary > div:nth-last-child(-n + 2) {
  border-bottom: 0;
}

.weather-summary span {
  color: var(--muted);
  font-size: 0.75rem;
}

.weather-summary strong {
  font-size: 1.05rem;
}

.result-actions {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  margin-top: 28px;
}

.reset-button {
  min-height: 52px;
  margin: 0;
  border-color: var(--line-bright);
  border-radius: 999px;
  color: var(--ink);
  background: transparent;
}

@media (max-width: 560px) {
  .weather-summary,
  .result-actions {
    grid-template-columns: 1fr;
  }

  .weather-summary > div {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }

  .weather-summary > div:nth-last-child(2) {
    border-bottom: 1px solid var(--line);
  }
}
</style>
