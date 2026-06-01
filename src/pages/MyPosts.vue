<script setup>
import { onMounted, ref } from "vue";
import { Notyf } from "notyf";
import { useRouter } from "vue-router";
import api from "../../api";
import { useGlobalStore } from "../stores/global";
import PostCard from "../components/PostCard.vue";

const notyf = new Notyf();
const router = useRouter();
const { user } = useGlobalStore();

const posts = ref([]);
const isLoading = ref(true);
const errorMessage = ref("");
const isDeleting = ref("");

async function loadMyPosts() {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    const response = await api.get("/posts/getAllPosts");
    const allPosts = Array.isArray(response.data)
      ? response.data
      : response.data?.posts || [];

    posts.value = allPosts.filter((post) => post.authorId === user.id);

    if (posts.value.length === 0) {
      errorMessage.value = "You have not created any posts yet.";
    }
  } catch (e) {
    if (e.response?.status === 404) {
      posts.value = [];
      errorMessage.value = "You have not created any posts yet.";
    } else {
      errorMessage.value =
        e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Unable to load your posts.";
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

    if (posts.value.length === 0) {
      errorMessage.value = "You have not created any posts yet.";
    }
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

onMounted(() => {
  if (!user.token) {
    router.replace("/login");
    return;
  }

  loadMyPosts();
});
</script>

<template>
  <div class="m-5">
    <div class="mb-4">
      <h1 class="text-dark my-5 text-center fw-bold">My Posts</h1>
    </div>

    <p v-if="isLoading" class="journal-status text-center">Loading your posts...</p>
    <p v-else-if="errorMessage" class="journal-muted text-center">{{ errorMessage }}</p>

    <div class="row g-3 container-fluid">
      <div v-for="post in posts" :key="post._id" class="col-12 col-md-6 col-xl-4">
        <PostCard
          :post="post"
          :can-edit="true"
          :can-delete="true"
          :is-deleting="isDeleting === post._id"
          @delete-post="deletePost"
        />
      </div>
    </div>
  </div>
</template>
