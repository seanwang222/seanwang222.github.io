# Sean Wang · 个人站点

一个跑在 GitHub Pages 上的个人站：**雷达学习 + 项目档案 + 时间线 + 数据足迹**。
纯静态构建，无后端、无数据库、无第三方统计。

线上地址（配好 Pages 后）：<https://seanwang222.github.io>

---

## 它包含什么

| 页面 | 路径 | 说明 |
| --- | --- | --- |
| 首页 | `/` | 雷达学习入口、站点入口、最近记录 |
| 雷达学习 | `/radar/` | 18 章导读 + 117 篇分节笔记，每日计划、进度、连续天数 |
| 雷达章节 | `/radar/chapter/05/` | 章导读、分节列表、本章进度、配套代码入口 |
| 雷达分节 | `/radar/learn/ch05-03/` | 公式、Mermaid 图、MATLAB 代码，读完可直接标记 |
| 时间线 | `/timeline/` | 按日期排的里程碑、功能、修复与写作 |
| 作品 | `/projects/` | 项目档案：技术栈、状态、关键取舍 |
| 数据足迹 | `/footprint/` | 提交节律、活跃时段、语言构成、仓库表，全部由 GitHub 数据算出 |

## 技术选择

- **Astro 5**：内容集合 + 全静态输出，页面几乎没有 JS，只有雷达进度需要脚本。
- **Markdown 即内容源**：站点身份、导航、页面框架文案、雷达资料、时间线与作品全部放在根目录 `content/`。
- **数据先落盘再构建**：`scripts/fetch-github.mjs` 抓 GitHub API 生成 `src/data/github.json`，页面读本地 JSON，运行时不发网络请求。
- **公式与图**：雷达笔记的 LaTeX 在构建期经 `remark-math` + `rehype-katex` 转成 HTML；Mermaid 在浏览器按需加载，失败时回退成可展开的源码。
- **进度只在本机**：完成记录、每日计划与连续天数存在 `localStorage` 的 `radar.progress.v1`，不登录、不上传。

```
content/                 # 所有可编辑内容
├── site.md              # 站点身份、导航、页脚
├── pages/               # 各页面框架文案
├── radar/               # 雷达笔记：章节导读 / 分节 / 代码实践
├── timeline/            # 时间线（一条一个文件）
└── projects/            # 作品（一个项目一个文件）
src/
├── content.config.ts    # frontmatter 校验规则
├── data/github.json     # 数据足迹快照
├── lib/radar.ts         # 雷达章节打包、阅读顺序、统计
├── lib/content.ts       # 页面文案读取与占位符替换
├── lib/timeline.ts      # 时间线读取与分组
├── lib/projects.ts      # 作品读取与排序
├── scripts/             # 雷达本地进度与 Mermaid 渲染
├── components/          # Header / Footer / RadarScope
├── layouts/Base.astro   # 全局骨架、主题、页脚
├── pages/               # 路由
└── styles/global.css    # 设计变量与全站排版
scripts/fetch-github.mjs # 生成数据足迹用的 JSON
.github/workflows/deploy.yml
```

内容层的编辑规则、页面架构与菜单映射见 [`content/README.md`](content/README.md)。

## 本地跑起来

```bash
npm install
npm run fetch:github   # 可选：刷新提交数据（建议配 GH_TOKEN 提高额度）
npm run dev            # http://localhost:4321
npm run build          # 产物在 dist/
npm run preview        # 预览构建结果
```

`fetch:github` 支持两个环境变量：`GH_OWNER`（默认 seanwang222）、`GH_TOKEN`（可选）。
拉取失败时会沿用仓库里已提交的 `github.json`，不会让构建挂掉。

## 维护雷达学习内容

内容来自 `02_ReadSpace/20260804-雷达系统分析与设计MATLAB版-阅读笔记/02_NoteCollection`，按《雷达系统分析与设计（MATLAB版）》第 3 版拆成 151 条 Markdown：

- 18 篇章节导读（`chNN.md`）
- 117 篇分节笔记（`chNN-SS.md`）
- 16 篇 MATLAB 代码实践（`chNN-code.md`，选读，不计入 117 节进度）

frontmatter 的 `kind` 区分三类内容，`chapter` 与 `order` 决定章节归属和阅读顺序；`section` 用字符串保存，避免 `2.10` 与 `2.1` 撞车。

每日流程在 `/radar/`：从所有未读分节里按章节顺序取最多 4 节、约 14 分钟，生成当天固定计划；完成一项不会把列表挤走。117 节全部读完后自动进入复习模式，从旧章节里抽几节回看。换一组会跳过当前计划重选。

进度存在浏览器 `localStorage`：`done`（每节完成时间）、`days`（每日完成数）、`seen`（最近打开时间）、`plan`（当天计划）。没有后端，换设备不同步，清除站点数据即重置。

## 维护时间线与作品

- 时间线：`content/timeline/`，一个文件一条记录，`kind` 决定颜色标签。
- 作品：`content/projects/`，一个文件一个项目，`highlights` 里写具体做法而不是形容词。
- 站点信息：`content/site.md`（姓名、简介、链接、城市、导航、页脚与页头标签）。
- 页面框架文案：`content/pages/*.md`，每个页面一个文件。

字段规则、占位符与页面—文案对照表见 [`content/README.md`](content/README.md)。

## 部署到 GitHub Pages

**方案 A：用户站（推荐，地址最短）**

1. 新建仓库 `seanwang222.github.io`，把本目录推到 `main`。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. push 后 `.github/workflows/deploy.yml` 自动构建并发布，几分钟后访问 `https://seanwang222.github.io`。

**方案 B：项目仓库**

1. 仓库名任意（如 `blog`），把 `astro.config.mjs` 里的 `base` 改成 `'/blog'`。
2. `site` 改为 `https://seanwang222.github.io`，同样在 Pages 里选 GitHub Actions。
3. 访问 `https://seanwang222.github.io/blog/`。

> 用自定义域名时，把 `site` 改成域名，并在 `public/` 放 `CNAME` 文件。

## 约定

- 全站只有一个深色主题：配色是为长时间读代码和长文定的，不做花哨的主题切换。
- 所有动效都尊重 `prefers-reduced-motion`。
- 内容优先于装饰：没有滚动视差、没有背景粒子、没有第三方字体请求。
