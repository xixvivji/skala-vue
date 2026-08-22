import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/LandingView.vue'),
  },
  {
    path: '/destiny',
    name: 'Destiny',
    component: () => import('@/views/DestinyView.vue'),
  },
  {
    path: '/weather',
    redirect: '/practice/5',
  },
  {
    path: '/practice/:stage(1|2|3|4|5)',
    name: 'PracticeStage',
    component: () => import('@/views/PracticeStageView.vue'),
  },
  {
    path: '/practice/guide',
    name: 'PracticeGuide',
    component: () => import('@/views/WeatherGuideView.vue'),
  },
  {
    path: '/weather/:cityId',
    name: 'WeatherPracticeDetail',
    component: () => import('@/views/WeatherDetailView.vue'),
  },
  {
    path: '/city/:cityId',
    name: 'CityDetail',
    component: () => import('@/views/CityDetailView.vue'),
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('@/views/FavoritesView.vue'),
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/FinalAboutView.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
