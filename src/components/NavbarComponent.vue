<script setup>
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const router = useRouter();
const store = useGlobalStore();
const { user } = store;

const handleLogout = () => {
  store.clearUser();
  router.push("/login");
};
</script>

<template>
  <nav class="navbar navbar-expand-lg border-bottom px-3 shadow sticky-top">
    <router-link class="navbar-brand fw-bold fs-3 " to="/posts">
      CaffeINaga
    </router-link>

    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <router-link class="nav-link " to="/posts">
            Posts
          </router-link>
        </li>

        <li v-if="user.token" class="nav-item">
          <router-link class="nav-link " to="/addPost">
            Add Post
          </router-link>
        </li>

        <li v-if="user.token" class="nav-item">
          <router-link class="nav-link " to="/myPosts">
            My Posts
          </router-link>
        </li>

        <template v-if="!user.token">
          <li class="nav-item">
            <router-link class="nav-link " to="/register">
              Register
            </router-link>
          </li>

          <li class="nav-item">
            <router-link class="nav-link " to="/login">
              Login
            </router-link>
          </li>
        </template>

        <template v-else>
          <li class="nav-item">
            <button class="nav-link text-danger btn btn-link text-decoration-none" type="button" @click="handleLogout">
              Logout
            </button>
          </li>
        </template>
      </ul>
    </div>
  </nav>
</template>

<style>
.navbar{
  background-color: #F3E9DC;
}
.navbar-brand{
  color: #3E2C23;
}

</style>
