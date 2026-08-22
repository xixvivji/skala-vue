<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import UnitToggler from '@/components/exercise/UnitToggler.vue'
import WeatherComposition from '@/components/exercise/WeatherComposition.vue'
import WeatherMockup from '@/components/exercise/WeatherMockup.vue'
import WeatherParent from '@/components/exercise/WeatherParent.vue'
import WeatherHomeView from '@/views/WeatherHomeView.vue'

const route = useRoute()

const stages = {
  1: { title: '과제 1 · Vue 기본 문법', component: WeatherMockup },
  2: { title: '과제 2 · Composition API', component: WeatherComposition },
  3: { title: '과제 3 · Component 분리', component: WeatherParent },
  4: { title: '과제 4 · Vue Router', component: WeatherHomeView },
  5: { title: '과제 5 · Pinia Store', component: WeatherHomeView },
}

const stageNumber = computed(() => Number(route.params.stage))
const currentStage = computed(() => stages[stageNumber.value])
const usesRouter = computed(() => stageNumber.value >= 4)
</script>

<template>
  <section class="practice-page">
    <header class="practice-heading">
      <p>VUE LEARNING ARCHIVE</p>
      <h1>{{ currentStage.title }}</h1>
    </header>

    <nav v-if="usesRouter" class="practice-navigation" aria-label="과제용 메뉴">
      <RouterLink :to="`/practice/${stageNumber}`">🌦️ 날씨 대시보드</RouterLink>
      <RouterLink to="/about">ℹ️ 서비스 소개</RouterLink>
      <RouterLink to="/practice/guide">📘 날씨 안내</RouterLink>
      <UnitToggler v-if="stageNumber === 5" />
    </nav>

    <div class="practice-frame">
      <component :is="currentStage.component" />
    </div>

    <RouterLink to="/about" class="back-link">← 과제 목록으로 돌아가기</RouterLink>
  </section>
</template>

<style scoped>
.practice-page {
  width: min(100%, 900px);
  margin: 0 auto;
  padding: 56px 0 80px;
}

.practice-heading p {
  color: var(--lime);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
}

.practice-heading h1 {
  margin: 10px 0 28px;
  font-size: clamp(2rem, 5vw, 4rem);
}

.practice-navigation {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
}

.practice-navigation a {
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 700;
}

.practice-navigation a.router-link-exact-active {
  color: var(--lime);
}

.practice-navigation :deep(.unit-control) {
  margin-left: auto;
}

.practice-frame {
  overflow: hidden;
  padding: 24px;
  border-radius: 20px;
  color: #20252b;
  background: #eef1f5;
}

.practice-frame :deep(.practice-section),
.practice-frame :deep(.dashboard-wrapper) {
  width: 100%;
  max-width: 720px;
  margin-right: auto;
  margin-left: auto;
}

.back-link {
  display: inline-flex;
  margin-top: 22px;
  color: var(--lime);
  font-weight: 800;
}

@media (max-width: 700px) {
  .practice-navigation {
    align-items: flex-start;
    flex-direction: column;
  }

  .practice-navigation :deep(.unit-control) {
    margin-left: 0;
  }

  .practice-frame {
    padding: 14px;
  }
}
</style>
