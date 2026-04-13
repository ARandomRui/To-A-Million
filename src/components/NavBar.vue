<script setup lang="ts"></script>

<template>
  <nav>
    <div class="logo">Kitsune's Playground</div>
    <div class="nav-links">
      <router-link to="/" exact>Gambling</router-link>
      <router-link to="/about">Store</router-link>
      <router-link to="/story">Story</router-link>
      <router-link to="/test">Testing</router-link>
    </div>
  </nav>
</template>

<style scoped>
nav {
  background-color: black;
  display: flex;
  align-items: center;
  padding: 0.5rem 0rem 0rem 0rem;
}

.logo {
  color: white;
  width: 200px;
  text-align: center;
}

.nav-links {
  display: flex;
  z-index: 10; /* make sure it draws above other elements */
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  gap: 2px;
  background: transparent;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  transition: background-color 0.3s;
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  box-shadow: 1px -1px 1px rgba(255, 255, 255); /* white glow */
}

.nav-links a:hover {
  background-color: var(--color-background-soft);
}

.nav-links a.router-link-exact-active {
  background-color: var(--color-background);
  padding-top: 0.7rem; /* taller top padding */
  margin-top: -0.2rem; /* adjust margin to align with the nav bar */
}
</style>
