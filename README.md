# Jinhao Notes blog（GitHub Pages）

Jekyll 静态 blog，GitHub Pages 原生支持，无需服务器和域名。

## 上线步骤

1. 在 GitHub 新建公开仓库，仓库名必须是 `<你的GitHub用户名>.github.io`。
2. 把本目录所有文件推到仓库 `main` 分支根目录。
3. 仓库 Settings → Pages → Build and deployment 选 Deploy from a branch，分支 `main` / `(root)`。
4. 等几分钟，访问 `https://<你的GitHub用户名>.github.io/`。

## 写新文章

在 `_posts/` 新建 `YYYY-MM-DD-英文标题.md`，文件头：

```yaml
---
layout: post
title: 文章标题
description: 一句话摘要
tags: [标签]
---
```

正文用 Markdown。推送到 main 后 GitHub Pages 自动重新发布。
