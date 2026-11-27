---
name: DayMark
zh: 每日打卡 · 待办 · 日程
tagline: 一个本地优先的桌面应用，数据先落在自己机器上，云盘只是同步通道。
desc: >-
  打卡、待办、日程三件事合到一个窗口里。同步走坚果云 WebDAV，不依赖自建服务端；所有写入经过同一套落盘时序，冲突时先留档再覆盖。
stack: [Electron 44, React 18, Vite 4, WebDAV, safeStorage]
status: 持续开发 · v1.1.4
period: "2026.10 — 至今"
repo: https://github.com/seanwang222/DayMark
featured: true
order: 1
highlights:
  - title: 落盘时序反转
    body: 回填完成前，所有写库请求一律丢弃；主进程用 .tmp + 同卷 rename 原子写。半截 JSON 不会被当成「本机为空」推上云端。
  - title: 冲突决策抽成纯函数
    body: planPull / planPush 只判断「是否会丢较新的那一方」，主进程只负责执行动作；动手前先在本机与云端各留一份档。
  - title: 按真机语义重写同步
    body: 坚果云用 409 表示路径不存在，也不是 404。目录逐级 MKCOL，连接自检用 PROPFIND 定位缺在哪一层，提示里直接给出该层实际有哪些目录。
  - title: 六套回归串成一条命令
    body: backup / stats / webdav / todo / persistence / config，mock 服务验证协议语义，pre-commit 据此把关，不触碰真实账号。
metric:
  label: 回归用例
  value: 6 套
---

`featured: true` 表示这个项目占据作品页顶部的大卡片；`order` 决定其余项目的排列顺序。
