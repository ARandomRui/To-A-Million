<script setup lang="ts">
import { ref } from 'vue'

const side = ref<'Heads' | 'Tails'>('Heads')
const flipping = ref(false)

let flipCount = 0
const maxFlips = 20 // total number of flips (you can tweak this)
const minInterval = 130 // ms, initial fast flip
const maxInterval = 300 // final slow flip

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
  }
}

function startFlipping() {
  if (flipping.value) return
  flipping.value = true
  flipCount = 0
  flipStep()
}

//Betting pool
const betAmount = ref<number | null>(null)
</script>

<template>
  <div class="head-or-tails">
    <h2>Head or Tails</h2>
    <input
      v-model.number="betAmount"
      type="number"
      min="1"
      class="bet-input"
      placeholder="Enter your bet"
    />
    <div class="row2">
      <div class="flip-container" :class="{ flippingBorder: flipping }">
        <transition name="fade" mode="out-in">
          <div :key="side" class="coin-text">{{ side }}</div>
        </transition>
      </div>
      <button @click="startFlipping" :disabled="flipping" class="button">Start</button>
    </div>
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
  width: 120px;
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

/* Transition classes for <transition name="fade"> */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.1s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
