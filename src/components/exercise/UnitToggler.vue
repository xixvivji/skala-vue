<script setup>
import { useConfigStore } from '@/stores/configStore'
const configStore = useConfigStore()
</script>

<template>
  <div style="text-align: center; margin-left: auto; display: inline-flex; align-items: center; gap: 8px">
    <span
      >날씨 단위: <strong>{{ configStore.unitName }}({{ configStore.unitSymbol }})</strong></span
    >
    <button @click="configStore.toggleUnit" class="toggle-btn">단위변경</button>
    <button @click="configStore.toggleFeelsLike" class="toggle-btn">체감 온도 {{ configStore.showFeelsLike ? '숨기기' : '보기' }}</button>
  </div>
</template>

<style scoped>
.toggle-btn {
  padding: 6px 10px;
  background-color: #4b6584;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
</style>
