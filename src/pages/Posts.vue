<script setup>
import { onMounted, ref } from "vue";
import { Notyf } from "notyf";
import api from "../../api";
import { useGlobalStore } from "../stores/global";
import PostCard from "../components/PostCard.vue";

const notyf = new Notyf();
const { user } = useGlobalStore();

const posts = ref([]);
const isLoading = ref(true);
const errorMessage = ref("");
const isDeleting = ref("");

async function loadPosts() {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    const response = await api.get("/posts/getAllPosts");
    posts.value = Array.isArray(response.data)
      ? response.data
      : response.data?.posts || [];
  } catch (e) {
    if (e.response?.status === 404) {
      posts.value = [];
      errorMessage.value = "No posts found.";
    } else {
      errorMessage.value =
        e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Unable to load posts.";
      notyf.error(errorMessage.value);
    }
  } finally {
    isLoading.value = false;
  }
}

async function deletePost(post) {
  const confirmDelete = confirm(`Delete "${post.title}"?`);
  if (!confirmDelete || isDeleting.value) return;

  isDeleting.value = post._id;

  try {
    await api.delete(`/posts/deletePost/${post._id}`);
    posts.value = posts.value.filter((item) => item._id !== post._id);
    notyf.success("Post deleted");
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Failed to delete post"
    );
  } finally {
    isDeleting.value = "";
  }
}

onMounted(loadPosts);
</script>

<template>
  <div class="m-5">
    <div class="mb-4">
      <h1 class="text-dark my-5 text-center fw-bold">Post Feeds</h1>
    </div>

    <p v-if="isLoading" class="text-light">Loading posts...</p>
    <p v-else-if="errorMessage" class="text-secondary">{{ errorMessage }}</p>

    <div class="row g-3 container-fluid ">
      <div v-for="post in posts" :key="post._id" class="col-12 col-md-6 col-xl-4">
        <PostCard
          :post="post"
          :can-edit="post.authorId === user.id"
          :can-delete="post.authorId === user.id || user.isAdmin"
          :is-deleting="isDeleting === post._id"
          @delete-post="deletePost"
        />
      </div>
    </div>
  </div>
</template>
