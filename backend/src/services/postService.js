const pool = require("../config/db");

async function listPublishedPosts({ keyword = "", tag = "", category = "" }) {
  const params = [];
  const where = ["p.status = 'published'"];

  if (keyword) {
    where.push("(p.title LIKE ? OR p.summary LIKE ?)");
    params.push(`%${keyword}%`, `%${keyword}%`);
  }

  if (category) {
    where.push("c.slug = ?");
    params.push(category);
  }

  if (tag) {
    where.push("t.slug = ?");
    params.push(tag);
  }

  const sql = `
    SELECT
      p.id,
      p.title,
      p.slug,
      p.summary,
      p.cover_image,
      p.created_at,
      p.updated_at,
      c.name AS category_name,
      c.slug AS category_slug
    FROM posts p
    LEFT JOIN categories c ON c.id = p.category_id
    LEFT JOIN post_tags pt ON pt.post_id = p.id
    LEFT JOIN tags t ON t.id = pt.tag_id
    WHERE ${where.join(" AND ")}
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `;

  const [rows] = await pool.query(sql, params);
  return rows;
}

async function getPostBySlug(slug) {
  const [posts] = await pool.query(
    `
      SELECT
        p.id,
        p.title,
        p.slug,
        p.summary,
        p.content,
        p.cover_image,
        p.created_at,
        p.updated_at,
        c.name AS category_name,
        c.slug AS category_slug
      FROM posts p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.slug = ? AND p.status = 'published'
      LIMIT 1
    `,
    [slug]
  );

  const post = posts[0];
  if (!post) {
    return null;
  }

  const [tags] = await pool.query(
    `
      SELECT t.name, t.slug
      FROM tags t
      INNER JOIN post_tags pt ON pt.tag_id = t.id
      WHERE pt.post_id = ?
      ORDER BY t.name ASC
    `,
    [post.id]
  );

  return { ...post, tags };
}

async function getPublishedPostComments(postId) {
  const [rows] = await pool.query(
    `
      SELECT id, author_name, content, created_at
      FROM comments
      WHERE post_id = ? AND status = 'approved'
      ORDER BY created_at DESC
    `,
    [postId]
  );
  return rows;
}

async function listCategories() {
  const [rows] = await pool.query(
    `
      SELECT c.id, c.name, c.slug, COUNT(p.id) AS post_count
      FROM categories c
      LEFT JOIN posts p ON p.category_id = c.id AND p.status = 'published'
      GROUP BY c.id
      ORDER BY c.name ASC
    `
  );
  return rows;
}

async function listTags() {
  const [rows] = await pool.query(
    `
      SELECT t.id, t.name, t.slug, COUNT(pt.post_id) AS post_count
      FROM tags t
      LEFT JOIN post_tags pt ON pt.tag_id = t.id
      LEFT JOIN posts p ON p.id = pt.post_id AND p.status = 'published'
      GROUP BY t.id
      ORDER BY t.name ASC
    `
  );
  return rows;
}

module.exports = {
  listPublishedPosts,
  getPostBySlug,
  getPublishedPostComments,
  listCategories,
  listTags
};
