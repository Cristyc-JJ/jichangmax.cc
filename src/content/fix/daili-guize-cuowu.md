---
title: "代理规则配置错误修复：解决国内网站变慢与分流失效"
seoTitle: "代理规则配置错误怎么办？国内变慢与规则分流冲突修复 - 机场Max"
description: "排查开启代理后国内网站打不开、流媒体地区识别错误、局域网设备无法访问以及 TUN 模式规则冲突问题。"
answerFirst: "开启代理后若出现“国内网站变慢、网银打不开或局域网 NAS 连不上”，90% 是因为误开了全局（Global）模式或规则集缺少内网直连项。切回规则（Rule）模式并核对局域网网段直连即可恢复。"
category: "规则排障"
tags: ["代理规则", "分流冲突", "全局模式"]
updatedAt: "2026-12-08"
readingTime: "4 分钟"
featured: false
order: 5
relatedLinks:
  - label: "Mihomo 配置教程"
    href: "/clients/mihomo-config/"
  - label: "Clash Verge Rev 入门教程"
    href: "/clients/clash-verge-rev/"
  - label: "DNS 问题排查"
    href: "/fix/dns-wenti-paicha/"
  - label: "Windows 客户端教程"
    href: "/clients/windows-guide/"
---

## 四类高频规则错误与修复

### 1. 误开“全局（Global）”模式导致国内全部绕路

在 Clash Verge Rev 中检查顶部模式是否为 **“规则（Rule）”**；在 Shadowrocket 中检查全局路由是否为 **“配置”**。全局模式会让所有国内流量绕道海外再返回，不仅变慢还会快速消耗套餐流量。

### 2. 局域网设备（路由器 / NAS / 打印机）无法访问

确认配置中包含常见局域网直连规则：`IP-CIDR,192.168.0.0/16,DIRECT`、`IP-CIDR,10.0.0.0/8,DIRECT` 以及 `GEOIP,LAN,DIRECT`。

### 3. 特定 AI 服务或流媒体提示地区不支持

不要把所有海外网站塞进单一自动测速组。在规则分流中为 AI 工具或流媒体单独指定支持对应地区的节点分组（如美国、日本或新加坡原生节点）。

### 4. 与公司内网 VPN 冲突

同时开启企业 VPN 与代理 TUN 模式会产生路由表冲突。建议办公连接公司内网时关闭 TUN 模式，仅使用系统代理或将公司域名加入 `DIRECT`。
