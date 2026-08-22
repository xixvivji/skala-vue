import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'cityverse-favorite-city-ids'

const loadFavoriteCityIds = () => {
  try {
    const savedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(savedIds) ? savedIds : []
  } catch {
    return []
  }
}

export const useFavoriteStore = defineStore('favorite', () => {
  const favoriteCityIds = ref(loadFavoriteCityIds())

  const favoriteCount = computed(() => favoriteCityIds.value.length)
  const isFavorite = computed(() => (cityId) => favoriteCityIds.value.includes(cityId))

  function toggleFavorite(cityId) {
    if (favoriteCityIds.value.includes(cityId)) {
      favoriteCityIds.value = favoriteCityIds.value.filter((id) => id !== cityId)
      return
    }

    favoriteCityIds.value.push(cityId)
  }

  watch(
    favoriteCityIds,
    (cityIds) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cityIds))
    },
    { deep: true },
  )

  return {
    favoriteCityIds,
    favoriteCount,
    isFavorite,
    toggleFavorite,
  }
})
