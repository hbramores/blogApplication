<script setup>
import { computed } from "vue";
import { useGlobalStore } from "../stores/global";

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  canEdit: {
    type: Boolean,
    default: false,
  },
  canDelete: {
    type: Boolean,
    default: false,
  },
  isDeleting: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["delete-post"]);

const { user } = useGlobalStore();
const commentCount = computed(() => props.post.comments?.length || 0);
const contentPreview = computed(() => {
  const content = props.post.content || "";

  if (content.length <= 120) {
    return content;
  }

  return `${content.slice(0, 120).trim()}...`;
});
const formattedCreatedOn = computed(() => {
  if (!props.post.createdOn) return "";

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  }).format(new Date(props.post.createdOn));
});
</script>

<template>
  <article class="post-card p-3  h-100 shadow rounded ">
    <div class="d-flex flex-column gap-2 h-100">
      <div class="p-2">
        <img
          v-if="post.imageUrl"
          class="post-image mb-3"
          :src="post.imageUrl"
          :alt="post.title"
        />
        <h2 class="h5 title fw-bold mb-1">{{ post.title }}</h2>
        <p class="text-secondary mb-1"><strong class="text">Content:</strong> {{ contentPreview }}</p>
        <p class="text-secondary mb-1"><strong class="text">Author:</strong> {{ post.author }}</p>
        <p class="text-secondary mb-1"><strong class="text">Date Created:</strong> {{ formattedCreatedOn }}</p>
      </div>

      <p class="text-muted mt-2 mb-0">
        {{ commentCount }} {{ commentCount === 1 ? "comment" : "comments" }}
      </p>

      <div class="d-flex flex-wrap gap-2 mt-auto">
        <router-link
          class="btn btn-view btn-sm fw-semibold"
          :to="`/posts/${post._id}`"
        >
          View Post
        </router-link>

        <router-link
          v-if="canEdit"
          class="btn btn-outline-dark btn-sm fw-semibold"
          :to="`/updatePost/${post._id}`"
        >
          Edit
        </router-link>

        <button
          v-if="canDelete"
          class="btn btn-outline-danger btn-sm fw-semibold"
          type="button"
          :disabled="isDeleting"
          @click="$emit('delete-post', post)"
        >
          {{ isDeleting ? "Deleting..." : "Delete" }}
        </button>
      </div>
    </div>
  </article>
</template>

<style>
.post-card{
  background-color: #F3E9DC;
}
.title{
  color: #3E2C23;
}
.text{
  color: #6B625A;
}
.btn-view{
  background-color: #C4A484;
}
.post-image{
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 6px;
}
</style>
