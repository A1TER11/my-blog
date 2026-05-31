# -*- coding: utf-8 -*-
import asyncio
import base64
from pathlib import Path
from playwright.async_api import async_playwright

doc = Path.home() / "Desktop" / "\u6587\u6863"
img = doc / "hjl.jpg"
out_pdf = doc / "\u7b80\u53862_\u6b63\u5f0f\u7248.pdf"
out_html = doc / "\u7b80\u53862_\u6b63\u5f0f\u7248.html"
preview = Path.home() / "AppData" / "Local" / "Temp" / "resume2_formal_preview.png"

img_data = "data:image/jpeg;base64," + base64.b64encode(img.read_bytes()).decode("ascii")

html = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>何佳林 - Java后端开发工程师简历</title>
<style>
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
body {{
  background: #eef2f5;
  color: #172033;
  font-family: "Microsoft YaHei", "Noto Sans CJK SC", "Segoe UI", sans-serif;
  line-height: 1.5;
  padding: 24px 0;
}}
.resume {{
  width: 850px;
  margin: 0 auto;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(15, 23, 42, .10);
}}
.header {{
  background: linear-gradient(135deg, #172235 0%, #243955 100%);
  color: #fff;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 104px;
  gap: 32px;
  align-items: center;
  padding: 30px 38px 28px;
}}
.name {{ font-size: 42px; font-weight: 800; letter-spacing: 2px; line-height: 1; margin-bottom: 12px; }}
.target {{ color: #d9e7f7; font-size: 16px; margin-bottom: 16px; }}
.target span {{ color: rgba(255,255,255,.55); padding: 0 10px; }}
.contact {{ display: grid; grid-template-columns: repeat(2, minmax(190px, auto)); gap: 8px 24px; font-size: 13px; color: #eef6ff; }}
.contact b {{ display: inline-block; min-width: 44px; color: #8ed8ff; font-size: 11px; letter-spacing: .5px; text-transform: uppercase; }}
.photo {{ width: 96px; height: 124px; border-radius: 9px; overflow: hidden; background: #fff; border: 3px solid rgba(255,255,255,.9); box-shadow: 0 12px 26px rgba(0,0,0,.24); }}
.photo img {{ width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }}
.content {{ padding: 24px 38px 28px; }}
.section {{ margin-bottom: 20px; }}
.section-title {{ display: inline-block; font-size: 20px; font-weight: 800; color: #0f172a; line-height: 1.2; border-bottom: 3px solid #2563eb; padding-bottom: 4px; margin-bottom: 12px; }}
.skills {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px 34px; }}
.skill h3 {{ font-size: 14px; color: #0f172a; margin-bottom: 4px; }}
.skill p {{ font-size: 13px; color: #334155; }}
.project {{ margin-bottom: 18px; }}
.project-head {{ display: flex; justify-content: space-between; gap: 16px; align-items: baseline; margin-bottom: 7px; }}
.project-name {{ font-size: 17px; font-weight: 800; color: #0f172a; }}
.role {{ color: #1d4ed8; background: #dbeafe; border-radius: 999px; padding: 3px 10px; font-size: 12px; white-space: nowrap; }}
.stack {{ display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 9px; }}
.stack span {{ background: #f1f5f9; border: 1px solid #dbe3ec; border-radius: 999px; padding: 3px 9px; font-size: 11px; font-weight: 650; color: #1f2a3d; }}
ul {{ list-style: none; }}
.desc li {{ display: grid; grid-template-columns: 74px 1fr; gap: 8px; margin-bottom: 6px; font-size: 13px; color: #1f2937; }}
.desc b {{ color: #0f172a; }}
.awards {{ display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px 14px; }}
.award {{ background: #f8fafc; border-left: 4px solid #2563eb; border-radius: 7px; padding: 8px 12px; font-size: 13px; }}
.award strong {{ color: #0f172a; }}
.summary {{ background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 9px; padding: 12px 14px; }}
.summary li {{ font-size: 13px; margin-bottom: 7px; color: #1f2937; }}
.summary li:last-child {{ margin-bottom: 0; }}
.footer {{ border-top: 1px solid #e2e8f0; text-align: right; color: #64748b; font-size: 12px; padding-top: 10px; }}
@media print {{
  @page {{ size: A4; margin: 8mm; }}
  body {{ background: #fff; padding: 0; }}
  .resume {{ width: 100%; box-shadow: none; border-radius: 0; }}
  .header {{ padding: 22px 30px 20px; grid-template-columns: minmax(0, 1fr) 92px; gap: 24px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
  .name {{ font-size: 36px; margin-bottom: 9px; }}
  .target {{ font-size: 14px; margin-bottom: 12px; }}
  .contact {{ font-size: 12px; gap: 6px 20px; }}
  .photo {{ width: 86px; height: 112px; }}
  .content {{ padding: 20px 30px 22px; }}
  .section {{ margin-bottom: 15px; }}
  .section-title {{ font-size: 17px; margin-bottom: 9px; }}
  .project {{ margin-bottom: 13px; break-inside: auto; page-break-inside: auto; }}
  .desc li {{ font-size: 12px; margin-bottom: 4px; grid-template-columns: 66px 1fr; }}
  .skill p, .skill h3, .award, .summary li {{ font-size: 12px; }}
  .stack {{ gap: 4px; margin-bottom: 7px; }}
  .stack span {{ font-size: 10px; padding: 2px 7px; }}
}}
</style>
</head>
<body>
<div class="resume">
  <header class="header">
    <div>
      <div class="name">何佳林</div>
      <div class="target">Java后端开发工程师 <span>|</span> 2026届本科 · 湛江科技学院</div>
      <div class="contact">
        <div><b>Tel</b>13823662996</div>
        <div><b>Email</b>1604815977@qq.com</div>
        <div><b>Born</b>2004.04</div>
        <div><b>City</b>期望城市：深圳</div>
      </div>
    </div>
    <div class="photo"><img src="{img_data}" alt="何佳林照片" /></div>
  </header>

  <main class="content">
    <section class="section">
      <h2 class="section-title">专业技能</h2>
      <div class="skills">
        <div class="skill"><h3>后端开发</h3><p>Java 17、Spring Boot 3、Spring Security、JWT、RESTful API 设计</p></div>
        <div class="skill"><h3>数据与缓存</h3><p>MySQL 5.7 / 8.0、Redis 缓存设计、基础 SQL 优化</p></div>
        <div class="skill"><h3>持久层与文件服务</h3><p>MyBatis-Plus、MinIO 对象存储、文件上传与访问控制</p></div>
        <div class="skill"><h3>前端与工程工具</h3><p>Vue 3、Vite、TypeScript、Element Plus、Pinia、Git、Maven、Linux 基础</p></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">项目经验</h2>
      <article class="project">
        <div class="project-head"><div class="project-name">音乐网站 · 全栈音乐平台</div><div class="role">独立全栈开发</div></div>
        <div class="stack"><span>Spring Boot 3</span><span>Java 17</span><span>MyBatis-Plus</span><span>Redis</span><span>MinIO</span><span>JWT</span><span>Vue 3</span><span>TypeScript</span><span>Element Plus</span></div>
        <ul class="desc">
          <li><b>项目概述</b><span>面向在线音乐播放和内容管理场景，独立完成前后端开发，覆盖用户登录、歌曲管理、歌单管理、评论互动和文件上传等核心模块。</span></li>
          <li><b>后端实现</b><span>基于 Spring Boot 3 + MyBatis-Plus 构建接口服务，使用 JWT 实现登录认证与接口鉴权，按业务模块拆分 Controller、Service 和 Mapper。</span></li>
          <li><b>性能优化</b><span>引入 Redis 缓存热门歌曲、歌单等高频访问数据，减少重复数据库查询，提升列表页和详情页访问响应速度。</span></li>
          <li><b>文件服务</b><span>使用 MinIO 搭建对象存储，支持音乐文件和用户头像上传、访问与播放，为后续扩展 CDN 或云存储预留接口边界。</span></li>
          <li><b>AI 功能</b><span>接入智能体 API，通过 Prompt 约束助手角色，实现平台使用引导、音乐问答和基于用户偏好的歌曲推荐能力。</span></li>
        </ul>
      </article>

      <article class="project">
        <div class="project-head"><div class="project-name">个人博客系统</div><div class="role">独立全栈开发</div></div>
        <div class="stack"><span>Node.js</span><span>Express</span><span>MySQL 5.7</span><span>JWT</span><span>Vue 3</span><span>Vite</span><span>TypeScript</span><span>Markdown</span></div>
        <ul class="desc">
          <li><b>项目概述</b><span>围绕个人内容发布和后台管理需求，完成文章、分类、标签、评论和登录权限等基础能力建设。</span></li>
          <li><b>接口设计</b><span>使用 Node.js + Express 构建 RESTful API，按文章、分类、标签、评论等模块组织路由和业务逻辑，便于后续扩展维护。</span></li>
          <li><b>数据建模</b><span>基于 MySQL 设计用户、文章、分类、标签、评论等数据表，结合 JWT 和中间件完成登录态管理与权限拦截。</span></li>
          <li><b>前端体验</b><span>使用 Vue 3 + TypeScript 实现文章列表、详情、后台编辑等页面，集成 Markdown 编辑和实时预览能力，提升内容编辑效率。</span></li>
          <li><b>工程实践</b><span>独立完成本地开发环境搭建、前后端联调和基础部署流程，具备从需求拆解到功能落地的完整项目实践经验。</span></li>
        </ul>
      </article>
    </section>

    <section class="section">
      <h2 class="section-title">荣誉奖项</h2>
      <div class="awards">
        <div class="award"><strong>国家级二等奖</strong><br>第27届中国机器人及人工智能大赛全国总决赛</div>
        <div class="award"><strong>国家级三等奖</strong><br>第七届全球校园人工智能算法精英大赛全国总决赛</div>
        <div class="award"><strong>省级三等奖</strong><br>第26届中国机器人及人工智能大赛省级赛</div>
        <div class="award"><strong>优秀奖</strong><br>2025中国大学生机械工程创新创业大赛</div>
        <div class="award"><strong>省级优秀奖</strong><br>2025一带一路暨金砖国家技能发展与技术创新大赛</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">个人优势</h2>
      <ul class="summary">
        <li><b>全栈项目经验：</b>具备 Java 后端和 Vue 前端协作开发能力，能独立完成从接口设计、数据表设计到页面联调的完整流程。</li>
        <li><b>学习和落地能力：</b>主动学习 Spring Boot 3、Java 17、Redis、MinIO、AI 智能体等技术，并能结合项目场景完成实践。</li>
        <li><b>问题解决意识：</b>多次参与机器人和人工智能相关竞赛，具备较好的逻辑分析能力、工程实现能力和持续优化意识。</li>
      </ul>
    </section>

    <div class="footer">2026.05</div>
  </main>
</div>
</body>
</html>'''

out_html.write_text(html, encoding="utf-8")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1240, "height": 1754}, device_scale_factor=1)
        await page.goto(out_html.resolve().as_uri(), wait_until="networkidle")
        await page.screenshot(path=str(preview), full_page=True)
        await page.pdf(path=str(out_pdf), format="A4", print_background=True, margin={"top":"8mm","right":"8mm","bottom":"8mm","left":"8mm"})
        await browser.close()

asyncio.run(main())
print(out_pdf)
print(preview)
