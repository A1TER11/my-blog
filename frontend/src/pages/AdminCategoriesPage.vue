<template>
  <section class="panel">
    <div class="admin-head">
      <h1 class="hero-title">分类管理</h1>
      <button type="button" class="primary-button" @click="createNew">新增分类</button>
    </div>

    <table class="admin-table">
      <thead>
        <tr>
          <th>名称</th>
          <th>Slug</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in items" :key="item.id">
          <td><input v-model="item.name" /></td>
          <td><input v-model="item.slug" /></td>
          <td class="actions">
            <button type="button" class="primary-button small" @click="save(item)">保存</button>
            <button type="button" class="ghost-button small" @click="remove(item.id)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { createAdminCategory, deleteAdminCategory, fetchAdminCategories, updateAdminCategory } from "../api";

const items = ref([]);

async function load() {
  items.value = await fetchAdminCategories();
}

function createNew() {
  items.value.unshift({ id: `new-${Date.now()}`, name: "", slug: "" });
}

async function save(item) {
  if (String(item.id).startsWith("new-")) {
    await createAdminCategory({ name: item.name, slug: item.slug });
  } else {
    await updateAdminCategory(item.id, { name: item.name, slug: item.slug });
  }
  await load();
}

async function remove(id) {
  if (!confirm("确定删除吗？")) return;
  await deleteAdminCategory(id);
  await load();
}

onMounted(load);
</script>
