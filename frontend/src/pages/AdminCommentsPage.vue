<template>
  <section class="panel">
    <h1 class="hero-title">评论审核</h1>
    <table class="admin-table">
      <thead>
        <tr>
          <th>文章</th>
          <th>评论者</th>
          <th>内容</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.post_title }}</td>
          <td>{{ item.author_name }}</td>
          <td>{{ item.content }}</td>
          <td><span :class="['status-pill', item.status]">{{ statusText(item.status) }}</span></td>
          <td class="actions">
            <button type="button" class="primary-button small" @click="approve(item.id)">通过</button>
            <button type="button" class="ghost-button small" @click="reject(item.id)">拒绝</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { fetchAdminComments, updateAdminCommentStatus } from "../api";

const items = ref([]);

async function load() {
  items.value = await fetchAdminComments();
}

async function approve(id) {
  await updateAdminCommentStatus(id, "approved");
  await load();
}

async function reject(id) {
  await updateAdminCommentStatus(id, "rejected");
  await load();
}

function statusText(status) {
  const map = {
    pending: "待审核",
    approved: "已通过",
    rejected: "已拒绝"
  };
  return map[status] || status;
}

onMounted(load);
</script>
