---
title: "TUN 模式异常与虚拟网卡冲突修复指南（Windows / macOS）"
seoTitle: "Clash TUN 模式打不开或断网怎么办？服务权限与虚拟网卡修复 - 机场Max"
description: "解决开启 TUN 模式后系统断网、虚拟网卡无法创建、服务模式安装失败或与公司 VPN / Docker 路由冲突问题。"
answerFirst: "开启 TUN 模式报错或断网，90% 源于未安装服务模式（Service Mode）、杀毒软件拦截虚拟网卡驱动，或同时开启了企业 VPN / 游戏加速器造成路由表冲突。先退出冲突软件并重装服务模式即可恢复。"
category: "客户端排障"
tags: ["TUN模式", "虚拟网卡", "服务模式"]
updatedAt: "2026-12-08"
readingTime: "4 分钟"
featured: false
order: 8
relatedLinks:
  - label: "Clash Verge Rev 无法连接"
    href: "/fix/clash-verge-wufa-lianjie/"
  - label: "Windows 客户端教程"
    href: "/clients/windows-guide/"
  - label: "macOS 客户端教程"
    href: "/clients/macos-guide/"
  - label: "代理规则配置错误"
    href: "/fix/daili-guize-cuowu/"
---

## 常见 TUN 模式异常及修复步骤

### 1. 点击 TUN 开关无反应或提示权限不足

- 在 Clash Verge Rev 的“设置”中先安装并启用 **服务模式（Service Mode）**，Windows 端确认弹出 UAC 提权时点击允许；macOS 端输入管理员密码授权。

### 2. 开启 TUN 后整个电脑断网

- 检查配置文件中的 `dns` 模块是否已启用 `enable: true`（TUN 模式依赖内置 DNS 接管解析）。
- 暂时关闭系统中的企业 SSL VPN、网游加速器或其他虚拟网卡软件。

### 3. 与 Docker / 局域网开发冲突

- 若仅需浏览器上网，关闭 TUN 模式、仅保留 **系统代理** 往往更轻量且不干扰本地容器与虚拟机路由。
