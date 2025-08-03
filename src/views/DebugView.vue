<script setup lang="ts">
import DebugButtons from '@/components/DebugButtons.vue'
</script>

<template>
  <div class="debug-panel">
    <h2>Debug Panel</h2>
    <DebugButtons />
  </div>
</template>

<style scoped>
.debug-panel {
  position: fixed;
  bottom: 1rem;
  right: 1rem;
  display: flex;
  flex-direction: column;
  background: rgba(0, 0, 0, 0.85);
  color: rgb(255, 255, 255);
  padding: 1rem;
  border-radius: 0.5rem;
  z-index: 1000;
  font-size: 0.9rem;
}

.h2 {
  margin: 0 0 0.5rem;
  font-size: 1.2rem;
  color: #fff;
}
</style>
