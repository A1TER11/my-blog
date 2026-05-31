import axios from "axios";
import { getToken } from "./stores/auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  timeout: 10000
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function fetchPosts(params = {}) {
  const { data } = await api.get("/posts", { params });
  return data;
}

export async function fetchPostDetail(slug) {
  const { data } = await api.get(`/posts/${slug}`);
  return data;
}

export async function fetchPostComments(slug) {
  const { data } = await api.get(`/posts/${slug}/comments`);
  return data;
}

export async function createPostComment(slug, payload) {
  const { data } = await api.post(`/posts/${slug}/comments`, payload);
  return data;
}

export async function fetchCategories() {
  const { data } = await api.get("/categories");
  return data;
}

export async function fetchTags() {
  const { data } = await api.get("/tags");
  return data;
}

export async function fetchAdminCategoryOptions() {
  const { data } = await api.get("/admin/categories");
  return data;
}

export async function fetchAdminTagOptions() {
  const { data } = await api.get("/admin/tags");
  return data;
}

export async function adminLogin(payload) {
  const { data } = await api.post("/admin/login", payload);
  return data;
}

export async function fetchAdminPosts() {
  const { data } = await api.get("/admin/posts");
  return data;
}

export async function fetchAdminPostById(id) {
  const { data } = await api.get(`/admin/posts/${id}`);
  return data;
}

export async function createAdminPost(payload) {
  const { data } = await api.post("/admin/posts", payload);
  return data;
}

export async function updateAdminPost(id, payload) {
  const { data } = await api.put(`/admin/posts/${id}`, payload);
  return data;
}

export async function deleteAdminPost(id) {
  const { data } = await api.delete(`/admin/posts/${id}`);
  return data;
}

export async function fetchAdminCategories() {
  const { data } = await api.get("/admin/categories");
  return data;
}

export async function createAdminCategory(payload) {
  const { data } = await api.post("/admin/categories", payload);
  return data;
}

export async function updateAdminCategory(id, payload) {
  const { data } = await api.put(`/admin/categories/${id}`, payload);
  return data;
}

export async function deleteAdminCategory(id) {
  const { data } = await api.delete(`/admin/categories/${id}`);
  return data;
}

export async function fetchAdminTags() {
  const { data } = await api.get("/admin/tags");
  return data;
}

export async function createAdminTag(payload) {
  const { data } = await api.post("/admin/tags", payload);
  return data;
}

export async function updateAdminTag(id, payload) {
  const { data } = await api.put(`/admin/tags/${id}`, payload);
  return data;
}

export async function deleteAdminTag(id) {
  const { data } = await api.delete(`/admin/tags/${id}`);
  return data;
}

export async function fetchAdminComments() {
  const { data } = await api.get("/admin/comments");
  return data;
}

export async function updateAdminCommentStatus(id, status) {
  const { data } = await api.put(`/admin/comments/${id}/status`, { status });
  return data;
}

export async function uploadAdminImage(image) {
  const { data } = await api.post("/admin/uploads", { image });
  return data;
}
