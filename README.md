# 林深笔记本 · LINSHEN'S LOG (GitHub Pages 个人博客)

纯原生 HTML + CSS + JS 编写的极简纸墨风个人博客（支持亮/暗双主题、全文检索、标签筛选、文章目录 TOC、阅读进度条与时间线归档）。

## 部署到 GitHub Pages
1. 在 GitHub 新建公开仓库（如 `my-blog` 或 `<username>.github.io`）。
2. 上传本文件夹内全部文件（包含 `.nojekyll`）到 `main` 分支根目录。
3. 打开仓库 `Settings → Pages`，选择 `main / (root)` 保存即可上线。

## 如何新增或修改文章
只需编辑 `blog-data.js`，按数组格式添加新的文章对象即可自动更新首页、文章页与时间线归档。
