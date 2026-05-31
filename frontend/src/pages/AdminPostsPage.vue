<template>
  <section class="panel">
    <div class="admin-head">
      <h1 class="hero-title">文章管理</h1>
      <router-link to="/admin/editor" class="primary-link">新建文章</router-link>
    </div>

    <div v-if="loading" class="empty">加载中...</div>
    <table v-else class="admin-table">
      <thead>
        <tr>
          <th>标题</th>
          <th>状态</th>
          <th>更新时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="post in posts" :key="post.id">
          <td>{{ post.title }}</td>
          <td>{{ post.status }}</td>
          <td>{{ formatDate(post.updated_at) }}</td>
          <td class="actions">
            <router-link :to="`/admin/editor/${post.id}`" class="primary-link small">编辑</router-link>
            <button type="button" class="ghost-button small" @click="remove(post.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { fetchAdminPosts, deleteAdminPost } from "../api";

const posts = ref([]);
const loading = ref(false);

function formatDate(value) {
  return value ? new Date(value).toLocaleString("zh-CN") : "";
}

async function load() {
  loading.value = true;
  try {
    posts.value = await fetchAdminPosts();
  } finally {
    loading.value = false;
  }
}

async function remove(id) {
  if (!confirm("确定删除这篇文章吗？")) return;
  await deleteAdminPost(id);
  await load();
}

onMounted(load);
</script>
