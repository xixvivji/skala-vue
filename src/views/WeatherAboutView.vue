<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <section>
    <h3>ℹ️ 서비스 소개</h3>
    <hr />
    <p>Vue 3와 Vue Router 4로 만든 지역별 날씨 대시보드입니다.</p>
    <p>새로고침 없이 목록, 상세 페이지와 안내 페이지를 이동할 수 있습니다.</p>
    <button @click="router.push('/')">대시보드 홈으로 이동</button>
  </section>
</template>
