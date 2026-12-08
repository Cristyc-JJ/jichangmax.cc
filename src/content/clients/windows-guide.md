---
title: "Windows 机场客户端教程：从下载、导入订阅到开机自启"
seoTitle: "Windows 机场客户端教程：2026 电脑端完整配置与优化步骤 - 机场Max"
description: "面向 Windows 10 / Windows 11 用户的机场客户端完整配置流程，解决代理端口冲突、UWP 应用联网与终端代理问题。"
answerFirst: "Windows 电脑端目前最稳妥的方案是安装 Clash Verge Rev：导入订阅后开启“系统代理”即可满足 Chrome/Edge 浏览器上网；若需让命令行、Steam 或部分桌面客户端也走代理，再开启服务模式与 TUN 模式。"
category: "Windows"
tags: ["Windows教程", "Clash Verge Rev", "TUN模式"]
updatedAt: "2026-12-08"
readingTime: "5 分钟"
featured: false
order: 5
relatedLinks:
  - label: "Clash Verge Rev 入门教程"
    href: "/clients/clash-verge-rev/"
  - label: "节点连接失败怎么办"
    href: "/fix/jiedian-lianjie-shibai/"
  - label: "代理规则配置错误修复"
    href: "/fix/daili-guize-cuowu/"
  - label: "新手如何选择机场"
    href: "/guides/xinshou-xuanze-jichang/"
---

## Windows 端部署 4 步走

### 1. 关闭其他代理与浏览器插件

开始配置前，请关闭旧版代理软件以及 Chrome/Edge 中的 SwitchyOmega 等代理接管扩展，避免端口互相抢占。

### 2. 安装并导入订阅

安装 Clash Verge Rev 后，复制机场提供的 Clash 订阅链接并在“订阅”页完成导入与激活。

### 3. 选择“规则模式”并开启系统代理

在“代理”页切换到 **规则（Rule）** 模式并测速选点，再于“设置”页开启 **系统代理** 与 **开机自启**。

### 4. 按需启用 TUN 模式

如果你使用 Git、PowerShell、Docker 或某些不读取 Windows 系统代理的桌面应用，建议在设置中安装并启用 **服务模式 + TUN 模式**。
