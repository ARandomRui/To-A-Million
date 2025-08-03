<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import Sidebar from './components/MainSidebar.vue'
import Debugview from './views/DebugView.vue'

const showDebug = ref(false)

function handleKeydown(e: KeyboardEvent) {
  if (e.shiftKey && e.key.toLowerCase() === 'd') {
    showDebug.value = !showDebug.value
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div id="app">
    <Navbar />
    <div class="layout">
      <Sidebar />
      <main class="main-content">
        <router-view />
      </main>
    </div>
    <Footer />
    <Debugview v-if="showDebug" />
  </div>
</template>

<style>
#app {
  display: flex;
  flex-direction: column; /*This makes sure that navbar, sidebar/main content, and footer stack vertically*/
  min-height: 100vh; /* Ensures the app takes at least full viewport height */
}

/* This wraps Sidebar + router-view */
.layout {
  display: flex;
  flex: 1;
}

/* Sidebar gets its own width */
.layout > Sidebar {
  flex: 0 0 220px;
  background: #f5f5f5;
  min-height: 100%;
  overflow-y: auto;
}

/* Main content grows */
.main-content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  min-width: 0;
}
</style>
