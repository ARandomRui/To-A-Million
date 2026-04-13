<script setup lang="ts">
import { ref } from 'vue'
import { useMoneyStore } from '@/stores/money'

const moneyStore = useMoneyStore()
const side = ref<'Heads' | 'Tails'>('Heads')
const flipping = ref(false)
const message = ref("Let's go gamblinggg!")
const triggerAnimation = ref(false)
const result = ref<'win' | 'lose' | null>(null)

let flipCount = 0
let maxFlips = 0 // total number of flips (you can tweak this)
const minInterval = 130 // ms, initial fast flip
const maxInterval = 300 // final slow flip
let betSide = 'Heads'

function flipStep() {
  // alternate the side
  side.value = side.value === 'Heads' ? 'Tails' : 'Heads'

  flipCount++

  if (flipCount < maxFlips) {
    // gradually slow down
    const progress = flipCount / maxFlips
    const interval = minInterval + (maxInterval - minInterval) * progress

    setTimeout(flipStep, interval)
  } else {
    // flipping ends
    flipping.value = false
    if (betSide === side.value) {
      moneyStore.money += betAmount.value || 0
    } else {
      moneyStore.money -= betAmount.value || 0
    }
    result.value = betSide === side.value ? 'win' : 'lose'
    addMessage(`You ${result.value} ${betAmount.value} ${result.value ? '!' : '.w.'}`)
  }
}

function startFlipping() {
  if (betAmount.value <= moneyStore.money) {
    addMessage(`You gambled ${betAmount.value} on ${side.value}`)
  } else {
    addMessage(`Not enough money to bet ${betAmount.value}`)
    flipping.value = false
    return
  }
  betSide = side.value // store the current side
  maxFlips = Math.floor(Math.random() * 10) + 10 // random flips between 10 and 20
  if (flipping.value) return
  flipping.value = true
  flipCount = 0
  flipStep()
}

function flipBet() {
  side.value = side.value === 'Heads' ? 'Tails' : 'Heads'
}

function addMessage(text: string) {
  message.value = text
  triggerAnimation.value = false // reset
  requestAnimationFrame(() => {
    // wait 1 frame
    triggerAnimation.value = true // trigger class
  })
}

//Betting pool
const betAmount = ref<number>(0)
</script>

<template>
  <div class="head-or-tails">
    <h2>Head or Tails</h2>
    <input
      v-model.number="betAmount"
      type="number"
      min="1"
      max="100"
      class="bet-input"
      placeholder="Enter your bet"
    />
    <div class="row2">
      <div class="flip-container" :class="{ flippingBorder: flipping }">
        <transition name="fade" mode="out-in">
          <div :key="side" class="coin-text" @click="flipBet">{{ side }}</div>
        </transition>
      </div>
      <button @click="startFlipping" :disabled="flipping" class="button">Start</button>
    </div>
    <div :class="{ animate: triggerAnimation }" class="message">{{ message }}</div>
  </div>
</template>

<style scoped>
.head-or-tails {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.bet-input {
  padding: 0.25rem 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: transparent;
  color: #ffffff;
  width: 150px;
  text-align: center;
}

.row2 {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
}

.flip-container {
  width: 120px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: #838383;
  border: 1px solid #838383;
  border-radius: 8px;
  background: transparent;
  user-select: none;
  overflow: hidden;
}

.flip-container.flippingBorder {
  border-color: #ffffff;
  color: white;
  transition: border-color 0.2s ease;
}

.coin-text {
  transition: opacity 0.1s ease;
}

.message {
  color: white;
}

/* Transition classes for <transition name="fade"> */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Animation for pop up text */
.message.animate {
  animation: floatUp 0.8s ease;
}
@keyframes floatUp {
  0% {
    opacity: 0;
    transform: translateY(10px) scale(1);
  }
  50% {
    opacity: 1;
    transform: translateY(0) scale(1.2); /* bigger */
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1); /* back to normal */
  }
}
</style>
