# my-blog

`my-blog` 是一个前后端分离的个人博客项目，面向个人写作、内容管理和基础互动场景。项目以 `Vue 3 + Vite` 构建前台与后台界面，使用 `Node.js + Express` 提供 API 服务，数据存储采用 `MySQL`。

这个项目的重点不是只做“能发文章”，而是把博客常见的内容管理能力做完整，包括文章、分类、标签、评论审核、Markdown 编辑预览和封面图上传。

## 项目技术

- 前端：`Vue 3`、`Vite`、`Vue Router`、`Axios`
- 后端：`Node.js`、`Express`
- 数据库：`MySQL 5.7`
- 鉴权方案：`JWT`
- 内容编辑：`Markdown` 双栏编辑 + 实时预览
- 接口风格：`RESTful API`
- 架构方式：前后端分离

## 技术亮点

- 使用 `Vue 3 + Vite` 搭建轻量前端，开发启动快，页面响应直接。
- 使用 `Express` 组织博客 API，结构清楚，后续方便继续扩展。
- 使用 `JWT` 做后台登录鉴权，管理端接口具备基础安全控制。
- 使用 `MySQL` 建模文章、分类、标签、评论、多对多关系，数据结构完整。
- 后台支持 `Markdown` 编辑与实时预览，贴近真实博客写作流程。
- 评论采用“前台提交、后台审核、前台展示”的流程，适合个人博客场景。
- 支持文章封面图上传与展示，覆盖博客内容卡片化展示需求。

## 核心功能

### 前台

- 首页文章列表
- 分类筛选
- 文章详情页
- Markdown 正文渲染
- 评论提交与展示
- 文章封面图展示

### 后台

- 管理员登录
- 文章新建、编辑、删除、发布
- 分类管理
- 标签管理
- 评论审核
- Markdown 编辑器
- 封面图上传

## 项目结构

```text
my-blog
├─ backend/     # Node.js + Express 后端服务
├─ frontend/    # Vue 3 + Vite 前端项目
├─ db/          # 数据库初始化脚本
├─ AGENTS.md    # 项目规则说明
├─ INSTALL.md   # 安装与联调文档
├─ start.bat    # 一键启动脚本
└─ stop.bat     # 一键停止脚本
```

## 数据设计

项目当前包含这些核心数据表：

- `users`：后台管理员
- `posts`：文章
- `categories`：分类
- `tags`：标签
- `post_tags`：文章和标签的多对多关系
- `comments`：评论

这套结构适合个人博客的内容生产和管理，也方便后续继续扩展归档、站点配置、草稿箱、访问统计等能力。

## 快速启动

### 方式一：用脚本启动

在项目根目录直接运行：

```powershell
start.bat
```

停止项目：

```powershell
stop.bat
```

### 方式二：手动启动

1. 执行数据库脚本：`db/schema.sql`
2. 配置后端环境文件：`backend/.env`
3. 配置前端环境文件：`frontend/.env`
4. 安装依赖：

```powershell
cd D:\my-blog\backend
npm install

cd D:\my-blog\frontend
npm install
```

5. 启动后端：

```powershell
cd D:\my-blog\backend
npm run dev
```

6. 启动前端：

```powershell
cd D:\my-blog\frontend
npm run dev
```

详细步骤见 [INSTALL.md](D:/my-blog/INSTALL.md)。

## 默认访问地址

- 前台首页：`http://localhost:5173`
- 后端接口：`http://localhost:3000/api`
- 后台登录：`http://localhost:5173/admin/login`

## 后台默认账号

- 用户名：`admin`
- 密码：`123456`

第一次登录时，如果数据库里没有这个管理员账号，系统会自动创建。

## 适合写进简历的项目描述

本项目采用前后端分离架构，前端使用 `Vue 3 + Vite` 构建个人博客页面与后台管理界面，后端使用 `Node.js + Express` 提供 `RESTful API`，数据库使用 `MySQL` 存储文章、分类、标签、评论等核心数据。项目实现了文章发布、Markdown 编辑预览、分类标签管理、评论审核、JWT 登录鉴权、封面图上传与展示等功能。

## 后续可继续优化

- 增加文章搜索高亮和归档页
- 增加图片压缩和图片库管理
- 增加评论防刷和频率限制
- 优化后台表单校验和错误提示
- 增加部署文档与生产环境配置
