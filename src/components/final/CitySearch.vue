<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cities } from '@/data/cities'

const route = useRoute()
const router = useRouter()
const initialSearchQuery = typeof route.query.search === 'string' ? route.query.search : ''
const searchQuery = ref(initialSearchQuery)
const isOpen = ref(Boolean(initialSearchQuery))
const isSelectingCity = ref(false)

const filteredCities = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase()
  if (!query) return []

  return cities.filter((city) => {
    return [city.name, city.englishName, city.country].some((value) => {
      return value.toLocaleLowerCase().includes(query)
    })
  })
})

watchEffect(() => {
  if (searchQuery.value.trim()) {
    console.log(`🔎 [watchEffect] 도시 검색 결과: ${filteredCities.value.length}개`)
  }
})

watch(
  () => route.query.search,
  (query) => {
    const nextQuery = typeof query === 'string' ? query : ''
    if (searchQuery.value !== nextQuery) searchQuery.value = nextQuery
  },
)

watch(searchQuery, (query) => {
  if (isSelectingCity.value) return

  const currentQuery = typeof route.query.search === 'string' ? route.query.search : ''
  if (query === currentQuery) return

  const nextQuery = { ...route.query }
  if (query) nextQuery.search = query
  else delete nextQuery.search

  router.replace({ query: nextQuery })
})

const updateSearchQuery = (event) => {
  searchQuery.value = event.target.value
  isOpen.value = true
}

const selectCity = async (city) => {
  if (isSelectingCity.value) return

  isSelectingCity.value = true
  isOpen.value = false

  try {
    await router.push({
      name: 'CityDetail',
      params: { cityId: city.id },
    })
    searchQuery.value = ''
  } finally {
    isSelectingCity.value = false
  }
}

const selectFirstCity = () => {
  if (filteredCities.value.length) selectCity(filteredCities.value[0])
}

const clearSearch = () => {
  searchQuery.value = ''
  isOpen.value = false
}

const closeSearch = (event) => {
  if (!event.currentTarget.contains(event.relatedTarget)) isOpen.value = false
}
</script>

<template>
  <form class="city-search" role="search" @submit.prevent="selectFirstCity" @focusout="closeSearch">
    <span class="search-icon" aria-hidden="true">⌕</span>
    <input
      type="search"
      :value="searchQuery"
      aria-label="도시 검색"
      placeholder="도시 검색"
      autocomplete="off"
      @input="updateSearchQuery"
      @focus="isOpen = true"
      @keyup.esc="clearSearch"
    />
    <button
      v-if="searchQuery"
      class="clear-button"
      type="button"
      aria-label="검색어 지우기"
      @click.stop="clearSearch"
    >
      ×
    </button>

    <div v-if="isOpen && searchQuery" class="search-results">
      <button
        v-for="city in filteredCities"
        :key="city.id"
        type="button"
        @mousedown.prevent
        @click.stop="selectCity(city)"
      >
        <span>{{ city.name }}</span>
        <small>{{ city.englishName }} · {{ city.country }}</small>
      </button>
      <p v-if="filteredCities.length === 0">일치하는 도시가 없습니다.</p>
    </div>
  </form>
</template>

<style scoped>
.city-search {
  position: relative;
  width: clamp(150px, 16vw, 230px);
  height: 40px;
  display: flex;
  align-items: center;
  border: 1px solid var(--line-bright);
  border-radius: 999px;
  background: rgba(17, 19, 21, 0.8);
}

.search-icon {
  padding-left: 13px;
  color: var(--muted);
  font-size: 1.1rem;
}

input {
  min-width: 0;
  flex: 1;
  padding: 0 8px;
  border: 0;
  outline: 0;
  color: var(--ink);
  background: transparent;
  font-size: 0.76rem;
}

input::placeholder {
  color: var(--muted);
}

input::-webkit-search-cancel-button {
  display: none;
}

.clear-button {
  width: 30px;
  height: 30px;
  margin-right: 4px;
  border: 0;
  color: var(--muted);
  background: transparent;
}

.search-results {
  position: absolute;
  top: calc(100% + 9px);
  right: 0;
  z-index: 30;
  width: min(320px, 82vw);
  overflow: hidden;
  border: 1px solid var(--line-bright);
  border-radius: 15px;
  background: #111315;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.5);
}

.search-results button {
  width: 100%;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 3px;
  padding: 11px 14px;
  border: 0;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  background: transparent;
  text-align: left;
}

.search-results button:hover {
  background: rgba(255, 255, 255, 0.08);
}

.search-results small,
.search-results p {
  color: var(--muted);
}

.search-results p {
  padding: 14px;
  font-size: 0.78rem;
}

@media (max-width: 640px) {
  .city-search {
    width: 132px;
  }
}
</style>
