---
layout: default
title: 首页
---

# Jinhao Notes

记录我关注的 AI 模型、coding agent 和工具。写下来，免得下次又要重新查。

<ul class="post-list">
{% for post in site.posts %}
  <li><time>{{ post.date | date: "%Y-%m-%d" }}</time><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
