<script setup lang="ts">
import { useMoneyStore } from '@/stores/money'

const moneyStore = useMoneyStore()
</script>

<template>
  <aside class="sidebar">
    <div class="money-section">
      <span>Money:</span>
      <span class="money-counter">{{ moneyStore.money }}</span>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 200px;
  min-height: 100vh;
  padding: 1.5rem 1rem;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 1.2rem;
  border-right: 1px solid #e5e7eb;
}

.sidebar h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #333;
  font-weight: 600;
}

.money-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1rem;
  padding: 0.5rem;
  border-radius: 6px;
}

.money-counter {
  font-weight: bold;
  color: #10b981;
}

button {
  padding: 0.3rem 0.8rem;
  font-size: 0.95rem;
  background-color: #10b981;
  border: none;
  border-radius: 4px;
  transition: background-color 0.2s ease;
  align-self: flex-start;
}

button:hover {
  background-color: #0f9f76;
}
</style>
