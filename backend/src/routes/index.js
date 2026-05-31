const express = require("express");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const {
  listPublishedPosts,
  getPostBySlug,
  getPublishedPostComments,
  listCategories,
  listTags
} = require("../services/postService");
const {
  findAdminByUsername,
  createAdminIfMissing,
  listAdminPosts,
  listCategoriesAdmin,
  listTagsAdmin,
  createCategory,
  updateCategory,
  deleteCategory,
  createTag,
  updateTag,
  deleteTag,
  listCommentsAdmin,
  updateCommentStatus,
  getAdminPostById,
  createPost,
  updatePost,
  deletePost
} = require("../services/adminService");
const { signAdminToken } = require("../utils/token");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadDir = path.join(__dirname, "..", "..", "public", "uploads");

function saveBase64Image(dataUrl) {
  const match = /^data:(image\/(png|jpe?g|gif|webp));base64,(.+)$/i.exec(dataUrl || "");
  if (!match) {
    return null;
  }

  fs.mkdirSync(uploadDir, { recursive: true });
  const ext = match[2].replace("jpeg", "jpg");
  const filename = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${ext}`;
  fs.writeFileSync(path.join(uploadDir, filename), Buffer.from(match[3], "base64"));
  return `/uploads/${filename}`;
}

router.get("/health", (_req, res) => {
  res.json({ ok: true, message: "my-blog backend is running" });
});

router.get("/posts", async (req, res, next) => {
  try {
    const { keyword = "", tag = "", category = "" } = req.query;
    const posts = await listPublishedPosts({ keyword, tag, category });
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

router.get("/posts/:slug", async (req, res, next) => {
  try {
    const post = await getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "文章不存在" });
    }
    res.json(post);
  } catch (err) {
    next(err);
  }
});

router.get("/posts/:slug/comments", async (req, res, next) => {
  try {
    const post = await getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "文章不存在" });
    }
    const comments = await getPublishedPostComments(post.id);
    res.json(comments);
  } catch (err) {
    next(err);
  }
});

router.post("/posts/:slug/comments", async (req, res, next) => {
  try {
    const post = await getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: "文章不存在" });
    }
    const { authorName, authorEmail = "", content } = req.body || {};
    if (!authorName || !content) {
      return res.status(400).json({ message: "昵称和评论内容不能为空" });
    }
    const pool = require("../config/db");
    await pool.query(
      `INSERT INTO comments (post_id, author_name, author_email, content, status) VALUES (?, ?, ?, ?, 'pending')`,
      [post.id, authorName, authorEmail, content]
    );
    res.status(201).json({ message: "评论已提交，审核后显示" });
  } catch (err) {
    next(err);
  }
});

router.get("/categories", async (_req, res, next) => {
  try {
    const categories = await listCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

router.get("/tags", async (_req, res, next) => {
  try {
    const tags = await listTags();
    res.json(tags);
  } catch (err) {
    next(err);
  }
});

router.post("/admin/login", async (req, res, next) => {
  try {
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ message: "请输入用户名和密码" });
    }

    const admin = await findAdminByUsername(username);
    const passwordHash = crypto.createHash("sha256").update(password).digest("hex");

    if (!admin) {
      await createAdminIfMissing(username, passwordHash);
    }

    const latestAdmin = admin || (await findAdminByUsername(username));
    if (!latestAdmin || latestAdmin.password_hash !== passwordHash) {
      return res.status(401).json({ message: "用户名或密码错误" });
    }

    const token = signAdminToken({ id: latestAdmin.id, username: latestAdmin.username, role: latestAdmin.role });
    res.json({ token, user: { id: latestAdmin.id, username: latestAdmin.username, role: latestAdmin.role } });
  } catch (err) {
    next(err);
  }
});

router.post("/admin/uploads", requireAuth, async (req, res, next) => {
  try {
    const imageUrl = saveBase64Image(req.body?.image);
    if (!imageUrl) {
      return res.status(400).json({ message: "图片格式不正确" });
    }
    res.status(201).json({ url: `${req.protocol}://${req.get("host")}${imageUrl}` });
  } catch (err) {
    next(err);
  }
});

router.get("/admin/posts", requireAuth, async (_req, res, next) => {
  try {
    const posts = await listAdminPosts();
    res.json(posts);
  } catch (err) {
    next(err);
  }
});

router.get("/admin/categories", requireAuth, async (_req, res, next) => {
  try {
    const rows = await listCategoriesAdmin();
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post("/admin/categories", requireAuth, async (req, res, next) => {
  try {
    const { name, slug } = req.body || {};
    if (!name || !slug) {
      return res.status(400).json({ message: "name 和 slug 不能为空" });
    }
    const id = await createCategory(name, slug);
    res.status(201).json({ id, message: "分类已创建" });
  } catch (err) {
    next(err);
  }
});

router.put("/admin/categories/:id", requireAuth, async (req, res, next) => {
  try {
    const { name, slug } = req.body || {};
    if (!name || !slug) {
      return res.status(400).json({ message: "name 和 slug 不能为空" });
    }
    await updateCategory(req.params.id, name, slug);
    res.json({ message: "分类已更新" });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/categories/:id", requireAuth, async (req, res, next) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ message: "分类已删除" });
  } catch (err) {
    next(err);
  }
});

router.get("/admin/tags", requireAuth, async (_req, res, next) => {
  try {
    const rows = await listTagsAdmin();
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.post("/admin/tags", requireAuth, async (req, res, next) => {
  try {
    const { name, slug } = req.body || {};
    if (!name || !slug) {
      return res.status(400).json({ message: "name 和 slug 不能为空" });
    }
    const id = await createTag(name, slug);
    res.status(201).json({ id, message: "标签已创建" });
  } catch (err) {
    next(err);
  }
});

router.put("/admin/tags/:id", requireAuth, async (req, res, next) => {
  try {
    const { name, slug } = req.body || {};
    if (!name || !slug) {
      return res.status(400).json({ message: "name 和 slug 不能为空" });
    }
    await updateTag(req.params.id, name, slug);
    res.json({ message: "标签已更新" });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/tags/:id", requireAuth, async (req, res, next) => {
  try {
    await deleteTag(req.params.id);
    res.json({ message: "标签已删除" });
  } catch (err) {
    next(err);
  }
});

router.get("/admin/comments", requireAuth, async (_req, res, next) => {
  try {
    const rows = await listCommentsAdmin();
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.put("/admin/comments/:id/status", requireAuth, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "status 非法" });
    }
    await updateCommentStatus(req.params.id, status);
    res.json({ message: "评论状态已更新" });
  } catch (err) {
    next(err);
  }
});

router.get("/admin/posts/:id", requireAuth, async (req, res, next) => {
  try {
    const post = await getAdminPostById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "文章不存在" });
    }
    res.json(post);
  } catch (err) {
    next(err);
  }
});

router.post("/admin/posts", requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.slug || !body.content) {
      return res.status(400).json({ message: "标题、slug、内容不能为空" });
    }

    const id = await createPost({
      userId: req.user.id,
      categoryId: body.categoryId || null,
      title: body.title,
      slug: body.slug,
      summary: body.summary || null,
      content: body.content,
      coverImage: body.coverImage || null,
      status: body.status || "draft",
      tagIds: Array.isArray(body.tagIds) ? body.tagIds : []
    });

    res.status(201).json({ id, message: "文章已创建" });
  } catch (err) {
    next(err);
  }
});

router.put("/admin/posts/:id", requireAuth, async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.slug || !body.content) {
      return res.status(400).json({ message: "标题、slug、内容不能为空" });
    }

    await updatePost(req.params.id, {
      categoryId: body.categoryId || null,
      title: body.title,
      slug: body.slug,
      summary: body.summary || null,
      content: body.content,
      coverImage: body.coverImage || null,
      status: body.status || "draft",
      tagIds: Array.isArray(body.tagIds) ? body.tagIds : []
    });

    res.json({ message: "文章已更新" });
  } catch (err) {
    next(err);
  }
});

router.delete("/admin/posts/:id", requireAuth, async (req, res, next) => {
  try {
    await deletePost(req.params.id);
    res.json({ message: "文章已删除" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
