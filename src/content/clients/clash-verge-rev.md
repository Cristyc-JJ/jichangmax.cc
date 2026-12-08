---
title: "Clash Verge Rev 入门教程：订阅导入、分流模式与 TUN 配置"
seoTitle: "Clash Verge Rev 订阅教程：2026 Windows/macOS 完整入门指南 - 机场Max"
description: "手把手教你安装 Clash Verge Rev，导入机场订阅链接、切换规则分流模式、开启系统代理与 TUN 模式。"
answerFirst: "Clash Verge Rev 是目前 Windows 与 macOS 桌面端最主流的 Mihomo（原 Clash Meta）图形客户端。完成基础使用只需四步：安装软件 → 在“订阅”页粘贴订阅链接并导入 → 在“代理”页选择节点并设为“规则”模式 → 在“设置”页开启系统代理。"
category: "桌面端核心"
tags: ["Clash Verge Rev", "Mihomo", "订阅教程"]
updatedAt: "2026-12-08"
readingTime: "6 分钟"
featured: true
order: 1
relatedLinks:
  - label: "Mihomo 进阶配置教程"
    href: "/clients/mihomo-config/"
  - label: "Windows 客户端完整指南"
    href: "/clients/windows-guide/"
  - label: "订阅更新失败排查"
    href: "/fix/dingyue-gengxin-shibai/"
  - label: "代理规则配置错误修复"
    href: "/fix/daili-guize-cuowu/"
---

## 第一步：获取并安装 Clash Verge Rev

请始终从官方 GitHub Releases 渠道获取对应系统架构的安装包（Windows 常规电脑选 `x64-setup.exe`，Apple Silicon Mac 选 `aarch64.dmg`）。安装完成后首次启动建议以常规用户权限运行；若后续需要开启 TUN 模式，再授予服务权限。

## 第二步：导入机场订阅链接

1. 登录你的机场后台，复制 **Clash / Mihomo 专用订阅地址**。
2. 打开 Clash Verge Rev，点击左侧菜单栏 **“订阅（Profiles）”**。
3. 将链接粘贴到顶部输入框，点击 **“导入”**。
4. 导入成功后，点击该订阅卡片使其呈现高亮选中状态。

## 第三步：选择代理模式与测速选点

- 进入 **“代理（Proxies）”** 页面，顶部模式建议选择 **“规则（Rule）”**（国内直连、海外走代理）。
- 点击延迟测试图标，避开超时（Timeout）节点，优先选择延迟稳定且标注为 `1x` 倍率的香港、日本或新加坡节点。

## 第四步：开启系统代理或 TUN 模式

- **日常浏览器上网**：在 **“设置（Settings）”** 中打开 **“系统代理”** 即可。
- **终端命令、开发工具或不支持系统代理的应用**：先安装服务模式（Service Mode），再开启 **“TUN 模式”** 实现虚拟网卡级接管。
