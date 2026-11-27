---
name: DayMark Docs
zh: 架构说明与边界记录
tagline: 文档不是结论的复述，而是结论的可核对来源。
desc: >-
  为 DayMark 写的三篇架构说明，逐条标注 file:line。每篇末尾单列「已知差异」：文档与代码冲突的地方照实写下，以代码为准。
stack: [Markdown, Mermaid, Structurizr DSL]
status: 随代码演进
period: "2026.10"
repo: https://github.com/seanwang222/DayMark/tree/master/docs/architecture
featured: false
order: 2
highlights:
  - title: persistence.md
    body: ready 闸门为什么必须在回填完成前丢弃所有写库；beforeunload 为什么只能走 sendSync；原子写的 .tmp + rename 理由。
  - title: sync.md
    body: pull / push 的决策表与两个「为空」方向的不对称；读本地必须放在 await 网络之后；syncedAt 一律重新读配置再写。
  - title: stats.md
    body: 分母口径的两处排除、季/年从月汇总所以「加 0」天然生效、连续段为什么不能在循环末尾取 running。
metric:
  label: 篇幅
  value: 3 篇
---
