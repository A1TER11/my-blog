<template>
  <section class="panel" v-if="post">
    <img
      v-if="post.cover_image && coverVisible"
      :src="post.cover_image"
      :alt="post.title"
      class="detail-cover"
      @error="hideCover"
    />
    <h1 class="hero-title">{{ post.title }}</h1>
    <div class="post-meta">
      <router-link v-if="post.category_slug" :to="`/category/${post.category_slug}`" class="chip">
        {{ post.category_name }}
      </router-link>
      <span>{{ formatDate(post.created_at) }}</span>
    </div>
    <div v-if="post.tags && post.tags.length > 0" class="chips">
      <span v-for="tag in post.tags" :key="tag.slug" class="chip"># {{ tag.name }}</span>
    </div>
    <p class="post-summary">{{ post.summary }}</p>
    <article class="post-content markdown" v-html="renderMarkdown(post.content)"></article>

    <hr class="split" />

    <h2>评论</h2>
    <form class="form-grid" @submit.prevent="submitComment">
      <input v-model="commentForm.authorName" placeholder="你的昵称" />
      <input v-model="commentForm.authorEmail" placeholder="邮箱（可选）" />
      <textarea v-model="commentForm.content" rows="4" placeholder="写下你的评论"></textarea>
      <button type="submit">提交评论</button>
    </form>
    <p v-if="commentMessage" class="tip">{{ commentMessage }}</p>

    <div v-if="comments.length === 0" class="empty">还没有评论</div>
    <div v-else class="comment-list">
      <article v-for="item in comments" :key="item.id" class="comment-card">
        <div class="comment-head">
          <strong>{{ item.author_name }}</strong>
          <span>{{ formatDate(item.created_at) }}</span>
        </div>
        <p>{{ item.content }}</p>
      </article>
    </div>
  </section>

  <div v-else class="empty">加载中...</div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useRoute } from "vue-router";
import { createPostComment, fetchPostComments, fetchPostDetail } from "../api";
import { renderMarkdown } from "../utils/markdown";

const route = useRoute();
const post = ref(null);
const comments = ref([]);
const commentMessage = ref("");
const coverVisible = ref(true);
const commentForm = reactive({
  authorName: "",
  authorEmail: "",
  content: ""
});

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("zh-CN");
}

function hideCover() {
  coverVisible.value = false;
}

async function loadComments() {
  comments.value = await fetchPostComments(route.params.slug);
}

async function submitComment() {
  commentMessage.value = "";
  await createPostComment(route.params.slug, commentForm);
  commentMessage.value = "评论已提交，审核后显示。";
  commentForm.authorName = "";
  commentForm.authorEmail = "";
  commentForm.content = "";
}

onMounted(async () => {
  post.value = await fetchPostDetail(route.params.slug);
  await loadComments();
});
</script>
