---
date: "2026-10-17"
title: WebDAV 同步按坚果云真机语义重写
kind: fix
order: 3
tags: [WebDAV, 同步]
link: https://github.com/seanwang222/DayMark/commit/c423834
linkLabel: c423834
desc: >-
  实测坚果云用 409 表示「路径不存在」而非 404。pull、ensureDir、checkConnection 全部改按真机行为判断，并把「缺哪一层」写进提示。
---
