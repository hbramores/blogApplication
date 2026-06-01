<script setup>
import NavbarComponent from "./components/NavbarComponent.vue";
</script>

<template>
  <NavbarComponent />
  <main class="app-shell">
    <router-view />
  </main>
</template>
