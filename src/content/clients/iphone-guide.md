---
title: "iPhone / iOS 机场客户端教程：App 准备、订阅导入与省电建议"
seoTitle: "iPhone 机场客户端教程：2026 iOS 配置小火箭与分流指南 - 机场Max"
description: "面向 iPhone 与 iPad 用户的完整配置指南：涵盖客户端选择、订阅导入、规则分流以及切换 Wi-Fi/5G 断流处理。"
answerFirst: "iPhone 与 iPad 使用机场服务最推荐 Shadowrocket（小火箭），需通过非中国大陆区 Apple ID 在 App Store 获取。配置完成后务必使用“配置（规则）”路由模式，并在系统设置中关闭冲突的旧 VPN 描述文件。"
category: "iOS / iPhone"
tags: ["iPhone教程", "iOS客户端", "Shadowrocket"]
updatedAt: "2026-12-08"
readingTime: "5 分钟"
featured: false
order: 6
relatedLinks:
  - label: "Shadowrocket 使用指南"
    href: "/clients/shadowrocket/"
  - label: "订阅更新失败怎么办"
    href: "/fix/dingyue-gengxin-shibai/"
  - label: "DNS 问题排查"
    href: "/fix/dns-wenti-paicha/"
  - label: "2026 机场推荐总览"
    href: "/jichang-tuijian/"
---

## iPhone 配置核心步骤

### 1. 准备客户端

iOS 端主流客户端（如 Shadowrocket、Stash、Quantumult X）均为海外区 App Store 付费软件。请使用本人独立的海外区 Apple ID 购买下载，避免在主设备上登录来源不明的共享账号以防锁机风险。

### 2. 导入机场订阅

支持两种快捷方式：
- 在机场官网点击“一键导入 Shadowrocket”。
- 手动复制订阅链接，在客户端右上角 `+` 号选择 `Subscribe` 粘贴导入。

### 3. 开启规则分流与按需连接

将全局路由设为 **配置** 模式，确保微信、支付宝与国内视频直连，既能提升打开速度，也能显著降低手机发热与流量消耗。若 Wi-Fi 切换 5G 后偶尔断流，可在客户端设置中开启“网络切换时自动重连”。
