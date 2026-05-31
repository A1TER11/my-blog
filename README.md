# my-blog

这是一个个人博客项目。

## 实现的功能：
- 前台：首页、文章详情、分类页、评论
- 后台：登录、文章管理、分类管理、标签管理、评论审核
- 编辑器：Markdown 双栏预览
- 后端：Node.js + Express + MySQL

## 启动方式
1. 执行 `db/schema.sql`
2. 复制 `backend/.env.example` 为 `backend/.env`
3. 复制 `frontend/.env.example` 为 `frontend/.env`
4. 安装依赖：
   - `cd backend && npm install`
   - `cd frontend && npm install`
5. 启动后端：`cd backend && npm run dev`
6. 启动前端：`cd frontend && npm run dev`
7. 详细联调步骤见 [INSTALL.md](D:\my-blog\INSTALL.md)

## 后台登录
- 默认账号：`admin`
- 默认密码：`123456`
- 第一次登录会自动创建账号

## 页面入口
- 前台首页：`/`
- 后台登录：`/admin/login`
- 文章管理：`/admin/posts`
- 分类管理：`/admin/categories`
- 标签管理：`/admin/tags`
- 评论审核：`/admin/comments`

## 下一步
- 优化 Markdown 编辑体验
- 增加文章封面上传
- 增加评论防刷
