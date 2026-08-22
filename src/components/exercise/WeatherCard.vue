<script setup>
import { computed, ref } from 'vue'
import { useConfigStore } from '@/stores/configStore'
import { useFavoriteStore } from '@/stores/favoriteStore'

// 1. 상위로부터 단방향 주입받을 객체 데이터 규격 검수 (매크로)
const props = defineProps({
  cityItem: {
    type: Object,
    required: true,
  },
  showHumidity: {
    type: Boolean,
    default: true,
  },
})

// 2. 상위로 송신할 두 가지 경로의 커스텀 이벤트 식별자 등록 (매크로)
const emit = defineEmits(['select-card', 'click-detail'])
const isHovered = ref(false)
const configStore = useConfigStore()
const favoriteStore = useFavoriteStore()

const displayTemp = computed(() => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((props.cityItem.temp * 9) / 5 + 32)
  }
  return props.cityItem.temp
})

const displayFeelsLike = computed(() => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((props.cityItem.feelsLike * 9) / 5 + 32)
  }
  return props.cityItem.feelsLike
})
</script>

<template>
  <div class="weather-card" @click="emit('select-card', cityItem)" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
    <h4>{{ cityItem.name }} ({{ cityItem.status }})</h4>
    <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>

    <span v-if="cityItem.temp >= 30" class="badge boiling">🔥🔥 매우 더움</span>
    <span v-else-if="cityItem.temp >= 25" class="badge hot">🔥 더움</span>
    <span v-else class="badge cool">❄️ 선선함</span>

    <p v-show="configStore.showFeelsLike">체감 온도: {{ displayFeelsLike }}{{ configStore.unitSymbol }}</p>
    <p v-show="showHumidity">습도: {{ cityItem.humidity }}%</p>
    <small v-show="isHovered">카드를 클릭하면 도시가 선택됩니다.</small>

    <button class="btn-favorite" :aria-label="`${cityItem.name} 즐겨찾기 변경`" @click.stop="favoriteStore.toggleFavorite(cityItem.id)">
      {{ favoriteStore.isFavorite(cityItem.id) ? '★ 즐겨찾기' : '☆ 즐겨찾기' }}
    </button>
    <button class="btn-detail" @click.stop="emit('click-detail', cityItem)">상세보기</button>
  </div>
</template>

<style scoped>
.weather-card {
  color: #20252b;
  background: #fff;
  border: 1px solid #dee2e6;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
}
.badge {
  display: inline-block;
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 4px;
  color: #fff;
}
.hot {
  background-color: #ff7675;
}
.boiling {
  background-color: #d63031;
}
.cool {
  background-color: #74b9ff;
}
.btn-detail {
  position: absolute;
  right: 12px;
  top: 15px;
  padding: 6px 10px;
  cursor: pointer;
}

.btn-favorite {
  position: absolute;
  top: 15px;
  right: 90px;
  padding: 6px 8px;
  cursor: pointer;
}

.weather-card small {
  display: block;
  margin-top: 8px;
}
</style>
