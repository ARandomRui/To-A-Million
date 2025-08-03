<script setup lang="ts">
import BasicMoneyButton from '@/components/BasicMoneyButton.vue'
import HeadOrTails from '@/components/HeadOrTails.vue'
</script>

<template>
  <div class="home">
    <BasicMoneyButton />
    <HeadOrTails />
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
