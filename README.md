# 黄泽的个人博客

基于 [Astrofy](https://github.com/manuelernestog/astrofy)（Astro + Tailwind + DaisyUI）初始化的个人站点。

## 本地开发

```bash
cd /Users/tom/Documents/huangze-blog
npm install
npm run dev
```

浏览器打开终端提示的地址（一般是 `http://localhost:4321`）。

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地预览 |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 预览构建结果 |

## 写文章

在 `src/content/blog/` 新建 Markdown，frontmatter 示例：

```md
---
title: "标题"
description: "摘要"
pubDate: "Jul 15 2026"
heroImage: "/post_img.webp"
badge: "可选标签"
tags: ["生信", "RNA-seq"]
---

正文……
```

## 主要配置

- 站点标题/描述：`src/config.ts`
- 域名（部署后修改）：`astro.config.mjs` 里的 `site`
- 首页：`src/pages/index.astro`
- 简历：`src/pages/cv.astro`
- 项目：`src/pages/projects.astro`
- 侧栏菜单：`src/components/SideBarMenu.astro`
- 头像：替换 `public/profile.webp`

## 部署（Vercel + 自定义域名）

域名：**tomdevid736.de5.net**（DNSHE）  
托管：**Vercel**

详见 **[DEPLOY.md](./DEPLOY.md)**。

简要步骤：

1. 推到 GitHub → Vercel Import 该仓库  
2. Build：`npm run build`，Output：`dist`  
3. Vercel → Domains 添加 `tomdevid736.de5.net`  
4. DNSHE 按 Vercel 提示加 A / CNAME  

## 待你补充

- [ ] 自己的 GitHub 用户名（侧栏链接）
- [ ] 头像 `public/profile.webp`
- [ ] 是否公开邮箱（当前为简历中的邮箱）
- [x] 自定义域名：`tomdevid736.de5.net` → Vercel
