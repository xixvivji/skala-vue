<script setup>
import { useConfigStore } from '@/stores/configStore'
const configStore = useConfigStore()
</script>

<template>
  <div class="unit-control">
    <span class="unit-label">{{ configStore.unitSymbol }}</span>
    <button
      type="button"
      class="unit-button"
      :title="`${configStore.unitName} 단위 변경`"
      :aria-label="`${configStore.unitName} 단위 변경`"
      @click="configStore.toggleUnit"
    >
      <span class="unit-button-desktop">단위 전환</span>
      <span class="unit-button-mobile" aria-hidden="true">{{ configStore.unitSymbol }}</span>
    </button>
  </div>
</template>

<style scoped>
.unit-control {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
}

.unit-label {
  min-width: 32px;
  padding-left: 8px;
  color: #f4f5f6;
  font-size: 0.78rem;
  font-weight: 800;
  text-align: center;
}

.unit-button {
  min-height: 30px;
  padding: 0 10px;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  color: #8c929b;
  background: transparent;
  font-size: 0.7rem;
  font-weight: 700;
}

.unit-button:hover {
  color: #f4f5f6;
  background: rgba(255, 255, 255, 0.1);
}

.unit-button-mobile {
  display: none;
}

@media (max-width: 560px) {
  .unit-label {
    display: none;
  }

  .unit-button {
    min-width: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 8px;
    color: #f4f5f6;
    background: rgba(255, 255, 255, 0.08);
  }

  .unit-button-desktop {
    display: none;
  }

  .unit-button-mobile {
    display: inline;
  }
}
</style>
