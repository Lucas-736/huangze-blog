# 部署到 Vercel + 绑定 tomdevid736.de5.net

## 一、推代码到 GitHub（推荐）

```bash
cd /Users/tom/Documents/huangze-blog
git add .
git commit -m "Initial Astrofy blog for tomdevid736.de5.net"
# 在 GitHub 新建空仓库后：
git remote add origin https://github.com/你的用户名/huangze-blog.git
git branch -M main
git push -u origin main
```

## 二、Vercel 导入项目

1. 打开 https://vercel.com 登录（可用 GitHub 账号）
2. **Add New… → Project** → 选中 `huangze-blog` 仓库
3. Framework 应自动识别为 **Astro**
4. Build Command：`npm run build`
5. Output Directory：`dist`
6. 点 **Deploy**

部署成功后会得到类似：

`https://huangze-blog-xxxx.vercel.app`

先确认这个临时域名能打开站点。

## 三、在 Vercel 添加自定义域名

1. 项目 → **Settings** → **Domains**
2. 添加：`tomdevid736.de5.net`
3. （可选）再添加：`www.tomdevid736.de5.net`
4. 页面会提示需要添加的 DNS 记录，**以页面显示为准**

常见提示：

| 类型 | 名称 | 值 |
|------|------|-----|
| **A** | `@` 或留空 | `76.76.21.21` |
| **CNAME** | `www` | `cname.vercel-dns.com` |

有的项目只要求根域名一条 **CNAME** 到 `xxxx.vercel-dns.com`（看 Vercel 当时给的目标）。

## 四、在 DNSHE 填写解析

1. 打开 DNSHE → **域名管理** → `tomdevid736.de5.net` → **管理域名**
2. 进入 DNS / 解析记录
3. 按 Vercel Domains 页的说明添加记录
4. 保存后等待生效（通常几分钟，最长 24–48 小时）

### 示例（若 Vercel 要求 A + CNAME）

```
类型: A
主机: @（或空）
值: 76.76.21.21

类型: CNAME
主机: www
值: cname.vercel-dns.com
```

**不要**同时保留指向别处的旧 A/CNAME，以免冲突。

## 五、验证

1. Vercel Domains 里域名旁变为 **Valid** / 已签发证书
2. 浏览器访问：https://tomdevid736.de5.net
3. 强制 HTTPS 一般由 Vercel 自动处理

## 六、本仓库已写好的配置

| 文件 | 内容 |
|------|------|
| `astro.config.mjs` | `site: 'https://tomdevid736.de5.net'` |
| `public/robots.txt` | Sitemap 指向该域名 |
| `vercel.json` | build → `dist`，framework Astro |

## 故障排查

| 现象 | 处理 |
|------|------|
| DNS 一直 Pending | 检查 DNSHE 记录是否与 Vercel 一致；删掉冲突记录 |
| 证书失败 | 等 DNS 完全生效后再点 Refresh；根域名优先用 Vercel 推荐的 A 记录 |
| 打开 404 | 确认 Output 是 `dist`，且 Build 成功 |
| 样式丢失 | 用相对路径资源；重新 Deploy |
