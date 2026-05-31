# 安装与联调指南（my-blog）
## 1. 环境要求
- Node.js：建议 `18+`
- npm：建议 `9+`
- MySQL：建议 `5.7`

## 2. 数据库初始化
1. 打开 MySQL 客户端（命令行或图形工具都行）
2. 执行脚本：`D:\my-blog\db\schema.sql`
3. 脚本会自动：
- 创建库：`my_blog`
- 创建表：`users/categories/tags/posts/post_tags/comments`
- 插入示例分类、标签和首篇文章

## 3. 配置后端
1. 复制文件：
- 从 `D:\my-blog\backend\.env.example`
- 到 `D:\my-blog\backend\.env`

2. 根据你的 MySQL 修改 `.env`：

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=my_blog
JWT_SECRET=换成你自己的随机字符串
```

## 4. 配置前端
1. 复制文件：
- 从 `D:\my-blog\frontend\.env.example`
- 到 `D:\my-blog\frontend\.env`

2. 保持默认即可：

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 5. 安装依赖
开两个终端分别执行：

终端 A（后端）：
```powershell
cd D:\my-blog\backend
npm install
```

终端 B（前端）：
```powershell
cd D:\my-blog\frontend
npm install
```

## 6. 启动项目
终端 A（后端）：
```powershell
cd D:\my-blog\backend
npm run dev
```
成功标志：看到 `my-blog backend running at http://localhost:3000`

终端 B（前端）：
```powershell
cd D:\my-blog\frontend
npm run dev
```
成功标志：看到本地地址（通常是 `http://localhost:5173`）

## 7. 联调验证清单
按顺序验证：

1. 前台首页
- 打开 `http://localhost:5173/`
- 能看到文章列表

2. 文章详情
- 点进任意文章
- 能看到 Markdown 渲染后的正文和评论区

3. 提交评论
- 在文章页提交一条评论
- 页面提示“评论已提交，审核后显示”

4. 后台登录
- 打开 `http://localhost:5173/admin/login`
- 账号：`admin`
- 密码：`123456`
- 第一次登录会自动创建账号

5. 后台文章
- 打开 `/admin/posts`
- 新建文章并发布
- 编辑文章时可选分类、勾选标签

6. 分类与标签
- `/admin/categories` 新增分类
- `/admin/tags` 新增标签
- 回到文章编辑页可看到新的分类和标签选项

7. 评论审核
- `/admin/comments` 把评论改为 `approved`
- 回前台文章页，评论应可见

## 8. 常见问题排查

### 问题 1：后端启动报数据库连接失败
检查：
- `.env` 里的 `DB_HOST/DB_PORT/DB_USER/DB_PASSWORD`
- MySQL 服务是否启动
- `DB_NAME=my_blog` 是否存在（重新执行 `schema.sql`）

### 问题 2：前端请求 404 或跨域
检查：
- 后端是否在 `3000` 端口运行
- 前端 `.env` 的 `VITE_API_BASE_URL` 是否是 `http://localhost:3000/api`

### 问题 3：登录失败
检查：
- 用户名密码是否是 `admin / 123456`
- 若你之前改过用户数据，可在 MySQL 里清空 `users` 表后重新登录自动创建

### 问题 4：评论提交了但看不到
这是正常的，默认是待审核（`pending`）。
去后台 `/admin/comments` 审核为 `approved` 才会显示。




