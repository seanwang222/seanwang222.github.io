# 内容源说明

这个目录是站点的主要内容源。页面只负责布局与交互，文案、雷达资料、导航、时间线和作品都在这里读取；个人简历因为需要精确控制打印分页，使用 `src/data/resume.ts` 作为结构化数据源。改完 Markdown 后重新构建即可生效。

```text
content/
├── README.md          # 本文件：页面架构、菜单与编辑规则
├── site.md            # 站点身份、社交链接、主导航、页脚
├── pages/             # 6 个 Markdown 页面的框架文案（简历正文在 src/data/resume.ts）
│   ├── home.md
│   ├── radar.md
│   ├── timeline.md
│   ├── projects.md
│   ├── footprint.md
│   └── 404.md
├── radar/             # 雷达学习（18 章导读 + 117 分节 + 16 篇代码实践）
├── timeline/          # 时间线记录（10 条，一条一个文件）
└── projects/          # 作品档案（3 个项目，一个文件）
```

## 页面架构

| 路由 | 页面 | 框架文案 | 内容来源 | 运行时/构建时数据 |
| --- | --- | --- | --- | --- |
| `/` | 首页 | `pages/home.md` | 最近记录 | 雷达统计、时间线、提交数 |
| `/radar/` | 雷达学习首页 | `pages/radar.md` | `radar/*.md` | 章节树、每日计划、本机进度 |
| `/radar/chapter/<NN>/` | 章节导读 | `pages/radar.md` | `radar/chNN.md` | 分节进度、MATLAB 代码入口 |
| `/radar/learn/<id>/` | 分节/代码笔记 | `pages/radar.md` | `radar/chNN-SS.md`、`radar/chNN-code.md` | 上下节、阅读时长、本机进度 |
| `/timeline/` | 时间线 | `pages/timeline.md` | `timeline/*.md` | 年份分组、类型筛选 |
| `/projects/` | 作品 | `pages/projects.md` | `projects/*.md` | 精选项目、其他项目 |
| `/footprint/` | 数据足迹 | `pages/footprint.md` | `src/data/github.json` | 提交节律、时段、语言、仓库 |
| `/resume/` | 个人简历 | — | `src/data/resume.ts` | 深色屏幕版、浅色 A4 打印版 |
| `/404` | 404 | `pages/404.md` | — | — |

## 菜单分类

主导航与页脚菜单读取 `site.md` 的 `nav`，顺序即显示顺序；「简历」是独立 CTA，读取 `site.md` 的 `resume`：

| 菜单 | 英文 | 路由 | 对应内容 |
| --- | --- | --- | --- |
| 雷达学习 | Radar | `/radar/` | `content/radar/` |
| 时间线 | Timeline | `/timeline/` | `content/timeline/` |
| 作品 | Projects | `/projects/` | `content/projects/` |
| 足迹 | Footprint | `/footprint/` | `src/data/github.json` |
| 简历 | Résumé | `/resume/` | `src/data/resume.ts` |

首页不占一个菜单项，品牌名回到 `/`。首页的「站点入口」在 `pages/home.md` 的 `lists.entries` 中单独配置。

## 改哪里

### 站点身份与菜单

编辑 `site.md`：

- 姓名、昵称、城市、角色、签名与简介：`name`、`handle`、`city`、`role`、`tagline`、`intro`
- GitHub 与邮箱：`links.github`、`links.email`
- 主导航：`nav`（`href`、`label`、`en`）
- 页脚标签：`footer`

### 页面框架文案

编辑 `pages/<页面>.md`。四类字段：

| 字段 | 用途 |
| --- | --- |
| `labels` | 短标签、按钮、统计单位、面板标题、空状态 |
| `texts` | 长段落或带占位符的模板 |
| `sections` | 区块标题、序号、右侧链接 |
| `lists` / `listTexts` | 首页入口、足迹统计、星期标签等列表 |
| `closing` | 作品页底部的联系入口 |

`lead` 与部分长文案支持用反引号标记行内代码，例如 `` `npm run fetch:github` ``。

### 个人简历

简历正文在 `src/data/resume.ts` 中维护，包含摘要、核心能力、工作与教育经历、代表项目、科研成果、技术栈、荣誉和其他信息。页面自动生成 `/resume/`，并提供打印 / 存 PDF 与打印预览。

原始 Word 简历放在 `content/cv/`，该目录已加入 `.gitignore`，避免电话、出生日期等私人信息进入公开仓库；页面只使用整理后的公开信息。

### 雷达学习

- 在 `radar/` 按 `chNN.md`（章导读）、`chNN-SS.md`（分节）、`chNN-code.md`（代码实践）命名。
- 雷达文章支持 LaTeX（`$...$` / `$$...$$`）与 Mermaid 代码块。

### 时间线

在 `timeline/` 新建一个文件，例如 `2026-11-01-new-feature.md`：

```yaml
---
date: "2026-11-01"        # 必须带引号，YYYY-MM-DD
title: 标题
kind: project             # milestone / project / writing / fix
order: 11                 # 同一天多条时决定先后
tags: [Electron]
link: https://github.com/...
linkLabel: commit
desc: 一句话说明发生了什么。
---
```

日期倒序展示；`kind` 决定标签文字与颜色，颜色在 `src/lib/timeline.ts` 中定义。

### 作品

在 `projects/` 新建一个文件：

```yaml
---
name: 项目名
zh: 中文副标题
tagline: 一句话定位
desc: 项目描述
stack: [技术, 栈]
status: 运行中
period: 2026.10 — 至今
repo: https://github.com/...
featured: false           # true 会占据顶部大卡片，只保留一个
order: 4                  # 其余项目按此排序
highlights:
  - title: 关键做法
    body: 具体做了什么，尽量写可核对的事实。
metric:
  label: 指标名
  value: "数值"
---
```

### 数据足迹

`src/data/github.json` 是由 `npm run fetch:github` 生成的快照，不手改。页面上的统计标签与说明在 `pages/footprint.md`。

## 占位符

模板里的 `{...}` 会在构建时替换成实时数据。写错变量名或缺少对应文案，构建会直接报错，不会静默输出空字符串。

常见变量：

| 变量 | 含义 |
| --- | --- |
| `{events}` / `{commits}` | 时间线条数 / GitHub 提交数 |
| `{chapters}` / `{sections}` / `{code}` / `{hours}` | 雷达章数 / 节数 / 代码篇数 / 小时数 |
| `{groups}` | 雷达部分数 |
| `{count}` / `{minutes}` | 计划节数 / 预计分钟 |
| `{done}` / `{total}` / `{left}` | 已完成 / 总数 / 剩余 |
| `{n}` | 数量，用于「X 个」这类短语 |
| `{date}` / `{hour}` / `{currentStreak}` | 足迹页的日期、峰值小时、当前连续天数 |

## 构建与校验

```bash
npm run dev       # 本地预览，改 Markdown 自动热更新
npm run check     # 类型与内容集合校验（首次运行需安装 @astrojs/check）
npm run build     # 产物在 dist/
```

内容集合的 frontmatter 规则在 `src/content.config.ts`。如果新增了字段或新页面，需要同时改 schema 与对应模板。

## 仍在代码里的文案

内容层之外只剩交互实现与兜底文案：

- 雷达每日计划、章节页与分节页的客户端脚本：按钮、提示与进度文案都来自 `pages/radar.md` 的 `labels`，由模板写进 `data-*` 属性；脚本里保留的少量中文只是属性缺失时的兜底，正常不会显示。
- 页头的品牌链接、主导航、移动菜单与「跳到正文」来自 `site.md` 的 `labels`；页脚文字来自 `site.md` 的 `footer`。
- `© 年份` 由模板按当前年份拼接，首页的城市时间按 `site.city` 与时区计算。
- 统计数字由构建时数据计算，不写在 Markdown 里；文案中的 `{...}` 占位符负责把数字嵌进句子。
- 类型分组的 `aria-label` 在 `pages/timeline.md` 的 `labels` 中。

布局、配色、动效与设计变量在 `src/styles/` 和 `src/layouts/`，不属于内容层。
