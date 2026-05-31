<template>
  <section class="panel auth-panel">
    <h1 class="hero-title">后台登录</h1>
    <form class="form-grid" @submit.prevent="submit">
      <input v-model="form.username" placeholder="用户名" />
      <input v-model="form.password" type="password" placeholder="密码" />
      <button type="submit">登录</button>
    </form>
    <p class="tip">第一次登录时，如果数据库里还没有这个账号，系统会自动创建。</p>
    <p v-if="error" class="error">{{ error }}</p>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { adminLogin } from "../api";
import { setToken } from "../stores/auth";

const route = useRoute();
const router = useRouter();
const error = ref("");
const form = reactive({ username: "admin", password: "123456" });

async function submit() {
  error.value = "";
  try {
    const result = await adminLogin(form);
    setToken(result.token);
    router.push(route.query.redirect || "/admin");
  } catch (err) {
    error.value = err?.response?.data?.message || "登录失败";
  }
}
</script>
