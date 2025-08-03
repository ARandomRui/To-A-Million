// stores/money.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMoneyStore = defineStore(
  'money',
  () => {
    const money = ref(0)

    function increment() {
      money.value++
    }

    return { money, increment }
  },
  {
    persist: true,
  },
)
