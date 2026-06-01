<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const store = useGlobalStore();

onMounted(() => {
  store.clearUser();
  router.replace("/login");
});
</script>

<template>
  <p>Logging out...</p>
</template>
