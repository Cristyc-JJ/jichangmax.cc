export interface FaqItem {
  id: string;
  category: '选购决策' | '套餐与倍率' | '线路与协议' | '客户端与排障';
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const SITE_FAQS: FaqItem[] = [
  {
    id: 'faq-what-is-airport',
    category: '选购决策',
    question: '什么是机场？它和传统 VPN 有什么区别？',
    answer:
      '“机场”通常指提供 Shadowsocks、Trojan、VLESS、Hysteria 2 等多节点代理订阅的网络服务。与传统全局加密 VPN 相比，机场配合 Clash Verge Rev 或 Shadowrocket 可实现精细的国内外规则分流，国内应用直连不绕路，且在跨境专线优化与多节点切换上更灵活。',
    relatedHref: '/knowledge/jichang-vs-vpn/',
    relatedLabel: '阅读机场与 VPN 详细对比',
  },
  {
    id: 'faq-how-to-read-recommend',
    category: '选购决策',
    question: '机场推荐应该怎么看？新手最先关注哪三项指标？',
    answer:
      '优先核对三项：第一是是否支持真实月付，避免首次直接买年付承担线路不适配风险；第二是线路架构（IPLC/IEPL 专线或 BGP 中转）；第三是主力节点倍率是否为 1x 以及是否兼容 Clash Verge Rev / Shadowrocket 等主流客户端。',
    relatedHref: '/guides/xinshou-xuanze-jichang/',
    relatedLabel: '查看新手五步选购指南',
  },
  {
    id: 'faq-ranking-basis',
    category: '选购决策',
    question: '机场Max 的机场排行榜依据什么排序？',
    answer:
      '机场Max 排行榜按照全站固定品牌推荐展示顺序排列（01 边缘节点作为重点主推，02 极连云与 03 光年梯作为次级推荐，04–12 按固定收录顺序展示），不代表经独立测速验证的性能排名；所有价格与参数均标注核验状态，供用户结合自身需求横向对比。',
    relatedHref: '/rankings/',
    relatedLabel: '查看 2026 机场排行榜',
  },
  {
    id: 'faq-monthly-plan',
    category: '套餐与倍率',
    question: '机场月付套餐是什么意思？和年付、一次性流量包怎么选？',
    answer:
      '月付套餐指按月独立计费、每月重置流量的方案，适合新手试错与验证本地晚高峰适配度；年付折算月均价更低，但建议月付确认稳定后再考虑；一次性不限时流量包不按月清零，适合低频查阅或作为第二条应急备用线。',
    relatedHref: '/plans/',
    relatedLabel: '进入 12 家套餐价格对比表',
  },
  {
    id: 'faq-multiplier',
    category: '套餐与倍率',
    question: '机场 1x 倍率是什么意思？为什么必须折算等效流量？',
    answer:
      '倍率是节点扣除套餐流量的系数。1x 倍率表示实际消耗 1GB 扣除 1GB 额度；若某常用节点标为 2x 或 3x，则实际可用流量直接缩水一半甚至三分之二。对比套餐价格时必须结合主力节点倍率核算真实可用 GB 数。',
    relatedHref: '/guides/1x-beilv-jichang/',
    relatedLabel: '阅读 1x 倍率计算详解',
  },
  {
    id: 'faq-plan-compare',
    category: '套餐与倍率',
    question: '机场套餐怎么比较才不会被“折算低价”误导？',
    answer:
      '先区分周期类型（实际月付 vs 年付折算 vs 一次性套餐），再看每月流量额度、流量重置规则、主力节点倍率及设备数限制，最后确认优惠码是否仅限首单或特定档位。',
    relatedHref: '/guides/jichang-taocan-ruhexuanze/',
    relatedLabel: '查看机场套餐选择指南',
  },
  {
    id: 'faq-iplc-iepl',
    category: '线路与协议',
    question: 'IPLC 和 IEPL 专线有什么区别？普通用户一定要买专线吗？',
    answer:
      'IPLC（国际私用出租线路）与 IEPL（国际以太网专线）均通过运营商点对点内网跨境，绕过拥堵的公网国际出口，晚高峰抖动更低。IEPL 基于以太网架构调度更灵活。高频办公与开发建议优先关注专线架构；轻度浏览场景优质 BGP 中转也可胜任。',
    relatedHref: '/knowledge/iplc-vs-iepl/',
    relatedLabel: '查看 IPLC vs IEPL 对比',
  },
  {
    id: 'faq-node-region',
    category: '线路与协议',
    question: '机场节点地区（香港、日本、新加坡、台湾、美国）如何选择？',
    answer:
      '华南与日常低延迟浏览优先香港或台湾；华东、北方联通及游戏/影音常选日本与新加坡；使用部分仅限美区开放的 AI 工具或北美服务时切换美国节点。实际效果仍取决于你的本地运营商与入口路由。',
    relatedHref: '/knowledge/jiedian-diqu-xuanze/',
    relatedLabel: '阅读节点地区选择指南',
  },
  {
    id: 'faq-clash-import',
    category: '客户端与排障',
    question: 'Clash Verge Rev 如何导入机场订阅？',
    answer:
      '在机场后台复制 Clash/Mihomo 专用订阅链接，打开 Clash Verge Rev 进入左侧“订阅（Profiles）”页，粘贴链接点击“导入”并选中该配置；随后在“代理”页选择“规则（Rule）”模式并测速选点，最后在“设置”中开启“系统代理”即可。',
    relatedHref: '/clients/clash-verge-rev/',
    relatedLabel: '查看 Clash Verge Rev 完整教程',
  },
  {
    id: 'faq-shadowrocket',
    category: '客户端与排障',
    question: 'Shadowrocket（小火箭）如何添加机场订阅？',
    answer:
      '打开 Shadowrocket 点击右上角“+”号，将“类型”设为 Subscribe，在 URL 栏粘贴订阅链接并点击完成；返回首页将“全局路由”设为“配置”（实现国内直连、海外代理），测速选好低延迟节点后打开顶部开关即可。',
    relatedHref: '/clients/shadowrocket/',
    relatedLabel: '查看 Shadowrocket 使用指南',
  },
  {
    id: 'faq-sub-fail',
    category: '客户端与排障',
    question: '机场订阅为什么会更新失败？怎么修复？',
    answer:
      '常见原因包括：当前订阅域名在本地运营商受阻、机场后台重置了订阅密钥、或客户端未走代理拉取。可先尝试开启“通过代理更新订阅”、切换手机 5G/Wi-Fi 网络，或登录官网复制最新备用订阅地址。',
    relatedHref: '/fix/dingyue-gengxin-shibai/',
    relatedLabel: '查看订阅更新失败排查步骤',
  },
  {
    id: 'faq-peak-lag',
    category: '客户端与排障',
    question: '晚高峰（20:00–23:30）网络卡顿怎么办？',
    answer:
      '先手动切换到排名靠后的香港、日本或新加坡节点排除单节点过载；若机场提供 Hysteria 2 等 QUIC 协议节点可尝试切换测试抗丢包表现；如全线在晚高峰均严重丢包，则多半触及公网直连或超售中转瓶颈，可考虑升级至 IPLC/IEPL 专线。',
    relatedHref: '/fix/wangaofeng-kadun/',
    relatedLabel: '查看晚高峰卡顿排查指南',
  },
  {
    id: 'faq-dns-error',
    category: '客户端与排障',
    question: '节点有延迟但浏览器打不开网页是怎么回事？',
    answer:
      '通常由本地 DNS 缓存污染、浏览器自定义安全 DNS 与代理客户端冲突、或未启用 Fake-IP 引起。建议关闭浏览器自带安全 DNS，交由 Clash Verge Rev / Mihomo 的 Fake-IP DNS 接管，并刷新系统 DNS 缓存。',
    relatedHref: '/fix/dns-wenti-paicha/',
    relatedLabel: '查看 DNS 异常排查指南',
  },
  {
    id: 'faq-data-conflict',
    category: '选购决策',
    question: '为什么个别品牌档案会标注“资料存在冲突”或“待核实”？',
    answer:
      '机场Max 坚持不虚构价格与不擅自选低价的原则。当不同参考资料对同一套餐记录不一致（如边缘节点限时年付与不限时档位）或公开资料未披露详细流量额度时，本站会如实标注并提醒以官方实时结算页为准。',
    relatedHref: '/editorial-policy/',
    relatedLabel: '阅读资料核验标准',
  },
];
