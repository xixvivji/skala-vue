# CITYVERSE — 나의 운명의 도시 찾기

3D 지구본에서 세계 도시를 탐색하고, 이름과 생년월일을 바탕으로 나와 어울리는 도시를 추천받는 Vue 3 웹 애플리케이션입니다. 추천된 도시의 실시간 날씨와 대기질, 도시 소개를 한 화면에서 확인할 수 있습니다.

> SKALA Vue.js 수업의 날씨 과제 1~5를 단계별 브랜치로 관리하고, 학습 내용을 기반으로 최종 서비스를 확장했습니다.

## 김지원의 기여

- 날씨 과제를 검색·라우팅·전역 상태 관리 단계로 확장하고, 최종 버전에 3D 지구본과 날씨 API를 연결했습니다. [최종 구현 브랜치](https://github.com/xixvivji/skala-vue/tree/feature/weather-final)
- 검색 결과를 선택할 때 화면 전환과 검색어 초기화가 충돌하는 문제를 추적했습니다. 화면 이동이 끝난 뒤 입력값을 지우도록 순서를 고치고 해결 과정을 기록했습니다. [트러블슈팅 기록](https://github.com/xixvivji/skala-vue/commit/edb3f1747649104b36dc66d8a95010d05176423f)

![CITYVERSE 시작 화면 · 도시 탐색과 추천](<docs/images/service-home.webp>)

## 배포 주소

- 서비스: [https://skala-vue-pied.vercel.app](https://skala-vue-pied.vercel.app)
- GitHub: [https://github.com/xixvivji/skala-vue](https://github.com/xixvivji/skala-vue)

## 과제 진행 과정

| 단계 | 브랜치 | 핵심 학습 내용 |
| --- | --- | --- |
| 과제 1 | [`feature/weather-mockup`](https://github.com/xixvivji/skala-vue/tree/feature/weather-mockup) | Vue 기본 문법과 Directive |
| 과제 2 | [`feature/weather-composition`](https://github.com/xixvivji/skala-vue/tree/feature/weather-composition) | Composition API와 반응형 상태 |
| 과제 3 | [`feature/weather-components`](https://github.com/xixvivji/skala-vue/tree/feature/weather-components) | Component, Props, Emits, Slot |
| 과제 4 | [`feature/weather-router`](https://github.com/xixvivji/skala-vue/tree/feature/weather-router) | Vue Router와 페이지 분리 |
| 과제 5 | [`feature/weather-store`](https://github.com/xixvivji/skala-vue/tree/feature/weather-store) | Pinia 전역 상태 관리 |
| 최종 과제 | [`feature/weather-final`](https://github.com/xixvivji/skala-vue/tree/feature/weather-final) | 실제 API, UI Library, 3D 지구본, 배포 |

### 과제 1. 날씨 Mockup

날씨 Mock Data를 이용해 Vue의 기본 문법과 이벤트 처리를 구현했습니다.

#### 1. 배열 렌더링

- `ref()`로 서울·수원·부산 날씨 데이터 배열 정의
- `v-for`로 지역별 날씨 카드를 반복 출력
- 각 카드의 `:key`에 도시의 고유 `id` 바인딩

#### 2. 조건부 렌더링

- `v-if / v-else`로 25℃ 이상은 `🔥 더움`, 25℃ 미만은 `❄️ 선선함` 표시
- 기온 조건에 따라 서로 다른 Badge 스타일 적용

#### 3. 한글 검색어 입력 처리

- 도시 검색 Input에 `:value`로 `searchQuery` 바인딩
- `@input`에서 입력값을 반응형 상태에 반영
- 한글 입력 중 발생할 수 있는 조합 문제를 고려해 `v-model` 대신 `:value + @input` 방식 사용
- 입력한 도시명을 화면에 즉시 출력

#### 4. 이벤트 및 수식어

- 날씨 카드 클릭 시 상태바에 `{도시}이 선택되었습니다.` 표시
- 카드 내부 상세보기 버튼에 `@click.stop` 적용
- 상세보기 클릭이 카드 선택 이벤트로 버블링되지 않도록 처리
- `window.alert()`로 선택한 도시의 날씨 상태 출력

#### 5. 개인 추가 구현

기본 데이터와 Directive 실습을 확장하기 위해 다음 내용을 추가했습니다.

- 울산 데이터를 추가해 총 4개 도시로 확장
- 모든 도시에 `feelsLike`(체감 온도), `humidity`(습도) 데이터 추가
- 30℃ 이상은 `🔥🔥 매우 더움`으로 표시하는 3단계 기온 조건 구현
- `computed()`로 검색어와 일치하는 도시만 실시간 필터링
- 검색 결과가 없으면 별도 안내 문구 표시
- 습도 표시 Checkbox와 `v-show`를 이용한 정보 표시·숨김
- `@keyup.esc`로 ESC 입력 시 검색어 초기화
- `@mouseenter / @mouseleave`로 카드 Hover 안내 문구 표시
- `v-once`로 변경되지 않는 검색 제목의 재렌더링 방지
- `v-memo`로 날씨 카드 목록 렌더링 최적화
- `v-cloak`으로 Vue가 Mount되기 전 보간식 노출 방지
- `v-text`로 선택 도시 상태바 문구 출력
- 상세 알림에 현재 기온, 체감 온도, 날씨, 습도를 모두 표시

과제 브랜치: [`feature/weather-mockup`](https://github.com/xixvivji/skala-vue/tree/feature/weather-mockup)

주요 파일: `WeatherMockup.vue`

### 과제 2. Composition API

1단계 기능을 유지하면서 파생 상태와 상태 감시 기능을 추가했습니다.

#### 1. 반응형 상태 관리

- `ref()`로 `searchQuery`, `selectedCityInfo`, `weatherList` 정의
- 과제 1에서 추가한 울산, 체감 온도, 습도 데이터를 그대로 유지
- 상태가 변경되면 Vue가 관련 화면을 자동으로 다시 렌더링

#### 2. Computed를 이용한 도시 검색

- `filteredWeatherList`를 `computed()`로 정의
- `searchQuery`의 앞뒤 공백을 제거한 후 도시 이름의 포함 여부 검사
- 원본 배열을 변경하지 않고 검색 결과를 파생 상태로 관리

#### 3. Watch와 watchEffect

- `watch(selectedCityInfo)`로 선택 도시 상태바 문구 변경 감지
- 선택 도시가 변경될 때마다 변경된 문구를 Console에 출력
- `watchEffect()` 내부에서 `searchQuery`를 참조해 검색어 변화를 자동 추적
- 검색어를 입력할 때마다 현재 검색어와 API 필터링 시뮬레이션 문구를 Console에 출력

#### 4. 검색 결과 표시

- 검색어가 비어 있으면 원본 `weatherList` 전체 출력
- 검색어가 있으면 `filteredWeatherList`에 포함된 도시만 출력
- 일치하는 도시가 없으면 `검색 결과와 일치하는 도시가 없습니다.` 안내

#### 5. 개인 추가 구현

기본 요구사항 외에 반응형 상태, Computed, Watcher를 각각 추가했습니다.

- 추가 반응형 상태 `showHumidity`: 습도 표시 여부 관리
- 추가 반응형 상태 `hoveredCityId`: 현재 마우스를 올린 도시 ID 관리
- 추가 Computed `averageTemperature`: 현재 검색 결과 도시들의 평균 기온 계산
- 검색 결과가 없을 때 평균 기온 계산 과정의 오류를 막기 위해 `0` 반환
- 추가 Watcher `watch(showHumidity)`: 습도 표시 여부가 바뀔 때마다 Console Log 출력
- `v-model` Checkbox로 `showHumidity`를 변경하고 `v-show`로 습도 정보 표시
- 마우스 Hover 상태에 따라 카드 사용 방법 안내 문구 표시

과제 브랜치: [`feature/weather-composition`](https://github.com/xixvivji/skala-vue/tree/feature/weather-composition)

주요 파일: `WeatherComposition.vue`

### 과제 3. Component 분리

하나의 화면에 있던 기능을 역할별 컴포넌트로 분리하고 부모·자식 통신을 적용했습니다.

#### 1. WeatherParent.vue

- `weatherList`, `searchQuery`, `selectedCityInfo`, `showHumidity` 반응형 상태 유지
- `computed`, `watch`, `watchEffect` 등 기존 비즈니스 로직 관리
- 자식 컴포넌트의 Props를 바인딩하고 Emits 이벤트 처리
- 검색 결과 목록을 `WeatherCard` 컴포넌트로 반복 렌더링

#### 2. BaseDashboardCard.vue

- 검색 영역과 날씨 목록 영역에서 사용하는 공통 Card 디자인 구현
- `<slot></slot>`을 이용한 Default Slot 제공
- `<slot name="header"></slot>`를 이용한 Named Slot 제공
- 부모가 검색 영역, 날씨 요약, 날씨 목록을 원하는 위치에 주입하도록 구성

#### 3. SearchBar.vue

- `defineProps()`로 부모의 `currentQuery` 검색어 수신
- `defineEmits()`로 `update-query` 이벤트 선언
- 한글 검색어 입력과 ESC 초기화 결과를 부모에게 전달
- 부모는 전달받은 값으로 `searchQuery` 상태 갱신

#### 4. WeatherCard.vue

- `cityItem`, `showHumidity`를 Props로 전달받아 도시 정보 표시
- 카드 클릭 시 `select-card` 이벤트와 도시 객체를 부모에게 전달
- 상세보기 클릭 시 `click-detail` 이벤트와 도시 객체를 부모에게 전달
- 상세보기 버튼에 `.stop`을 적용해 카드 클릭 이벤트 버블링 방지
- 컴포넌트 내부의 `isHovered` 상태로 Hover 안내 문구 관리

#### 5. Scoped Style

- 각 컴포넌트의 디자인을 해당 파일의 `<style scoped>` 영역으로 분리
- 같은 Class 이름이 다른 컴포넌트의 스타일에 영향을 주지 않도록 범위 제한

#### 6. Slot과 부모·자식 통신

- `SearchBar`와 `WeatherCard`는 화면상 `BaseDashboardCard` 내부에 배치
- 두 컴포넌트는 부모인 `WeatherParent`의 Template Scope에서 생성
- 중간 레이아웃 컴포넌트를 거치지만 `WeatherParent`와 직접 Props/Emits 통신
- 날씨 목록 제목은 `v-slot:header`, 실제 목록은 Default Slot으로 주입

#### 7. 개인 추가 컴포넌트

기본 4개 컴포넌트 외에 개인 Mockup 기능을 두 개의 컴포넌트로 추가 분리했습니다.

- `WeatherSummary.vue`
  - 평균 기온과 습도 표시 Checkbox 영역 분리
  - `averageTemperature`, `showHumidity`를 Props로 수신
  - `update-humidity` 이벤트로 Checkbox 변경 내용을 부모에게 전달
- `SelectedCitySummary.vue`
  - 선택한 도시의 기온, 체감 온도, 날씨, 습도 요약 표시
  - `selectedCity` 객체를 Props로 수신
  - 도시를 선택하지 않은 상태의 안내 문구를 `v-if / v-else`로 처리

과제 브랜치: [`feature/weather-components`](https://github.com/xixvivji/skala-vue/tree/feature/weather-components)

주요 파일: `WeatherParent.vue`, `BaseDashboardCard.vue`, `SearchBar.vue`, `WeatherCard.vue`, `WeatherSummary.vue`, `SelectedCitySummary.vue`

### 과제 4. Vue Router

컴포넌트 단위 화면을 URL 기반 페이지 구조로 확장했습니다.

#### 1. Vue Router 설정

- `createRouter()`와 `createWebHistory()`로 Router 인스턴스 생성
- 모든 페이지 컴포넌트를 `() => import()` 방식으로 등록해 Route Lazy Loading 적용
- `/:pathMatch(.*)*` Catch-all Route를 `NotFoundView.vue`에 연결
- 존재하지 않는 주소에서 안내 화면과 메인 이동 버튼 제공

#### 2. App.vue

- `RouterLink`로 날씨 대시보드, 서비스 소개, 날씨 안내 Navigation Bar 구성
- `<RouterView />`를 메인 콘텐츠 영역에 배치
- URL 변경 시 페이지 전체를 새로고침하지 않고 View 컴포넌트만 교체

#### 3. WeatherHomeView.vue

- 기존 `WeatherParent.vue`의 반응형 상태와 기능을 `/` 경로의 View로 이전
- 검색, 평균 기온, 습도 설정, 카드 선택 기능 유지
- 상세보기의 `window.alert()`를 제거하고 `moveToDetail()` 실행
- `useRouter()`와 `router.push()`로 `/weather/${city.id}` 상세 경로 이동

#### 4. WeatherDetailView.vue

- `/weather/:cityId` 동적 경로를 이용한 도시별 상세 페이지 구현
- 서울·수원·부산·울산 상세 Mock Data 구성
- `useRoute()`로 URL의 `cityId` Parameter 확인
- `onMounted()` 시점에 도시 ID와 일치하는 객체를 선택해 `cityData`에 저장
- 현재 기온, 체감 온도, 날씨, 습도, 풍속 표시
- 등록되지 않은 도시 ID에는 데이터 없음 안내 표시

#### 5. WeatherAboutView.vue

- 날씨 대시보드의 목적과 사용 기술 소개
- `router.push('/')`를 이용한 메인 대시보드 이동 버튼 구현

#### 6. 개인 추가 View

- `WeatherGuideView.vue`를 추가하고 `/guide` 경로로 Routing
- 더운 날 수분 섭취, 비 오는 날 우산 준비 등 날씨 생활 안내 제공
- Navigation Bar에 `날씨 안내` RouterLink 추가
- 안내 페이지에서 메인 대시보드로 돌아가는 Programmatic Navigation 구현

과제 브랜치: [`feature/weather-router`](https://github.com/xixvivji/skala-vue/tree/feature/weather-router)

주요 파일: `router/index.js`, `WeatherHomeView.vue`, `WeatherDetailView.vue`, `WeatherAboutView.vue`, `WeatherGuideView.vue`, `NotFoundView.vue`

### 과제 5. Pinia Store

여러 컴포넌트에서 공유하는 설정을 Pinia Store로 관리했습니다.

#### 1. UnitToggler.vue

- `useConfigStore()`로 전역 단위 설정 Store 사용
- 현재 단위 이름과 기호를 `섭씨(℃) / 화씨(℉)` 형태로 표시
- 단위 변경 버튼 클릭 시 `configStore.toggleUnit()` Action 실행
- 단위 설정을 변경하는 UI와 기능을 하나의 컴포넌트로 분리

#### 2. Navigation Bar 배치

- `App.vue`에서 `UnitToggler.vue` Import
- 날씨 대시보드, 서비스 소개, 날씨 안내 RouterLink 옆에 배치
- 어떤 Router 페이지에서도 동일한 전역 단위 설정을 변경하도록 구성

#### 3. 메인·상세 날씨 단위 변경

- `configStore.unit` State에 `celsius / fahrenheit` 저장
- `unitSymbol` Getter로 현재 단위 기호 계산
- `toggleUnit` Action으로 섭씨와 화씨 전환
- `WeatherCard.vue`에서 현재 기온과 체감 온도를 Computed로 변환
- `SelectedCitySummary.vue`와 `WeatherDetailView.vue`에도 동일한 변환 적용
- 화씨 선택 시 `Math.round((섭씨 * 9) / 5 + 32)` 공식 사용
- 단위 상태가 변경되면 메인 카드, 선택 도시 요약, 상세 페이지가 동시에 갱신

> 메인과 상세 화면의 온도 변환 Computed에는 유사 코드가 존재합니다. Composable 분리는 과제 범위에서 제외되어 각 컴포넌트에서 직접 계산했습니다.

#### 4. 개인 추가 Store와 configStore 확장

기본 단위 설정 외에 configStore 기능을 확장하고 별도의 즐겨찾기 Store를 추가했습니다.

- `configStore` 확장
  - 추가 State `showFeelsLike`: 체감 온도 표시 여부 관리
  - 추가 Getter `unitName`: 현재 단위를 `섭씨 / 화씨` 이름으로 반환
  - 추가 Action `toggleFeelsLike`: 체감 온도 표시·숨김 전환
  - `v-show`와 연결해 메인·선택 요약·상세 화면에 동시에 적용
- `favoriteStore` 추가
  - State `favoriteCityIds`: 즐겨찾기 도시 ID 배열 관리
  - Getter `favoriteCount`: 저장된 도시 개수 계산
  - Getter `isFavorite`: 특정 도시의 저장 여부 확인
  - Action `toggleFavorite`: 즐겨찾기 추가·해제
  - `WeatherCard.vue`의 즐겨찾기 버튼과 연결

과제 브랜치: [`feature/weather-store`](https://github.com/xixvivji/skala-vue/tree/feature/weather-store)

주요 파일: `UnitToggler.vue`, `configStore.js`, `favoriteStore.js`

## 최종 과제 — CITYVERSE

수업에서 구현한 날씨 대시보드를 바탕으로 도시 탐색 서비스로 확장했습니다.

### 최종 1. Axios 및 외부 API

#### Axios 활용 준비

- `axios` 라이브러리를 설치하고 HTTP 통신 모듈로 사용
- 교안의 권장 방식과 동일하게 `async/await`와 `try/catch`로 응답 및 오류 처리
- 현재 날씨와 대기질처럼 독립적인 Axios 요청은 `Promise.all()`로 함께 처리
- OpenWeatherMap에 가입하고 API Key 발급
- 실제 Key는 `.env.local`과 Vercel Environment Variable에만 저장
- `src/api/openWeatherApi.js`와 `src/api/wikipediaApi.js`로 API 요청 로직 분리

#### OpenWeather 현재 날씨 API

- Mock Data 대신 OpenWeather Current Weather API의 실제 데이터 적용
- 현재 기온, 체감 온도, 습도, 풍속, 날씨 상태 표시
- API 요청 중에는 Skeleton, 실패 시에는 Alert와 다시 시도 버튼 표시
- 섭씨·화씨 설정을 실제 API 기온 데이터에도 적용

#### OpenWeather 추가 API

- Air Pollution API를 추가해 Application 기능 확장
- 도시 좌표를 이용해 대기질 지수와 오염물질 데이터 요청
- 대기질 등급, 미세먼지 PM10, 초미세먼지 PM2.5 표시
- Serverless Proxy에서 Current Weather, Air Pollution, Geocoding 요청 지원

#### 기타 외부 API

- Wikipedia REST API를 추가해 도시 설명과 대표 이미지 제공
- 고해상도 원본 이미지를 도시 상세 페이지 Hero 배경으로 활용
- 동음이의어가 있는 도시는 `wikipediaTitle`로 정확한 문서 지정

### 최종 2. 외부 UI Library

- Vue 3 UI Library로 Element Plus 선정
- `main.js`에서 Element Plus Plugin과 전역 CSS 등록
- Form, Input, DatePicker로 운명의 도시 입력 화면 구성
- Button, Alert, Skeleton, Empty, Tag로 로딩·오류·빈 상태와 결과 화면 구현
- 기존 3일차 컴포넌트 구조를 유지하면서 최종 화면의 UI와 사용자 피드백 개선

### 최종 3. 코드 품질 및 배포

#### Source Code 품질 관리

- ESLint와 Oxlint로 전체 Source Code 검사
- 제출 전 Error와 Warning을 제거하고 `git diff --check`로 공백 오류 확인
- API Key를 서버 전용 `OPENWEATHER_API_KEY` 환경 변수로 관리
- `.env.local`을 `.gitignore`에 등록해 Git 업로드 방지
- 클라이언트 Bundle에 Key가 포함되지 않도록 Vercel Serverless Proxy 적용

#### Build 및 Hosting

- `npm run build`로 Vite Production Build 생성
- 생성된 `dist` 정적 파일과 Serverless Function을 Vercel에 배포
- Vue Router History Mode의 직접 접근을 위해 SPA Rewrite 설정
- 메인, 동적 상세 Route, 현재 날씨 API, 대기오염 API의 배포 응답 확인

### 개인 확장 기능

#### 헤더 도시 검색

- 단위 전환 버튼 왼쪽에 CITYVERSE 전역 도시 검색 배치
- 한글 도시명, 영문 도시명, 국가명으로 등록 도시 검색
- 검색 결과 선택 또는 Enter 입력 시 `/city/:cityId` 상세 페이지로 이동
- ESC와 초기화 버튼으로 검색어 제거
- `:value + @input`, `computed`, `watchEffect`, `v-for`, `v-if`, `.prevent`, `.stop` 적용

#### 나의 운명의 도시 추천

- 이름과 생년월일 입력 및 유효성 검사
- 추천 도시의 현재 날씨·기온·습도·대기질 표시
- 추천 결과에서 도시 상세 페이지로 이동

#### 도시 상세 정보

- OpenWeather Current Weather API: 현재 기온, 체감 온도, 습도, 풍속, 날씨 상태
- OpenWeather Air Pollution API: 대기질, 미세먼지, 초미세먼지
- Wikipedia REST API: 도시 설명과 대표 이미지
- 섭씨·화씨 단위 전환 지원
- `CityInfoPanel.vue`로 도시 이야기·현재 날씨·대기질 Panel 공통화
- 제목은 Named Slot, 실제 정보는 Default Slot으로 주입

#### 즐겨찾기

- 도시 상세 페이지에서 즐겨찾기 추가·해제
- 저장한 도시를 `Saved` 페이지에서 목록으로 확인
- 저장된 도시의 상세 페이지로 이동
- `localStorage`를 이용해 새로고침 후에도 상태 유지

#### 과제 1~5 학습 화면

- About 페이지에서 과제 1~5 카드를 각각 선택해 실습 화면 확인
- 과제 1~3은 `WeatherMockup`, `WeatherComposition`, `WeatherParent` 연결
- 과제 4는 Router Navigation과 동적 상세 이동 화면 제공
- 과제 5는 과제용 Navigation 옆에 UnitToggler를 배치해 Store 적용 단계 구분
- `/weather` 접근 시 과제 5 누적 화면으로 Redirect

### 과제 필수 문법의 최종 서비스 적용

| 과제 | 필수 내용 | CITYVERSE 적용 위치 |
| --- | --- | --- |
| 과제 1 | `v-for`, `:key`, `v-if`, `:value/@input`, 이벤트, `.stop` | 헤더 도시 검색과 검색 결과 목록 |
| 과제 2 | `ref`, `computed`, `watch`, `watchEffect`, 조건 처리 | 도시 검색, 상세 Route 감시, API 상태 |
| 과제 3 | Props, Emits, Default/Named Slot, 컴포넌트 분리, `style scoped` | `WorldGlobe`, `CitySearch`, `CityInfoPanel` |
| 과제 4 | RouterLink, RouterView, Lazy Loading, 동적 경로, `router.push`, Catch-all, 추가 View | 전체 페이지 Routing과 과제 학습 화면 |
| 과제 5 | Pinia State·Getter·Action, UnitToggler, 단위 변경, 추가 Store | 설정 Store와 즐겨찾기 Store |

### 최종 서비스에 추가 적용한 Vue 문법

과제 1~5의 기본 요구사항 외에 CITYVERSE 서비스 기능에 맞춰 추가로 적용한 Vue 문법입니다.

| 문법 | 파일·컴포넌트 | 적용 클래스·영역 | 적용 방식과 동작 |
| --- | --- | --- | --- |
| `v-text` | `CityDetailView.vue` | `.guide-content` | Wikipedia에서 받은 도시 설명을 일반 텍스트로 출력 |
| `v-cloak` | `App.vue`, `assets/main.css` | `.site-shell`, `[v-cloak]` | Vue가 마운트되기 전 최상위 화면을 숨기고 마운트 후 표시 |
| `v-once` | `App.vue` | `.brand` 내부 `CITYVERSE` 문구 | 변경되지 않는 브랜드 문구를 최초 한 번만 렌더링 |
| `v-memo` | `LandingView.vue` | `.globe`의 `WorldGlobe` | `cities.length`가 같으면 부모에 의한 불필요한 지구본 업데이트 생략 |
| `v-show` | `CityDetailView.vue` | `.current-card`의 체감 온도 영역 | Pinia의 `showFeelsLike` 상태에 따라 DOM을 유지하면서 표시·숨김 |
| `v-model.trim` | `DestinyView.vue` | `.destiny-form` 이름 입력 | 이름을 양방향 바인딩하고 앞뒤 공백을 자동 제거 |
| `@submit.prevent` | `CitySearch.vue`, `DestinyView.vue` | `.city-search`, `.destiny-form` | Form 제출 시 새로고침을 막고 검색 또는 추천 함수 실행 |
| `@keyup.enter` | `DestinyView.vue` | `.destiny-form` 이름 입력 | Enter 입력으로 운명의 도시 추천 실행 |
| `@keyup.esc` | `CitySearch.vue` | `.city-search` 검색 입력 | ESC 입력으로 검색어와 검색 결과 초기화 |
| `@mouseenter`, `@mouseleave` | `WorldGlobe.vue` | `.world-globe` | 지구본 Hover 중 자동 회전을 멈추고 벗어나면 다시 시작 |
| `watch(..., { immediate: true })` | `CityDetailView.vue` | `.city-hero`, `.current-card`, `.air-card` | 최초 진입 및 동적 `cityId` 변경 시 날씨·대기질·도시 설명 다시 요청 |
| `watch(..., { deep: true })` | `favoriteStore.js` | `.favorite-grid`, `.favorite-card`에 사용되는 Store | 즐겨찾기 배열 내부 변경을 감시해 `localStorage`에 저장 |
| `onMounted`, `onUnmounted`, `nextTick` | `WorldGlobe.vue` | `.world-globe` | DOM 생성 후 Globe.GL 초기화, 크기 감시 등록 및 컴포넌트 소멸 시 리소스 정리 |
| `KeepAlive`, `onActivated`, `onDeactivated` | `App.vue`, `WorldGlobe.vue` | `.site-main`, `.world-globe` | 메인 지구본을 캐시하고 Route 이동 시 회전을 정지한 뒤 복귀 시 크기 조정과 회전 재개 |
| `defineExpose`, Template Ref | `WorldGlobe.vue`, `LandingView.vue` | `.globe`, `.reset-globe-button` | 자식의 `resetView()`를 부모에 공개해 지구본을 초기 시점과 배율로 복귀 |
| `route.query`, `watch`, `router.replace` | `CitySearch.vue` | `.city-search` | 검색어를 `?search=` Query String과 동기화해 새로고침과 브라우저 탐색 시 검색 상태 복원 |

`v-html`은 외부 API 문자열 렌더링 시 XSS 위험이 있고, `v-pre`는 Vue 템플릿 문법 자체를 화면에 표시할 때 사용하는 문법이므로 CITYVERSE 본 서비스에는 적용하지 않았습니다.

## 사용 기술

| 구분 | 기술 |
| --- | --- |
| Frontend | Vue 3, Composition API, JavaScript |
| Build Tool | Vite |
| Routing | Vue Router |
| State | Pinia, localStorage |
| HTTP | Axios |
| UI Library | Element Plus |
| 3D / Map | Globe.GL, Three.js, world-atlas, TopoJSON |
| External API | OpenWeatherMap, Wikipedia REST API |
| Quality | ESLint, Oxlint, Prettier |
| Deployment | Vercel, Vercel Serverless Function |

## 화면 경로

| 경로 | 화면 |
| --- | --- |
| `/` | 3D 지구본 메인 화면 |
| `/destiny` | 운명의 도시 추천 |
| `/city/:cityId` | 도시 날씨·대기질·소개 상세 |
| `/favorites` | 즐겨찾는 도시 목록 |
| `/about` | 서비스 소개 및 과제 1~5 학습 기록 |
| `/practice/:stage` | 과제 1~5 단계별 실행 화면 |
| `/practice/guide` | 과제 Router의 추가 날씨 안내 View |
| `/weather` | 과제 5 누적 화면으로 이동 |
| `/weather/:cityId` | Mock Data 기반 과제용 날씨 상세 |
| 그 외 경로 | Not Found 화면 |

## API 키 보안 구조

OpenWeather API 키는 브라우저 번들에 포함하지 않습니다.

```text
Vue Client
   → /api/openweather
   → Vercel Serverless Function
   → OPENWEATHER_API_KEY를 서버에서 주입
   → OpenWeatherMap API
```

- 로컬 개발: Vite Proxy가 `.env.local`의 서버 전용 키를 사용
- 프로덕션: Vercel Environment Variable과 Serverless Function 사용
- `.env.local`은 `.gitignore`에 포함되어 Git에 업로드되지 않음

## 로컬 실행 방법

### 1. 저장소 복제 및 패키지 설치

```sh
git clone https://github.com/xixvivji/skala-vue.git
cd skala-vue
npm install
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성합니다.

```env
OPENWEATHER_API_KEY=발급받은_OpenWeather_API_Key
```

예시 파일은 `.env.example`에서 확인할 수 있습니다.

### 3. 개발 서버 실행

```sh
npm run dev
```

기본 개발 주소는 `http://localhost:3000`이며, 해당 포트가 사용 중이면 Vite가 다음 포트를 사용합니다.

### 4. 코드 검사 및 Build

```sh
npm run lint
npm run build
npm run preview
```

## 프로젝트 구조

```text
skala-vue/
├── api/
│   └── openweather.js          # OpenWeather Serverless Proxy
├── public/
│   └── textures/               # 지구본 Texture
├── src/
│   ├── api/                    # Axios API 모듈
│   ├── assets/                 # 전역 CSS
│   ├── components/
│   │   ├── exercise/           # 과제 1~5 컴포넌트
│   │   └── final/              # WorldGlobe, CitySearch, CityInfoPanel
│   ├── data/                   # 도시 Mock Data
│   ├── router/                 # Vue Router 설정
│   ├── stores/                 # Pinia Store
│   ├── views/                  # 페이지 단위 컴포넌트
│   ├── App.vue
│   └── main.js
├── .env.example
├── vercel.json
└── vite.config.js
```

## 트러블슈팅

### 1. Vite가 3000번이 아닌 다른 포트에서 실행되는 문제

**증상**

```text
Port 3000 is in use, trying another one...
```

**원인**

기존 Node/Vite 프로세스가 해당 포트를 이미 사용하고 있었습니다.

**해결**

```sh
lsof -i :3000
kill <PID>
```

기존 서버를 종료하거나 Vite가 안내한 다음 포트로 접속했습니다.

### 2. Vue 파일 Import를 찾지 못하는 문제

**증상**

```text
Failed to resolve import ... Does the file exist?
```

**원인**

파일명 대소문자와 확장자가 실제 파일과 일치하지 않거나, 컴포넌트를 Side Effect Import 형태로 불러왔습니다.

**해결**

실제 파일명과 동일한 PascalCase 및 `.vue` 확장자를 사용하고 컴포넌트 변수로 Import했습니다.

```js
import LifeCycle from '@/components/practices/basic/LifeCycle.vue'
```

### 3. OpenWeather API 키가 브라우저에 노출되는 문제

**증상**

`VITE_OPENWEATHER_API_KEY`를 사용하면 빌드된 JavaScript와 브라우저 Network 요청에서 API 키를 확인할 수 있었습니다.

**원인**

Vite에서 `VITE_` 접두사가 붙은 환경 변수는 클라이언트 코드에 포함됩니다.

**해결**

키 이름을 서버 전용 `OPENWEATHER_API_KEY`로 변경하고 `/api/openweather` Serverless Proxy를 구현했습니다. 클라이언트는 자체 API 경로만 호출하며 실제 키는 Vercel 환경 변수에서 서버가 주입합니다.

### 4. 로컬 날씨 온도가 약 295℃로 표시되는 문제

**증상**

현재 기온이 `22℃`가 아니라 `295℃`처럼 표시되었습니다.

**원인**

로컬 Vite Proxy 요청에 `units=metric`이 빠져 OpenWeather의 기본 단위인 Kelvin으로 응답받았습니다.

**해결**

Vite Proxy와 Vercel Function 요청에 다음 Query Parameter를 동일하게 적용했습니다.

```text
units=metric
lang=kr
```

### 5. 파리 상세 화면에 도시 이미지와 설명이 나오지 않는 문제

**증상**

`파리`를 검색했을 때 프랑스 도시가 아니라 곤충 등의 동음이의어 문서가 반환되었습니다.

**원인**

Wikipedia API가 도시 이름만으로는 같은 이름을 가진 문서를 구분할 수 없었습니다.

**해결**

도시 데이터에 `wikipediaTitle`을 추가하고 `파리 (프랑스)`처럼 정확한 문서명을 요청하도록 구성했습니다.

### 6. 배포 후 상세 주소를 새로고침하면 404가 발생하는 문제

**원인**

Vue Router의 History Mode 경로를 Vercel이 실제 정적 파일 경로로 해석했습니다.

**해결**

`vercel.json`에 SPA Rewrite를 추가해 모든 페이지 요청을 `index.html`로 전달했습니다.

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 7. 도시 검색 결과를 선택해도 상세 페이지로 이동하지 않는 문제

**증상**

헤더에서 도시를 검색하면 결과 목록은 표시되지만, 결과를 클릭하거나 Enter를 입력해도 `/city/:cityId` 상세 페이지로 이동하지 않았습니다.

**원인**

도시 선택 시 `searchQuery`를 먼저 초기화하면서 Query String 동기화용 `watch`의 `router.replace()`와 상세 페이지 이동용 `router.push()`가 같은 시점에 실행되었습니다. 두 Navigation이 경합하면서 상세 페이지 이동이 취소되었습니다.

**해결**

도시 선택 중임을 나타내는 반응형 상태를 추가해 Query String 동기화 Watcher를 잠시 중단했습니다. `router.push()`가 완료된 후 검색어를 초기화하도록 순서를 조정해 클릭과 Enter 입력 모두 정상적으로 상세 페이지로 이동하도록 수정했습니다.

```js
const isSelectingCity = ref(false)

watch(searchQuery, (query) => {
  if (isSelectingCity.value) return

  // 검색어와 Route Query String 동기화
})

const selectCity = async (city) => {
  if (isSelectingCity.value) return

  isSelectingCity.value = true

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
```

### 8. 모바일에서 온도 단위 전환 버튼이 사라지는 문제

**증상**

화면 너비가 `560px` 이하일 때 현재 단위 기호만 표시되고 실제 단위 전환 버튼이 사라져 섭씨와 화씨를 변경할 수 없었습니다.

**원인**

모바일 Media Query에서 `.unit-button`에 `display: none`을 적용해 Pinia의 `toggleUnit` Action을 실행하는 유일한 버튼까지 숨겼습니다.

**해결**

모바일에서도 실제 `<button>`과 `@click="configStore.toggleUnit"`을 유지했습니다. 좁은 화면에서는 긴 `단위 전환` 문구 대신 현재 단위 기호를 버튼 안에 표시하고, 동적인 `aria-label`을 추가해 작은 화면과 보조 기술 환경에서도 단위를 변경할 수 있도록 수정했습니다.

## 작성자

- GitHub: [xixvivji](https://github.com/xixvivji)
