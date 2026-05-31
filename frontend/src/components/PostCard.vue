<template>
  <article class="post-card">
    <router-link v-if="post.cover_image" :to="`/post/${post.slug}`" class="post-cover-link">
      <img :src="post.cover_image" :alt="post.title" class="post-cover" @error="hideImage" />
    </router-link>
    <div>
      <h2 class="post-title">
        <router-link :to="`/post/${post.slug}`">{{ post.title }}</router-link>
      </h2>
      <p class="post-summary">{{ post.summary || "这篇文章暂时没有摘要。" }}</p>
    </div>
    <div class="post-meta">
      <router-link
        v-if="post.category_slug"
        :to="`/category/${post.category_slug}`"
        class="chip"
      >
        {{ post.category_name }}
      </router-link>
      <span>{{ formatDate(post.created_at) }}</span>
    </div>
  </article>
</template>

<script setup>
import { ref } from "vue";

const coverBroken = ref(false);

defineProps({
  post: {
    type: Object,
    required: true
  }
});

function hideImage(event) {
  if (coverBroken.value) return;
  coverBroken.value = true;
  event.target.closest(".post-cover-link")?.remove();
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("zh-CN");
}
</script>
