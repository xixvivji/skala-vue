<script setup>
import { ref } from 'vue'

// 1. 상위로부터 단방향 주입받을 객체 데이터 규격 검수 (매크로)
defineProps({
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
</script>

<template>
  <div
    class="weather-card"
    @click="emit('select-card', `${cityItem.name}이 선택되었습니다.`)"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <h4>{{ cityItem.name }} ({{ cityItem.status }})</h4>
    <p>현재 기온: {{ cityItem.temp }}°C</p>

    <span v-if="cityItem.temp >= 30" class="badge boiling">🔥🔥 매우 더움</span>
    <span v-else-if="cityItem.temp >= 25" class="badge hot">🔥 더움</span>
    <span v-else class="badge cool">❄️ 선선함</span>

    <p>체감 온도: {{ cityItem.feelsLike }}°C</p>
    <p v-show="showHumidity">습도: {{ cityItem.humidity }}%</p>
    <small v-show="isHovered">카드를 클릭하면 도시가 선택됩니다.</small>

    <button class="btn-detail" @click.stop="emit('click-detail', cityItem)">상세보기</button>
  </div>
</template>

<style scoped>
.weather-card {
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

.weather-card small {
  display: block;
  margin-top: 8px;
}
</style>
