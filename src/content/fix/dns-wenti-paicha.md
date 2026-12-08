---
title: "DNS 问题排查：解决节点有延迟但网页打不开与 DNS 污染"
seoTitle: "机场 DNS 问题排查：节点能通但打不开网页与防泄漏配置 - 机场Max"
description: "排查代理节点测速正常却打不开网页、国内网站变慢或 DNS 泄漏问题，讲解 Fake-IP 与 DoH 配置要点。"
answerFirst: "节点延迟正常但浏览器提示“找不到服务器 IP（DNS_PROBE_FINISHED_NXDOMAIN）”时，通常是本地 DNS 缓存污染、浏览器安全 DNS 冲突或客户端未正确启用 Fake-IP 所致。清空本地 DNS 缓存并启用客户端内置 DoH + Fake-IP 即可解决绝大多数问题。"
category: "DNS 排障"
tags: ["DNS排查", "Fake-IP", "网页打不开"]
updatedAt: "2026-12-08"
readingTime: "4 分钟"
featured: false
order: 3
relatedLinks:
  - label: "Mihomo 配置教程"
    href: "/clients/mihomo-config/"
  - label: "节点连接失败怎么办"
    href: "/fix/jiedian-lianjie-shibai/"
  - label: "代理规则配置错误修复"
    href: "/fix/daili-guize-cuowu/"
  - label: "故障排查中心"
    href: "/fix/"
---

## 典型症状识别

- 节点延迟测试显示 40ms–80ms，但浏览器打开海外网站一直转圈或报错 `NXDOMAIN`。
- 部分海外网站解析到了错误的国内 IP，导致证书错误（`ERR_CERT_COMMON_NAME_INVALID`）。

## 三步修复方案

### 1. 关闭浏览器冲突的“安全 DNS（DoH）”

如果 Chrome / Edge 开启了指向国内公共 DNS 的安全 DNS，可能会绕过代理客户端的域名嗅探。建议先在浏览器隐私设置中关闭自定义安全 DNS，交由 Clash Verge Rev / Mihomo 统一接管。

### 2. 客户端启用 Fake-IP 模式

在 Mihomo 配置中保持 `enhanced-mode: fake-ip`，让海外域名直接交由远程代理节点解析，彻底规避本地运营商 DNS 污染。

### 3. 刷新操作系统 DNS 缓存

- **Windows**：在 PowerShell 中运行 `ipconfig /flushdns`
- **macOS**：运行 `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`
