<template>
  <section class="panel">
    <h1 class="hero-title">分类：{{ slug }}</h1>
    <div v-if="loading" class="empty">加载中...</div>
    <div v-else-if="posts.length === 0" class="empty">这个分类下还没有文章</div>
    <div v-else class="post-list">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PostCard from "../components/PostCard.vue";
import { fetchPosts } from "../api";

const route = useRoute();
const slug = ref(route.params.slug);
const posts = ref([]);
const loading = ref(false);

async function load() {
  loading.value = true;
  try {
    posts.value = await fetchPosts({ category: slug.value });
  } finally {
    loading.value = false;
  }
}

watch(
  () => route.params.slug,
  (next) => {
    slug.value = next;
    load();
  }
);

onMounted(load);
</script>
