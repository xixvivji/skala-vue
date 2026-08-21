<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <section>
    <h3>📖 날씨 생활 안내</h3>
    <hr />
    <ul>
      <li>기온이 높은 날에는 충분한 물을 마셔 주세요.</li>
      <li>비가 오는 지역에서는 우산을 준비해 주세요.</li>
      <li>체감 온도와 습도도 함께 확인해 주세요.</li>
    </ul>
    <button @click="router.push('/')">날씨 대시보드로 돌아가기</button>
  </section>
</template>
