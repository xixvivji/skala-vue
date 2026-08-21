<script setup>
defineProps({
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
</script>

<template>
  <div class="weather-summary">
    <p>검색 결과 평균 기온: {{ averageTemperature }}°C</p>
    <label>
      <input
        type="checkbox"
        :checked="showHumidity"
        @change="emit('update-humidity', $event.target.checked)"
      />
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
