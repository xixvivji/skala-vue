<script setup>
defineProps({
  selectedCity: {
    type: Object,
    default: null,
  },
})
</script>

<template>
  <section class="selected-city-summary">
    <h3>📌 선택한 도시</h3>

    <div v-if="selectedCity">
      <p>도시: {{ selectedCity.name }}</p>
      <p>현재 기온: {{ selectedCity.temp }}°C</p>
      <p>체감 온도: {{ selectedCity.feelsLike }}°C</p>
      <p>날씨: {{ selectedCity.status }}</p>
      <p>습도: {{ selectedCity.humidity }}%</p>
    </div>

    <p v-else>날씨 카드를 선택해 주세요.</p>
  </section>
</template>

<style scoped>
.selected-city-summary {
  padding: 12px;
  margin: 10px 0;
  background: #f4f8ff;
  border: 1px solid #dbe7f5;
  border-radius: 6px;
}

.selected-city-summary p {
  margin: 4px 0;
}
</style>
