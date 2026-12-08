---
title: "Mihomo 配置教程：规则分流、Fake-IP DNS 与策略组基础"
seoTitle: "Mihomo 配置教程：分流规则、DNS 防泄漏与策略组详解 - 机场Max"
description: "详解 Mihomo 内核核心配置项：Rule-Providers 分流规则、Fake-IP DNS 设置、自动测速策略组与防泄漏要点。"
answerFirst: "Mihomo 是原 Clash Meta 的延续内核，全面支持 Shadowsocks、Trojan、VLESS、Hysteria2 等现代协议。合理配置 Mihomo 的关键在于：使用 Rule-Providers 维护规则、启用 Fake-IP DNS 防止本地污染、并为高频服务单独建立策略组。"
category: "内核配置"
tags: ["Mihomo", "分流规则", "DNS配置"]
updatedAt: "2026-12-08"
readingTime: "6 分钟"
featured: true
order: 2
relatedLinks:
  - label: "Clash Verge Rev 入门教程"
    href: "/clients/clash-verge-rev/"
  - label: "DNS 问题排查指南"
    href: "/fix/dns-wenti-paicha/"
  - label: "代理规则配置错误修复"
    href: "/fix/daili-guize-cuowu/"
  - label: "sing-box 内核简介"
    href: "/clients/sing-box/"
---

## Mihomo 核心配置结构速览

一份标准的 Mihomo 配置文件通常由四个核心块组成：

1. **基础端口与模式**：`mixed-port`、`mode: rule`、`allow-lan`。
2. **DNS 模块**：推荐使用 `enhanced-mode: fake-ip`，搭配 DoH/DoT 上游服务器，避免国内运营商 DNS 污染。
3. **代理节点与策略组（proxy-groups）**：将常用节点按地区或用途分组（如手动选择、自动测速 `url-test`、故障转移 `fallback`）。
4. **分流规则（rules / rule-providers）**：明确国内域名直连、海外服务代理与局域网直连。

## 推荐的 DNS 基础配置思路

```yaml
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
```

## 常见配置避坑提示

- 避免将 `url-test` 检测间隔设得过短（建议 300 秒以上），防止频繁测速消耗无谓流量或触发节点限流。
- 若同时使用国内企业内网 VPN，务必将内网网段与域名加入 `fake-ip-filter` 和 `DIRECT` 规则中。
