<script setup>
import { computed, onMounted, ref } from "vue";
import { Notyf } from "notyf";
import { useRoute } from "vue-router";
import api from "../../api";
import { useGlobalStore } from "../stores/global";

const route = useRoute();
const notyf = new Notyf();
const { user } = useGlobalStore();

const post = ref(null);
const comment = ref("");
const fetchedComments = ref([]);
const isLoading = ref(true);
const isSavingComment = ref(false);
const errorMessage = ref("");

const comments = computed(() => {
  return fetchedComments.value.length > 0 ? fetchedComments.value : post.value?.comments || [];
});
const formattedCreatedOn = computed(() => {
  if (!post.value?.createdOn) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(post.value.createdOn));
});

async function loadPost() {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    const response = await api.get(`/posts/getSpecificPost/${route.params.id}`);
    post.value = response.data;
    fetchedComments.value = response.data?.comments || [];
  } catch (e) {
    errorMessage.value =
      e.response?.data?.message ||
      e.response?.data?.error?.message ||
      "Unable to load post.";
    notyf.error(errorMessage.value);
  } finally {
    isLoading.value = false;
  }
}

async function addComment() {
  if (!comment.value.trim() || isSavingComment.value) return;

  isSavingComment.value = true;

  try {
    const response = await api.post(`/posts/addComment/${route.params.id}`, {
      comment: comment.value.trim(),
    });

    notyf.success("Comment added");
    comment.value = "";

    fetchedComments.value = response.data?.comments || fetchedComments.value;
    await loadPost();
  } catch (e) {
    notyf.error(
      e.response?.data?.message ||
        e.response?.data?.error?.message ||
        "Unable to add comment."
    );
  } finally {
    isSavingComment.value = false;
  }
}

onMounted(loadPost);
</script>

<template>
  <section class="journal-page">
    <router-link class="btn journal-secondary btn-sm mb-3 fw-semibold" to="/posts">
      Back to Posts
    </router-link>

    <p v-if="isLoading" class="journal-status">Loading post...</p>
    <p v-else-if="errorMessage" class="journal-error">{{ errorMessage }}</p>

    <article v-else-if="post" class="journal-panel journal-panel-wide p-4 p-md-5">
      <img
        v-if="post.imageUrl"
        class="post-detail-image mb-3"
        :src="post.imageUrl"
        :alt="post.title"
      />
      <h1 class="journal-title mb-3">{{ post.title }}</h1>
      <div class="d-flex flex-wrap gap-3 mb-4 journal-muted">
        <span><strong class="journal-label">Author:</strong> {{ post.author }}</span>
        <span><strong class="journal-label">Date Created:</strong> {{ formattedCreatedOn }}</span>
      </div>
      <p class="post-content journal-muted">{{ post.content }}</p>

      <section class="mt-4">
        <h2 class="h5 journal-title">Comments</h2>
        <p v-if="comments.length === 0" class="journal-muted">No comments yet.</p>
        <ul v-else class="list-group">
          <li v-for="item in comments" :key="item._id || item.comment" class="list-group-item comment-item">
            <p class="mb-1">
              <strong class="journal-label">Author:</strong>
              {{ item.author || item.userId || "Unknown user" }}
            </p>
            <p class="mb-0">
              <strong class="journal-label">Comment:</strong>
              {{ item.comment }}
            </p>
          </li>
        </ul>
      </section>

      <form v-if="user.token" class="mt-4" @submit.prevent="addComment">
        <label class="form-label journal-label" for="postComment">Add comment</label>
        <textarea
          id="postComment"
          class="form-control journal-input"
          rows="3"
          v-model="comment"
        ></textarea>

        <button
          id="addComment"
          type="submit"
          class="btn journal-primary mt-2 fw-semibold"
          :disabled="!comment.trim() || isSavingComment"
        >
          {{ isSavingComment ? "Saving..." : "Add Comment" }}
        </button>
      </form>

      <p v-else class="journal-muted mt-4 mb-0">
        Login to add a comment.
      </p>
    </article>
  </section>
</template>

<style>
.post-detail-image {
  width: 100%;
  max-height: 420px;
  object-fit: cover;
  border-radius: 6px;
}

.post-content {
  white-space: pre-line;
  line-height: 1.7;
}

.comment-item {
  background: #fffaf3;
  border-color: #d7c3ae;
  color: #3e2c23;
}
</style>
