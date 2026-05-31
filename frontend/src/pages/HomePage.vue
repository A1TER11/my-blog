<template>
  <section class="panel">
    <h1 class="hero-title">最近文章</h1>

    <form class="search-row" @submit.prevent="searchPosts">
      <input v-model="keyword" placeholder="搜索标题或摘要" />
      <button type="submit">搜索</button>
    </form>

    <div class="side-list">
      <div class="chips">
        <span class="section-title">分类：</span>
        <router-link v-for="item in categories" :key="item.id" :to="`/category/${item.slug}`" class="chip">
          {{ item.name }} ({{ item.post_count }})
        </router-link>
      </div>
    </div>

    <div v-if="loading" class="empty">加载中...</div>
    <div v-else-if="posts.length === 0" class="empty">还没有符合条件的文章</div>
    <div v-else class="post-list">
      <PostCard v-for="post in posts" :key="post.id" :post="post" />
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import PostCard from "../components/PostCard.vue";
import { fetchCategories, fetchPosts } from "../api";

const posts = ref([]);
const categories = ref([]);
const keyword = ref("");
const loading = ref(false);

async function loadPosts(params = {}) {
  loading.value = true;
  try {
    posts.value = await fetchPosts(params);
  } finally {
    loading.value = false;
  }
}

async function searchPosts() {
  await loadPosts({ keyword: keyword.value });
}

onMounted(async () => {
  loading.value = true;
  try {
    const [postData, categoryData] = await Promise.all([
      fetchPosts(),
      fetchCategories()
    ]);
    posts.value = postData;
    categories.value = categoryData;
  } finally {
    loading.value = false;
  }
});
</script>
