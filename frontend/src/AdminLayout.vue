<template>
  <div class="admin-shell">
    <header class="admin-bar">
      <div class="container admin-nav">
        <router-link to="/" class="brand">my-blog</router-link>
        <nav class="admin-links">
          <router-link to="/admin/posts">文章管理</router-link>
          <router-link to="/admin/editor">写文章</router-link>
          <button type="button" class="link-button" @click="logout">退出</button>
        </nav>
      </div>
    </header>

    <main class="container main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { clearToken } from "./stores/auth";

const router = useRouter();

function logout() {
  clearToken();
  router.push("/");
}
</script>
