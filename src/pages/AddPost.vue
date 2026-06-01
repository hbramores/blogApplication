<script setup>
import { computed, onMounted, ref } from "vue";
import { Notyf } from "notyf";
import { useRoute, useRouter } from "vue-router";
import api from "../../api";
import { useGlobalStore } from "../stores/global";

const route = useRoute();
const router = useRouter();
const notyf = new Notyf();
const { user } = useGlobalStore();

const title = ref("");
const content = ref("");
const imageUrl = ref("");
const isLoading = ref(false);
const isFetching = ref(false);

const postId = computed(() => route.params.id);
const isEditMode = computed(() => Boolean(postId.value));
const isEnabled = computed(() => {
  return title.value.trim() !== "" && content.value.trim() !== "";
});

async function loadPost() {
  if (!isEditMode.value) return;

  isFetching.value = true;

  try {
    const response = await api.get(`/posts/getSpecificPost/${postId.value}`);
    title.value = response.data.title || "";
    content.value = response.data.content || "";
    imageUrl.value = response.data.imageUrl || "";
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Unable to load post."
    );
    router.push("/posts");
  } finally {
    isFetching.value = false;
  }
}

async function handleSubmit() {
  if (!isEnabled.value || isLoading.value) return;

  isLoading.value = true;

  const payload = {
    title: title.value.trim(),
    content: content.value.trim(),
    imageUrl: imageUrl.value.trim(),
  };

  try {
    if (isEditMode.value) {
      await api.patch(`/posts/updatePost/${postId.value}`, payload);
      notyf.success("Post updated");
    } else {
      await api.post("/posts/addPost", payload);
      notyf.success("Post added");
    }

    router.push("/posts");
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Unable to save post."
    );
  } finally {
    isLoading.value = false;
  }
}

onMounted(() => {
  if (!user.token) {
    router.replace("/login");
    return;
  }

  loadPost();
});
</script>

<template>
  <section class="journal-page">
    <div class="journal-panel journal-panel-wide p-4 p-md-5">
      <p v-if="isFetching" class="journal-status mb-0">Loading post...</p>

      <form v-else @submit.prevent="handleSubmit">
        <div class="mb-4">
          <p class="journal-muted text-uppercase fw-bold small mb-1">
            {{ isEditMode ? "Edit entry" : "New entry" }}
          </p>
          <h1 class="journal-title mb-1">{{ isEditMode ? "Update Post" : "Add Post" }}</h1>
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Title</label>
          <input type="text" class="form-control journal-input" v-model="title" />
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Content</label>
          <textarea class="form-control journal-input" rows="8" v-model="content"></textarea>
        </div>

        <div class="mb-3">
          <label class="form-label journal-label">Image URL</label>
          <input
            type="url"
            class="form-control journal-input"
            placeholder="https://example.com/image.jpg"
            v-model="imageUrl"
          />
        </div>

        <div class="d-flex flex-wrap gap-2">
          <button
            type="submit"
            class="btn journal-primary fw-semibold"
            :disabled="!isEnabled || isLoading"
          >
            {{ isLoading ? "Saving..." : isEditMode ? "Update" : "Add Post" }}
          </button>

          <router-link class="btn journal-secondary fw-semibold" to="/posts">
            Cancel
          </router-link>
        </div>
      </form>
    </div>
  </section>
</template>
