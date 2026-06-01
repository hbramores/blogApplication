<template>
  <div class="container text-center py-5">
    <h1>404 Error</h1>
    <p>Page Not Found</p>
    <router-link class="btn btn-outline-secondary" :to="{ name: 'Movies' }">
      Back to Movies
    </router-link>
  </div>
</template>
