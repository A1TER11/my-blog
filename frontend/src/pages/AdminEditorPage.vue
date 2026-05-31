<template>
  <section class="panel">
    <h1 class="hero-title">{{ isEdit ? "编辑文章" : "新建文章" }}</h1>
    <form class="editor-grid" @submit.prevent="save">
      <input v-model="form.title" placeholder="标题" />
      <input v-model="form.slug" placeholder="slug，例如 hello-world" />
      <input v-model="form.summary" placeholder="摘要" />

      <select v-model="form.categoryId">
        <option value="">不选分类</option>
        <option v-for="item in categories" :key="item.id" :value="String(item.id)">
          {{ item.name }}
        </option>
      </select>

      <div class="tag-picker">
        <label v-for="tag in tags" :key="tag.id" class="tag-item">
          <input
            type="checkbox"
            :value="tag.id"
            :checked="selectedTagIds.includes(tag.id)"
            @change="toggleTag(tag.id)"
          />
          <span>{{ tag.name }}</span>
        </label>
      </div>

      <div class="cover-block">
        <input v-model="form.coverImage" placeholder="封面图地址" />
        <label class="cover-upload">
          选择本地图片
          <input type="file" accept="image/*" @change="handleCoverUpload" />
        </label>
      </div>

      <div v-if="coverPreview" class="cover-preview-wrap">
        <img :src="coverPreview" alt="封面预览" class="cover-preview" />
      </div>

      <select v-model="form.status">
        <option value="draft">草稿</option>
        <option value="published">发布</option>
      </select>

      <div class="editor-split">
        <textarea v-model="form.content" rows="18" placeholder="Markdown 正文内容"></textarea>
        <article class="preview markdown" v-html="previewHtml"></article>
      </div>

      <button type="submit" class="primary-button">保存</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  createAdminPost,
  fetchAdminCategoryOptions,
  fetchAdminPostById,
  fetchAdminTagOptions,
  updateAdminPost,
  uploadAdminImage
} from "../api";
import { renderMarkdown } from "../utils/markdown";

const route = useRoute();
const router = useRouter();
const error = ref("");
const categories = ref([]);
const tags = ref([]);
const selectedTagIds = ref([]);
const coverPreview = ref("");
const isEdit = computed(() => Boolean(route.params.id));
const form = reactive({
  title: "",
  slug: "",
  summary: "",
  categoryId: "",
  coverImage: "",
  status: "draft",
  content: "# 标题\n\n写点正文内容。"
});

const previewHtml = computed(() => renderMarkdown(form.content));

function fill(post) {
  form.title = post.title || "";
  form.slug = post.slug || "";
  form.summary = post.summary || "";
  form.categoryId = post.category_id ? String(post.category_id) : "";
  form.coverImage = post.cover_image || "";
  coverPreview.value = form.coverImage || "";
  form.status = post.status || "draft";
  form.content = post.content || "";
  selectedTagIds.value = (post.tags || []).map((item) => Number(item.id));
}

function toggleTag(id) {
  if (selectedTagIds.value.includes(id)) {
    selectedTagIds.value = selectedTagIds.value.filter((item) => item !== id);
  } else {
    selectedTagIds.value = [...selectedTagIds.value, id];
  }
}

async function handleCoverUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  error.value = "";

  try {
    const reader = new FileReader();
    const dataUrl = await new Promise((resolve, reject) => {
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("图片读取失败"));
      reader.readAsDataURL(file);
    });

    const result = await uploadAdminImage(dataUrl);
    form.coverImage = result.url;
    coverPreview.value = result.url;
  } catch (err) {
    error.value = err?.response?.data?.message || err?.message || "图片上传失败";
  }
}

async function save() {
  error.value = "";
  try {
    const payload = {
      title: form.title,
      slug: form.slug,
      summary: form.summary,
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      coverImage: form.coverImage,
      status: form.status,
      content: form.content,
      tagIds: selectedTagIds.value
    };

    if (isEdit.value) {
      await updateAdminPost(route.params.id, payload);
    } else {
      await createAdminPost(payload);
    }

    router.push("/admin/posts");
  } catch (err) {
    error.value = err?.response?.data?.message || "保存失败";
  }
}

onMounted(async () => {
  const [categoryData, tagData] = await Promise.all([
    fetchAdminCategoryOptions(),
    fetchAdminTagOptions()
  ]);
  categories.value = categoryData;
  tags.value = tagData;

  if (!isEdit.value) return;
  const data = await fetchAdminPostById(route.params.id);
  fill(data);
});
</script>
