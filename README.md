# 爱思助手落地页 · i4Tools Landing Page

一个为 **爱思助手（i4Tools）** 制作的中文落地页 / 下载导航站点，具备完整的 Google SEO 与 AI 搜索（GEO）优化，零构建、纯静态，可直接部署到 **GitHub Pages**。

- 🎨 UI 风格对齐官网：官方 Logo + 品牌渐变（`#A048ED → #007AFF`）
- 📦 官网核心特性：验机 / 刷机 / 数据管理 / 备份 / 铃声 / 应用下载 / 固件
- 🧭 下载导航：Windows（64/32 位）、Mac（Apple/Intel 芯片）、iOS 移动端，链接指向官方 i4.cn
- 🔍 完整 SEO：`<title>`/description/canonical/hreflang、Open Graph + Twitter Card、Schema.org JSON-LD 实体图谱（Organization / WebSite / SoftwareApplication / FAQPage / BreadcrumbList）
- 🤖 GEO 友好：`llms.txt` + `robots.txt` 放行 GPTBot / PerplexityBot / ClaudeBot 等
- 🗺️ `sitemap.xml`（精确 lastmod）、`site.webmanifest`、自定义 `404.html`

## 目录结构

```
├── index.html            # 落地页主体（含全部 SEO head 与 JSON-LD）
├── 404.html              # 自定义 404
├── robots.txt            # 含 AI 抓取器白名单
├── sitemap.xml           # 精确 lastmod
├── llms.txt              # AI 搜索引导（GEO）
├── site.webmanifest      # PWA 清单
├── .nojekyll             # 让 GitHub Pages 不走 Jekyll
├── assets/
│   ├── css/style.css
│   ├── js/main.js        # 移动端菜单等轻量增强
│   └── img/              # 官方 Logo、平台图标、插画、二维码、OG 图
├── scripts/
│   ├── generate-og.mjs   # 生成 1200×630 OG 分享图
│   └── set-url.mjs       # 一键替换站点 URL
└── .github/workflows/deploy.yml   # GitHub Pages 自动部署
```

## 一、设置你的站点 URL（重要）

所有 canonical / og:url / sitemap / JSON-LD 中的地址目前是占位符
`https://your-username.github.io/i4tools`。**部署前请改成你的真实地址**（不要带结尾斜杠）：

```bash
# GitHub 项目页：https://<用户名>.github.io/<仓库名>
node scripts/set-url.mjs https://myname.github.io/i4tools

# 或自定义域名：
node scripts/set-url.mjs https://aisizhushou.com
```

> 若使用自定义域名，请再新建一个 `CNAME` 文件，内容为你的域名（如 `aisizhushou.com`）。

## 二、部署到 GitHub Pages

### 方式 A：GitHub Actions（推荐，已内置）

1. 新建仓库（例如仓库名 `i4tools`），把本目录全部内容推送上去：
   ```bash
   git init
   git add -A
   git commit -m "init 爱思助手 landing"
   git branch -M main
   git remote add origin https://github.com/<用户名>/i4tools.git
   git push -u origin main
   ```
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 推送后 `.github/workflows/deploy.yml` 会自动构建并发布，几分钟后即可访问
   `https://<用户名>.github.io/i4tools/`。

### 方式 B：从分支直接发布（更简单，无需 Actions）

1. 推送代码后，**Settings → Pages → Source** 选择 **Deploy from a branch**。
2. Branch 选 `main`，目录选 `/ (root)`，保存。
3. 因为已包含 `.nojekyll`，静态资源会被正确发布。

> ⚠️ 若仓库名不是 `i4tools`，记得用 `set-url.mjs` 改成对应仓库名的地址；base 路径不同会影响 canonical 正确性。

## 三、自定义与维护

- **改版本号 / 下载链接**：编辑 `index.html` 中 `#download` 区块与 JSON-LD 的 `softwareVersion`、`dateModified`，同步更新 `sitemap.xml` 的 `<lastmod>`。
- **重新生成 OG 图**：`npm install` 后运行 `npm run og`（脚本会自动寻找系统中文字体）。
- **资源来源**：`assets/img/` 中的 Logo、平台图标、插画、二维码取自爱思助手官方站点 `i4.cn`，用于介绍与下载导航展示。

## 免责声明

本项目为爱思助手（i4Tools）的**下载导航与功能介绍**页面，**非官方网站**。“爱思助手”“i4Tools” 名称与商标归 **深圳市为爱普信息技术有限公司** 及其权利人所有。所有下载链接均指向官方（i4.cn）发布的安装包。如涉侵权请联系删除。
