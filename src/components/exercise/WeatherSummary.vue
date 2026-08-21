<script setup>
import { computed } from 'vue'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  averageTemperature: {
    type: Number,
    required: true,
  },
  showHumidity: {
    type: Boolean,
    required: true,
  },
})

const emit = defineEmits(['update-humidity'])
const configStore = useConfigStore()

const displayAverageTemperature = computed(() => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((props.averageTemperature * 9) / 5 + 32)
  }
  return props.averageTemperature
})
</script>

<template>
  <div class="weather-summary">
    <p>검색 결과 평균 기온: {{ displayAverageTemperature }}{{ configStore.unitSymbol }}</p>
    <label>
      <input type="checkbox" :checked="showHumidity" @change="emit('update-humidity', $event.target.checked)" />
      습도 표시
    </label>
  </div>
</template>

<style scoped>
.weather-summary {
  margin-top: 8px;
}

.weather-summary label {
  display: flex;
  gap: 6px;
  align-items: center;
}

.weather-summary input {
  width: auto;
}
</style>
