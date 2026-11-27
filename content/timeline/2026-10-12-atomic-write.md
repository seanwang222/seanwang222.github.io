---
date: "2026-10-12"
title: "数据安全加固：落盘时序反转与原子写"
kind: project
order: 7
tags: [数据安全, Electron]
link: https://github.com/seanwang222/DayMark/commit/b669de4
linkLabel: b669de4
desc: >-
  ready 闸门之前一律不写库，回填完成后再放行；主进程改 .tmp + 同卷 rename，避免半截 JSON 被当作「本机为空」推上云端。六套回归串成一条 verify。
---
