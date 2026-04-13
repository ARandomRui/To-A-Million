<script setup lang="ts">
import { ref, computed } from 'vue'
import storyjson from '@/textadventure/start.json'
import enemyjson from '@/textadventure/enemy.json'

</script>

<template>
  <div class="game">
    <h2>Text Adventure</h2>

    <!-- Show current scene text -->
    <p>{{ currentScene.text }}</p>

<div v-if = >
    <!-- Show choices if there are any -->
    <div v-if="Object.keys(currentScene.choices).length">
      <button
        v-for="(nextScene, choice) in currentScene.choices"
        :key="choice"
        @click="goToScene(nextScene)"
        class="choice"
      >
        {{ choice }}
      </button>
    </div>

    <!-- Game over screen -->
    <div v-else>
      <p>Game Over</p>
      <button @click="restart">Restart</button>
    </div>
  </div>
</template>
