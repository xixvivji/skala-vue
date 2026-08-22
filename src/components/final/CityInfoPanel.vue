<template>
  <section class="panel city-info-panel">
    <header class="panel-header">
      <slot name="header"></slot>
    </header>

    <div class="panel-content">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.city-info-panel {
  min-width: 0;
}

.panel-header {
  margin-bottom: 14px;
}

.panel-content {
  min-width: 0;
}
</style>
