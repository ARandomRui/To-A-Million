<script setup lang="ts">
import { useMoneyStore } from '@/stores/money'

const moneyStore = useMoneyStore()
</script>

<template>
  <button @click="moneyStore.increment()"> </button>
</template>

<style scoped>

</style>
