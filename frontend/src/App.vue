<template>
  <div class="layout">
    <header class="header">
      <div class="container nav">
        <router-link to="/" class="brand">my-blog</router-link>
        <p class="slogan">记录生活与思考</p>
        <nav class="top-links">
          <router-link to="/">首页</router-link>
          <router-link :to="adminLink">后台</router-link>
          <template v-if="loggedIn">
            <router-link to="/admin/posts">文章</router-link>
            <router-link to="/admin/categories">分类</router-link>
            <router-link to="/admin/tags">标签</router-link>
            <router-link to="/admin/comments">评论</router-link>
            <button type="button" class="nav-button" @click="logout">退出</button>
          </template>
        </nav>
      </div>
    </header>

    <main class="container main">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container">© {{ year }} my-blog</div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { clearToken, isLoggedIn } from "./stores/auth";

const year = new Date().getFullYear();
const router = useRouter();
const loggedIn = computed(() => isLoggedIn());
const adminLink = computed(() => (loggedIn.value ? "/admin" : "/admin/login"));

function logout() {
  clearToken();
  router.push("/admin/login");
}
</script>
