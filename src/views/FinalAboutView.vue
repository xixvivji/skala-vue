<script setup>
const assignments = [
  { stage: 1, title: 'Vue 기본 문법', description: 'v-for, v-if, 입력과 이벤트 처리' },
  { stage: 2, title: 'Composition API', description: 'ref, computed, watch, watchEffect' },
  { stage: 3, title: 'Component 분리', description: 'Props, Emits, Default/Named Slot' },
  { stage: 4, title: 'Vue Router', description: 'Navigation, 동적 Route, 상세 페이지' },
  { stage: 5, title: 'Pinia Store', description: '전역 단위 설정과 즐겨찾기 상태' },
]
</script>

<template>
  <section>
    <header class="page-heading">
      <h1>서비스 소개</h1>
      <p>날씨와 도시의 분위기를 함께 경험하는 Vue 프로젝트입니다.</p>
    </header>
    <div class="panel">
      <p>
        실제 날씨, 대기질과 도시 문화 정보를 바탕으로 세계 여러 도시를 탐험합니다.
        직접 고르거나 운명의 도시 추천을 통해 새로운 도시를 발견할 수 있습니다.
      </p>
    </div>

    <section class="assignment-section">
      <h2>Vue 과제 1~5</h2>
      <div class="assignment-grid">
        <RouterLink
          v-for="assignment in assignments"
          :key="assignment.stage"
          :to="`/practice/${assignment.stage}`"
          class="assignment-card"
        >
          <span>과제 {{ assignment.stage }}</span>
          <strong>{{ assignment.title }}</strong>
          <p>{{ assignment.description }}</p>
          <small>화면 보기 →</small>
        </RouterLink>
      </div>
    </section>
  </section>
</template>

<style scoped>
.assignment-section {
  margin-top: 48px;
}

.assignment-section h2 {
  margin-bottom: 18px;
}

.assignment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.assignment-card {
  min-height: 180px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  transition: 180ms ease;
}

.assignment-card:hover {
  border-color: var(--lime);
  transform: translateY(-3px);
}

.assignment-card span,
.assignment-card small {
  color: var(--lime);
  font-weight: 800;
}

.assignment-card strong {
  margin: 12px 0 8px;
  font-size: 1.15rem;
}

.assignment-card p {
  color: var(--muted);
  font-size: 0.86rem;
}

.assignment-card small {
  margin-top: auto;
}
</style>
