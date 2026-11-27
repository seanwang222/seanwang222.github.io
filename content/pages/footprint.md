---
route: /footprint/
name: 数据足迹
seoDescription: 由 GitHub 公开提交记录算出的活跃节律、时段分布与语言构成。
eyebrow: Footprint
heading: 数据足迹
lead: "这一页的每个数字都是从提交记录算出来的，没有一条是手填的。构建前执行一次 `npm run fetch:github`，产物存成静态 JSON。"
labels:
  dataUntil: 数据截至
  snapshot: 快照
  rhythmAxis: 每天一根，高度 = 当日提交数
  weekdayHint: 周二最安静
  weekdayNote: 周末的提交并不比工作日少——这个项目基本是业余时间做的。
  langHint: 按字节数统计
  repoHeaderName: 仓库
  repoHeaderCommits: 提交
  repoHeaderLanguage: 语言
  repoHeaderUpdated: 最近提交
  commitsHint: 最多 8 条
  commitTitle: "{date} · {count} 次提交"
  hourTitle: "{hour}:00 · {count} 次"
  weekdayTitle: "{weekday} · {count} 次"
texts:
  rhythmHint: "窗口内 {total} 次提交 · {active} 个活跃日"
  hourPeakHint: "峰值 {hour}:00"
  hourNote: "峰值出现在 {hour}:00，共 {count} 次。提交时间按 Asia/Shanghai 换算，深夜与上午各有一段明显的活跃窗口。"
  sourceNote: "数据源：GitHub REST API（/repos/:owner/:repo/commits, /languages）· 生成于 {date}"
sections:
  rhythm:
    index: "01"
    title: 近 30 天节律
  hours:
    index: "02"
    title: 一天里的分布
  weekday:
    index: "03"
    title: 一周里的分布
  languages:
    index: "04"
    title: 语言构成
  repos:
    index: "05"
    title: 仓库
    linkLabel: GitHub
  commits:
    index: "06"
    title: 最近的提交
lists:
  stats:
    - key: commits
      label: 公开提交
      unit: 次
      note: 来自所有公开仓库
    - key: activeDays
      label: 活跃天数
      unit: 天
      note: 至少提交过一次的日期
    - key: longestStreak
      label: 最长连续
      unit: 天
      note: 当前连续 {currentStreak} 天
    - key: trackedRepos
      label: 跟踪仓库
      unit: 个
      note: 非 fork 且有内容
listTexts:
  weekdays:
    - 周一
    - 周二
    - 周三
    - 周四
    - 周五
    - 周六
    - 周日
---

数据足迹页框架文案。所有数字、仓库与提交来自 `src/data/github.json`，由 `npm run fetch:github` 生成，不在这里手写。
