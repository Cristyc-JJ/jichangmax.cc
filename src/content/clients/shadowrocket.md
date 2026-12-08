---
title: "Shadowrocket（小火箭）使用指南：iPhone 订阅导入与分流设置"
seoTitle: "Shadowrocket 小火箭使用指南：2026 iPhone/iPad 配置教程 - 机场Max"
description: "完整的 Shadowrocket 使用教程：涵盖非国区 App Store 下载准备、订阅链接导入、全局路由选择与连通性测试。"
answerFirst: "Shadowrocket（小火箭）是 iOS 平台最轻便稳定的机场客户端。上手只需三步：点击右上角加号添加类型为 Subscribe 的订阅链接 → 将“全局路由”设为“配置”模式 → 测速选择一个低延迟 1x 节点并打开顶部连接开关。"
category: "iOS 端"
tags: ["Shadowrocket", "小火箭", "iPhone教程"]
updatedAt: "2026-12-08"
readingTime: "5 分钟"
featured: true
order: 3
relatedLinks:
  - label: "iPhone 机场客户端教程"
    href: "/clients/iphone-guide/"
  - label: "节点连接失败排查"
    href: "/fix/jiedian-lianjie-shibai/"
  - label: "订阅更新失败排查"
    href: "/fix/dingyue-gengxin-shibai/"
  - label: "2026 机场推荐总览"
    href: "/jichang-tuijian/"
---

## 第一步：添加机场订阅

1. 在机场后台复制通用订阅链接（或 Shadowrocket 专用链接）。
2. 打开 Shadowrocket，点击首页右上角 **`+`** 号。
3. 将 **“类型”** 改为 **`Subscribe`**。
4. 在 **URL** 栏粘贴订阅地址，备注可填写机场名称，点击右上角 **“完成”**。

## 第二步：设置全局路由（关键步骤）

在首页找到 **“全局路由”**，建议选择 **`配置`（Config）**：

- **`配置`**：国内应用直连、海外网站走代理，最省流量且不影响国内 App 速度。
- **`代理`**：所有流量强制走节点，仅建议临时排障时开启。
- **`直连`**：暂停代理分流。

## 第三步：连通性测试与日常维护

点击 **“连通性测试”** 查看各节点响应延迟（ms），选择一个延迟稳定且倍率为 `1x` 的节点，最后打开顶部连接开关即可。若后续节点失效，在订阅标题上**向左滑动点击更新**，或在“设置 → 订阅”中开启“打开时自动更新”。
