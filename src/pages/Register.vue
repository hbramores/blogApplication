<script setup>
import { computed, onBeforeMount, ref } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../../api.js";
import { useGlobalStore } from "../stores/global.js";

const email = ref("");
const username = ref("");
const password = ref("");
const confirmPassword = ref("");
const isLoading = ref(false);

const notyf = new Notyf();
const router = useRouter();
const { user } = useGlobalStore();

const isEnabled = computed(() => {
  return (
    username.value.trim() !== "" &&
    email.value.trim().includes("@") &&
    password.value.length >= 8 &&
    confirmPassword.value.trim() !== "" &&
    password.value === confirmPassword.value
  );
});

async function handleSubmit() {
  if (!isEnabled.value || isLoading.value) return;

  isLoading.value = true;

  try {
    await api.post("/users/register", {
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value,
    });

    notyf.success("Registration successful");
    router.push({ path: "/login" });
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Registration failed. Check your email and password."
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
          <p class="journal-muted text-uppercase fw-bold small mb-1">Start writing</p>
          <h1 class="journal-title mb-1">Register</h1>
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Username</label>
          <input type="text" class="form-control journal-input" v-model="username" />
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Email</label>
          <input type="email" class="form-control journal-input" v-model="email" />
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Password</label>
          <input type="password" class="form-control journal-input" v-model="password" />
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Confirm password</label>
          <input type="password" class="form-control journal-input" v-model="confirmPassword" />
        </div>

        <button
          type="submit"
          class="btn journal-primary w-100 fw-semibold"
          :disabled="!isEnabled || isLoading"
        >
          {{ isLoading ? "Submitting..." : "Submit" }}
        </button>

        <p class="journal-muted mt-3 mb-0">
          Already registered?
          <router-link class="journal-link" to="/login">Login</router-link>
        </p>
      </form>
    </div>
  </section>
</template>
