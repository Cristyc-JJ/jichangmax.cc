---
title: "macOS 机场订阅导入教程：Apple Silicon / Intel 完整配置指南"
seoTitle: "macOS 机场客户端教程：2026 Mac 订阅导入与 TUN 模式配置 - 机场Max"
description: "面向 macOS（M1/M2/M3/M4 与 Intel Mac）用户的机场客户端完整部署步骤，涵盖 Clash Verge Rev 安装、导入订阅与终端代理。"
answerFirst: "macOS 电脑推荐使用 Clash Verge Rev（Apple Silicon 选 aarch64.dmg，Intel 选 x64.dmg）。安装并移入“应用程序”后，导入机场 Clash 订阅、设为“规则（Rule）”模式并开启“系统代理”即可；开发终端可按需开启 TUN 模式或导出终端代理变量。"
category: "macOS"
tags: ["macOS教程", "Mac客户端", "Clash Verge Rev"]
updatedAt: "2026-12-08"
readingTime: "5 分钟"
featured: false
order: 7
relatedLinks:
  - label: "Clash Verge Rev 完整教程"
    href: "/clients/clash-verge-rev/"
  - label: "TUN 模式异常排查"
    href: "/fix/tun-moshi-yichang/"
  - label: "规则模式与全局模式区别"
    href: "/clients/guize-vs-quanju-moshi/"
  - label: "2026 机场推荐清单"
    href: "/jichang-tuijian/"
---

## 第一步：确认芯片架构并安装客户端

1. 点击 Mac 左上角苹果图标 → “关于本机”，确认处理器为 **Apple M 系列（aarch64）** 还是 **Intel（x64）**。
2. 从官方 GitHub Releases 下载对应 `.dmg` 安装包，将图标拖入 `Applications`（应用程序）文件夹。
3. 如首次打开提示“无法验证开发者”，前往 **系统设置 → 隐私与安全性** 点击“仍要打开”。

## 第二步：导入机场订阅并切换规则模式

1. 在机场后台复制 Clash / Mihomo 订阅链接。
2. 打开 Clash Verge Rev，在左侧 **订阅（Profiles）** 粘贴链接点击导入，并单击激活该配置。
3. 进入 **代理（Proxies）**，将模式设为 **规则（Rule）**，测速后挑选低延迟 `1x` 倍率节点。

## 第三步：开启系统代理与终端适配

- 浏览器与常规 App：在 **设置** 中打开 **系统代理**。
- Homebrew / Git / npm 等命令行工具：可在设置中安装服务模式并开启 **TUN 模式**，或在终端执行复制的 `export https_proxy=...` 环境变量。
