<template>
  <section class="panel">
    <h1 class="hero-title">后台总览</h1>
    <p class="tip">从这里直接进入文章、分类、标签和评论管理，不用手输网址。</p>

    <div class="admin-grid">
      <router-link to="/admin/posts" class="admin-card">
        <h2>文章管理</h2>
        <p>新建、编辑、删除、发布文章。</p>
      </router-link>

      <router-link to="/admin/categories" class="admin-card">
        <h2>分类管理</h2>
        <p>新增和维护文章分类。</p>
      </router-link>

      <router-link to="/admin/tags" class="admin-card">
        <h2>标签管理</h2>
        <p>新增和维护文章标签。</p>
      </router-link>

      <router-link to="/admin/comments" class="admin-card">
        <h2>评论审核</h2>
        <p>审核前台评论，控制是否显示。</p>
      </router-link>
    </div>
  </section>
</template>
