<script setup lang="ts">
import BasicMoneyButton from '@/components/BasicMoneyButton.vue'
</script>

<template>
  <div class="store">
    <BasicMoneyButton />
  </div>
</template>

<style scoped>
.store {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
