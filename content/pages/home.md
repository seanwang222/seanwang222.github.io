---
route: /
name: 首页
eyebrow: Personal space · 2019 — 2026
labels:
  primaryAction: 进入雷达学习
  secondaryAction: GitHub ↗
  indexCard: INDEX CARD
  indexCardNo: NO. 001
  cardCommits: 提交
  cardActiveDays: 活跃日
  cardUpdated: 最近更新
  cardCityTime: 合肥时间
  lastCommitPrefix: "last commit · "
  overviewAria: 站点概览
  radarEyebrow: Daily study · 雷达系统
  radarTitle: 雷达系统分析与设计
  radarCta: 今日学习 →
  radarStatChapters: 章
  radarStatSections: 节
  radarStatCode: 篇代码实践
  radarStatHoursPrefix: 约
  radarStatHours: 小时
texts:
  radarDesc: |-
    《雷达系统分析与设计（MATLAB版）》的 {chapters} 章导读与 {sections} 篇分节笔记。
    每天按章节顺序读几节，公式、图表和配套代码都在同一页，读完点一下就算完成。
sections:
  entries:
    index: "01"
    title: 站点入口
    hint: 按需要去到的地方
  recent:
    index: "02"
    title: 最近记录
    linkLabel: 完整时间线
    linkHref: /timeline/
lists:
  entries:
    - href: /radar/
      title: 雷达学习
      desc: 教材导读、分节笔记与 MATLAB 代码实践，按章节顺序学习。
      meta: "{sections} 节"
    - href: /timeline/
      title: 时间线
      desc: 按日期排下来的记录：里程碑、功能、修复与写作。
      meta: "{events} 条"
    - href: /projects/
      title: 作品
      desc: 项目档案、技术栈、运行状态与关键实现取舍。
      meta: "{projects} 个项目"
    - href: /footprint/
      title: 数据足迹
      desc: 提交节律、活跃时段与语言构成，全部由 GitHub 数据算出。
      meta: "{commits} 次提交"
    - href: /resume/
      title: 个人简历
      desc: 工作与教育经历、代表项目、科研成果、技术栈与打印版。
      meta: "可打印 A4"
---

首页的文案。`labels` 是短标签，`texts`、`sections`、`lists` 分别放长文案、区块标题和入口卡片。

文案中的 `{sections}`、`{events}` 等占位符由页面在构建时替换成实时统计，留空或写错会在构建时直接报错。
