<script setup>
import { computed } from 'vue'
import { useFavoriteStore } from '@/stores/favoriteStore'
import { cities } from '@/data/cities'

const favoriteStore = useFavoriteStore()
const favoriteCities = computed(() => {
  return cities.filter((city) => favoriteStore.favoriteCityIds.includes(city.id))
})
</script>

<template>
  <section>
    <header class="page-heading">
      <h1>즐겨찾는 도시</h1>
      <p>저장한 도시 {{ favoriteStore.favoriteCount }}개를 모아보는 공간입니다.</p>
    </header>
    <div v-if="favoriteCities.length" class="favorite-grid">
      <article v-for="city in favoriteCities" :key="city.id" class="panel favorite-card">
        <div>
          <p>{{ city.country }}</p>
          <h2>{{ city.name }}</h2>
          <span>{{ city.englishName }}</span>
        </div>

        <div class="card-actions">
          <RouterLink :to="`/city/${city.id}`" class="detail-link">도시 자세히 보기</RouterLink>
          <el-button plain @click="favoriteStore.toggleFavorite(city.id)">저장 해제</el-button>
        </div>
      </article>
    </div>

    <div v-else class="panel empty-panel">
      <el-empty
        description="아직 저장한 도시가 없습니다. 도시 상세 화면에서 마음에 드는 도시를 저장해 보세요."
      />
    </div>
  </section>
</template>

<style scoped>
.favorite-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.favorite-card {
  display: grid;
  gap: 28px;
}

.favorite-card p,
.favorite-card span {
  color: var(--muted);
}

.favorite-card h2 {
  margin: 8px 0 4px;
  font-size: 2rem;
}

.card-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.detail-link {
  color: var(--lime);
  font-weight: 800;
}

.empty-panel {
  min-height: 320px;
  display: grid;
  place-items: center;
}

@media (max-width: 520px) {
  .card-actions {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
