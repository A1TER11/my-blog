const pool = require("../config/db");

let schemaReady = false;

async function ensurePostSchema() {
  if (schemaReady) return;
  await pool.query(`ALTER TABLE posts MODIFY cover_image LONGTEXT NULL`);
  schemaReady = true;
}

async function findAdminByUsername(username) {
  const [rows] = await pool.query(
    `SELECT id, username, password_hash, role FROM users WHERE username = ? LIMIT 1`,
    [username]
  );
  return rows[0] || null;
}

async function createAdminIfMissing(username, passwordHash) {
  const [rows] = await pool.query(
    `SELECT id FROM users WHERE username = ? LIMIT 1`,
    [username]
  );

  if (rows.length > 0) {
    return rows[0];
  }

  const [result] = await pool.query(
    `INSERT INTO users (username, password_hash, role) VALUES (?, ?, 'admin')`,
    [username, passwordHash]
  );

  return { id: result.insertId, username };
}

async function listAdminPosts() {
  const [rows] = await pool.query(
    `
      SELECT
        p.id,
        p.title,
        p.slug,
        p.summary,
        p.status,
        p.created_at,
        p.updated_at,
        c.name AS category_name,
        c.slug AS category_slug
      FROM posts p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY p.updated_at DESC
    `
  );
  return rows;
}

async function getPostTags(postId) {
  const [rows] = await pool.query(
    `
      SELECT t.id, t.name, t.slug
      FROM tags t
      INNER JOIN post_tags pt ON pt.tag_id = t.id
      WHERE pt.post_id = ?
      ORDER BY t.name ASC
    `,
    [postId]
  );
  return rows;
}

async function syncPostTags(postId, tagIds = []) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    await connection.query(`DELETE FROM post_tags WHERE post_id = ?`, [postId]);

    const uniqueTagIds = [...new Set((tagIds || []).map((value) => Number(value)).filter(Number.isInteger))];
    for (const tagId of uniqueTagIds) {
      await connection.query(
        `INSERT INTO post_tags (post_id, tag_id) VALUES (?, ?)`,
        [postId, tagId]
      );
    }

    await connection.commit();
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function listCategoriesAdmin() {
  const [rows] = await pool.query(
    `SELECT id, name, slug, created_at FROM categories ORDER BY id DESC`
  );
  return rows;
}

async function listTagsAdmin() {
  const [rows] = await pool.query(
    `SELECT id, name, slug, created_at FROM tags ORDER BY id DESC`
  );
  return rows;
}

async function createCategory(name, slug) {
  const [result] = await pool.query(
    `INSERT INTO categories (name, slug) VALUES (?, ?)`,
    [name, slug]
  );
  return result.insertId;
}

async function updateCategory(id, name, slug) {
  await pool.query(`UPDATE categories SET name = ?, slug = ? WHERE id = ?`, [name, slug, id]);
}

async function deleteCategory(id) {
  await pool.query(`DELETE FROM categories WHERE id = ?`, [id]);
}

async function createTag(name, slug) {
  const [result] = await pool.query(`INSERT INTO tags (name, slug) VALUES (?, ?)`, [name, slug]);
  return result.insertId;
}

async function updateTag(id, name, slug) {
  await pool.query(`UPDATE tags SET name = ?, slug = ? WHERE id = ?`, [name, slug, id]);
}

async function deleteTag(id) {
  await pool.query(`DELETE FROM tags WHERE id = ?`, [id]);
}

async function listCommentsAdmin() {
  const [rows] = await pool.query(
    `
      SELECT c.id, c.post_id, c.author_name, c.author_email, c.content, c.status, c.created_at, p.title AS post_title
      FROM comments c
      LEFT JOIN posts p ON p.id = c.post_id
      ORDER BY c.created_at DESC
    `
  );
  return rows;
}

async function updateCommentStatus(id, status) {
  await pool.query(`UPDATE comments SET status = ? WHERE id = ?`, [status, id]);
}

async function getAdminPostById(id) {
  await ensurePostSchema();
  const [rows] = await pool.query(
    `
      SELECT id, user_id, category_id, title, slug, summary, content, cover_image, status
      FROM posts
      WHERE id = ?
      LIMIT 1
    `,
    [id]
  );
  const post = rows[0] || null;
  if (!post) {
    return null;
  }

  post.tags = await getPostTags(id);
  return post;
}

async function createPost(data) {
  await ensurePostSchema();
  const {
    userId = null,
    categoryId = null,
    title,
    slug,
    summary = null,
    content,
    coverImage = null,
    status = "draft",
    tagIds = []
  } = data;

  const [result] = await pool.query(
    `
      INSERT INTO posts (user_id, category_id, title, slug, summary, content, cover_image, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [userId, categoryId, title, slug, summary, content, coverImage, status]
  );

  const postId = result.insertId;
  if (tagIds && tagIds.length > 0) {
    await syncPostTags(postId, tagIds);
  }
  return postId;
}

async function updatePost(id, data) {
  await ensurePostSchema();
  const {
    categoryId = null,
    title,
    slug,
    summary = null,
    content,
    coverImage = null,
    status = "draft",
    tagIds = []
  } = data;

  await pool.query(
    `
      UPDATE posts
      SET category_id = ?, title = ?, slug = ?, summary = ?, content = ?, cover_image = ?, status = ?
      WHERE id = ?
    `,
    [categoryId, title, slug, summary, content, coverImage, status, id]
  );

  await syncPostTags(id, tagIds);
}

async function deletePost(id) {
  await pool.query(`DELETE FROM posts WHERE id = ?`, [id]);
}

module.exports = {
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
  getPostTags,
  syncPostTags,
  getAdminPostById,
  createPost,
  updatePost,
  deletePost
};
