import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./pages/HomePage.vue";
import PostPage from "./pages/PostPage.vue";
import CategoryPage from "./pages/CategoryPage.vue";
import AdminLoginPage from "./pages/AdminLoginPage.vue";
import AdminDashboardPage from "./pages/AdminDashboardPage.vue";
import AdminPostsPage from "./pages/AdminPostsPage.vue";
import AdminEditorPage from "./pages/AdminEditorPage.vue";
import AdminCategoriesPage from "./pages/AdminCategoriesPage.vue";
import AdminTagsPage from "./pages/AdminTagsPage.vue";
import AdminCommentsPage from "./pages/AdminCommentsPage.vue";
import { isLoggedIn } from "./stores/auth";

const routes = [
  { path: "/", name: "home", component: HomePage },
  { path: "/post/:slug", name: "post", component: PostPage },
  { path: "/category/:slug", name: "category", component: CategoryPage },
  { path: "/admin/login", name: "admin-login", component: AdminLoginPage },
  { path: "/admin", name: "admin-home", component: AdminDashboardPage, meta: { requiresAuth: true } },
  { path: "/admin/posts", name: "admin-posts", component: AdminPostsPage, meta: { requiresAuth: true } },
  { path: "/admin/editor/:id?", name: "admin-editor", component: AdminEditorPage, meta: { requiresAuth: true } },
  { path: "/admin/categories", name: "admin-categories", component: AdminCategoriesPage, meta: { requiresAuth: true } },
  { path: "/admin/tags", name: "admin-tags", component: AdminTagsPage, meta: { requiresAuth: true } },
  { path: "/admin/comments", name: "admin-comments", component: AdminCommentsPage, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  if (!to.meta.requiresAuth) {
    return true;
  }

  if (isLoggedIn()) {
    return true;
  }

  return { name: "admin-login", query: { redirect: to.fullPath } };
});

export default router;
