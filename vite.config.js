import { fileURLToPath, URL } from 'node:url'
import process from 'node:process'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const endpointByType = {
    current: '/data/2.5/weather',
    air: '/data/2.5/air_pollution',
    search: '/geo/1.0/direct',
  }

  const rewriteOpenWeatherPath = (path) => {
    const requestUrl = new URL(path, 'http://localhost')
    const type = requestUrl.searchParams.get('type')
    const endpoint = endpointByType[type] || '/invalid-openweather-request'

    requestUrl.searchParams.delete('type')
    requestUrl.searchParams.set('appid', env.OPENWEATHER_API_KEY || '')

    if (type !== 'search') {
      requestUrl.searchParams.set('units', 'metric')
      requestUrl.searchParams.set('lang', 'kr')
    }

    return `${endpoint}?${requestUrl.searchParams.toString()}`
  }

  return {
    plugins: [vue(), vueDevTools()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    // [커스텀 추가] 로컬 개발 서버(Dev Server) 속성 제어
    server: {
      port: 3000, // 개발 서버의 네트워크 포트를 3000번으로 고정 명세
      open: true, // 프로세스 기동(npm run dev) 시 기본 웹 브라우저를 자동 실행
      proxy: {
        '/api/openweather': {
          target: 'https://api.openweathermap.org',
          changeOrigin: true,
          rewrite: rewriteOpenWeatherPath,
        },
      },
    },
    // [커스텀 추가 2] 컴파일 완료된 산출물(Production Build) 사양 제어
    build: {
      outDir: 'dist', // 최종 정적 리소스(HTML, JS, CSS)가 저장될 출력 디렉토리명 지정
    },
  }
})
