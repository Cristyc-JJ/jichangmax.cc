---
title: "代理规则模式与全局模式有什么区别？分流实战与省流量技巧"
seoTitle: "代理规则模式与全局模式区别：Rule/Global/Direct 怎么选 - 机场Max"
description: "详解代理客户端中规则（Rule）、全局（Global）与直连（Direct）三种模式的工作差异，避免误开全局导致国内变慢和流量浪费。"
answerFirst: "日常 99% 的场景都应选择“规则（Rule）”模式：国内网站与 App 自动走本地直连，仅海外网站走代理节点，既不拖慢国内网速又最省套餐流量。“全局（Global）”模式会强制所有流量绕道海外，仅适合临时排障或测试特定域名是否被规则漏判。"
category: "核心概念"
tags: ["规则模式", "全局模式", "分流实战"]
updatedAt: "2026-12-08"
readingTime: "4 分钟"
featured: false
order: 10
relatedLinks:
  - label: "代理规则配置错误修复"
    href: "/fix/daili-guize-cuowu/"
  - label: "部分网站无法访问排查"
    href: "/fix/bufen-wangzhan-wufa-fangwen/"
  - label: "Clash Verge Rev 教程"
    href: "/clients/clash-verge-rev/"
  - label: "Shadowrocket 使用指南"
    href: "/clients/shadowrocket/"
---

## 三种核心模式对比

| 模式名称 | 英文标识 | 流量走向 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **规则模式（推荐）** | `Rule` / `配置` | 国内直连，海外按规则走代理 | 99% 日常上网、办公、观影 |
| **全局模式** | `Global` / `代理` | 几乎所有流量强制走选定节点 | 临时排障、排查某网站是否漏分流 |
| **直连模式** | `Direct` / `直连` | 全部流量不经过代理 | 临时暂停代理但保留软件运行 |

## 误开全局模式的三大副作用

1. **国内 App 与网银变慢甚至风控**：访问国内视频、支付或政务网站绕道境外再回来，延迟剧增且可能触发异地登录提醒。
2. **套餐流量快速消耗**：观看国内高清视频或下载国内网盘文件也会扣除机场套餐流量。
3. **局域网设备失联**：部分未配置内网直连的全局设置会导致路由器后台或 NAS 无法打开。
