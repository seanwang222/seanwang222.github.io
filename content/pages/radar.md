---
route: /radar/
name: 雷达学习
seoDescription: "《雷达系统分析与设计（MATLAB版）》分章笔记：{chapters} 章、{sections} 节，按每日计划推进。"
eyebrow: Daily study · Radar systems
heading: 雷达系统
headingSecondary: 分析与设计
lead: "把《雷达系统分析与设计（MATLAB版）》拆成 {sections} 节可执行的阅读单元。每天按章节顺序推进几节，公式、图表与配套 MATLAB 代码都收在同一页里；读完点一下圆圈，进度留在本机浏览器。"
labels:
  statChapters: 章
  statSections: 节
  statCode: 篇代码实践
  statHoursPrefix: 约
  statHours: 小时
  statDone: 已读
  statDoneUnit: 节
  today: 今日学习 · Today
  todayPrefix: 今日学习
  chapterNo: "第 {n} 章"
  minutesUnit: 分钟
  streakPrefix: 连续
  streakUnit: 天
  planTitle: 今日计划
  planModeNew: 新学
  planModeReview: 复习
  planCta: 开始今天的第一节
  planCtaContinue: 继续今日计划
  planCtaReview: 开始复习
  planCtaNext: 今日完成 · 再学一节
  planCtaAllDone: 全部学完 · 回看章节
  planEmpty: 还没有可安排的章节。
  planSubReview: 全部 {total} 节已读完，今天从旧章节里抽 {count} 节回看。
  markDone: "标记完成：{title}"
  markUndone: "取消完成：{title}"
  markDoneShort: 标记完成
  markUndoneShort: 取消完成
  ringAria: "学习进度 {percent}%"
  studyAsideAria: 学习进度
  refresh: 换一组
  storageNote: 进度只保存在本机浏览器，不登录、不上传；换设备不会同步。
  doneFact: 已完成
  weekFact: 近 7 天
  streakFact: 连续学习
  chapterDone: ✓ 已完成
  chapterCardAria: "第 {chapter} 章 {title}，{sections} 节"
  partMeta: "{chapters} 章 · {sections} 节"
  chapterMeta: "{sections} 节 · 约 {minutes} 分钟"
  chapterProgress: 本章进度
  chapterProgressFoot: "{done} 节已读 · {left} 节待读"
  chapterComplete: 本章已读完，可以进入下一章。
  chapterStart: 从第一节开始 →
  chapterTitle: "第 {chapter} 章 · {title}"
  chapterSeoTitle: "第{chapter}章 {title}"
  prevChapter: ← 上一章
  nextChapter: 下一章 →
  breadcrumbAria: 面包屑
  pagerAria: 章节切换
  codeLabel: MATLAB · 选读
  codeCta: 阅读代码笔记 →
  kindCode: 代码实践
  kindChapter: 章节导读
  kindSection: 分节笔记
  learnCrumbsAria: 面包屑
  sectionNo: "第 {n} 节"
  chapterSizeMeta: "第 {chapter} 章 · {sections} 节"
  minutesApprox: "约 {minutes} 分钟"
  markRead: 标记读完
  markSection: 标记本节完成
  markedRead: 已完成 · 点击撤销
  undoneAria: "取消完成：{label}"
  hintCode: "读完这篇代码实践了吗？标记后会记录今日学习，但不计入 {sections} 节正文进度。"
  hintSection: 读完这一节了吗？标记后会计入本章与总进度。
  hintCodeDone: 这篇代码实践已标记读完，可以继续下一章的分节。
  hintSectionDone: 这一节已标记完成。继续下一节，或在右侧回到本章目录。
  asideToc: 目录
  asideChapter: 所在章节
  chapterLinkMeta: "{part} · Chapter {chapter}"
  prevSection: ← 上一节
  nextSection: 下一节 →
  sectionPagerAria: 上下节
texts:
  heroNote: "第 3 版 · {chapters} 章导读 + {sections} 篇分节笔记 · 每节 1—4 分钟"
  scopeCaption: "SCAN · {sections} SECTIONS"
  planSub: "{count} 节 · 约 {minutes} 分钟 · 按章节顺序"
  ringCaption: "{done} / {total} 节已读"
sections:
  chapters:
    index: "01"
    title: 章节目录
    hint: "{groups} 个部分 · {chapters} 章"
  sections:
    index: "01"
    title: 分节笔记
    hint: "{sections} 节 · 约 {minutes} 分钟"
---

雷达学习首页、章节页和分节页共用的界面文案。雷达文章本身在 `content/radar/`。

每日计划的「复习/新学」状态、按钮在完成后的变体等运行时提示仍由页面脚本生成，见 `src/pages/radar/index.astro`。
