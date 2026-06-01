<script setup>
import { computed, onBeforeMount, ref } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../../api";
import { useGlobalStore } from "../stores/global";

const notyf = new Notyf();
const router = useRouter();
const store = useGlobalStore();
const { user } = store;

const email = ref("");
const password = ref("");
const isLoading = ref(false);

const isEnabled = computed(() => {
  return email.value.trim().includes("@") && password.value.trim() !== "";
});

async function handleSubmit() {
  if (!isEnabled.value || isLoading.value) return;

  isLoading.value = true;

  try {
    const res = await api.post("/users/login", {
      email: email.value.trim(),
      password: password.value,
    });

    const token = res.data?.access || res.data?.token;

    if (!token) {
      notyf.error("Invalid login response from server");
      return;
    }

    store.setToken(token);
    notyf.success("Login successful");
    router.push({ path: "/posts" });
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Login failed. Please check your email and password."
    );
  } finally {
    isLoading.value = false;
  }
}

onBeforeMount(() => {
  if (user.token) {
    router.push({ path: "/posts" });
  }
});
</script>

<template>
  <section class="journal-page">
    <div class="journal-panel journal-panel-narrow p-4 p-md-5">
      <form @submit.prevent="handleSubmit">
        <div class="mb-4">
          <p class="journal-muted text-uppercase fw-bold small mb-1">Welcome back</p>
          <h1 class="journal-title mb-1">Login</h1>
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Email address</label>
          <input type="email" class="form-control journal-input" v-model="email" />
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Password</label>
          <input type="password" class="form-control journal-input" v-model="password" />
        </div>

        <button
          type="submit"
          class="btn journal-primary w-100 fw-semibold"
          :disabled="!isEnabled || isLoading"
        >
          {{ isLoading ? "Logging in..." : "Login" }}
        </button>

        <p class="journal-muted mt-3 mb-0">
          Need an account?
          <router-link class="journal-link" to="/register">Register</router-link>
        </p>
      </form>
    </div>
  </section>
</template>
