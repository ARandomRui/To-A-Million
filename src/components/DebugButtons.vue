<script setup lang="ts">
import { useMoneyStore } from '@/stores/money'

const moneyStore = useMoneyStore()
</script>

<template>
  <div class="debug-buttons">
    <button @click="moneyStore.money += 100">+100 Money</button>
    <button @click="moneyStore.money += 500">+500 Money</button>
    <button @click="moneyStore.money += 1000">+1000 Money</button>
    <button @click="moneyStore.money = 0">Reset Money</button>
  </div>
  <p>Current Money: {{ moneyStore.money }}</p>
</template>

<style scoped>
.debug-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
</style>
