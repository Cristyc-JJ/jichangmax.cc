export type DataStatus = 'VERIFIED_OFFICIAL' | 'REFERENCE_ONLY' | 'PENDING' | 'CONFLICT';

export type RecommendationLevel = '全站第一主推' | '第二推荐' | '第三推荐' | '品牌收录';

export type RouteTag = 'IPLC' | 'IEPL' | 'BGP' | '中转线路';

export interface DataProvenance {
  status: DataStatus;
  source: string;
  sourceUrl?: string;
  verifiedAt: string;
  note?: string;
}

export interface AirportPlan {
  name: string;
  cycleType: '月付' | '季付' | '半年付' | '年付' | '一次性';
  monthlyPrice?: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  annualPrice?: string;
  annualMonthlyEquivalent?: string;
  oneTimePrice?: string;
  monthlyTraffic?: string;
  oneTimeTraffic?: string;
  trafficResetRule: string;
  multiplier: string;
  benefits: string;
  couponCode?: string;
  couponCondition?: string;
  dataStatus: DataStatus;
  conflictNote?: string;
}

export interface AirportFaq {
  q: string;
  a: string;
}

export interface AirportRecord {
  // 品牌基础信息
  id: string;
  code: string;
  rank: number;
  nameCn: string;
  nameEn: string;
  aliases: string[];
  slug: string;
  logo: string;
  logoAlt: string;
  recommendationLevel: RecommendationLevel;
  positioning: string;
  summary: string;
  detailedIntro: string[];
  highlights: string[];
  registerUrl: string;
  updatedAt: string;

  // 列表速览字段（统一口径，严禁把年付折算当月付）
  monthlyStartingPrice: string;
  monthlyPriceNote: string;
  representativeTraffic: string;
  planTypesAvailable: ('月付' | '季付' | '半年付' | '年付' | '一次性')[];
  couponCode?: string;
  couponNote?: string;

  // 套餐列表
  plans: AirportPlan[];

  // 线路与网络信息
  network: {
    iplc: boolean;
    iepl: boolean;
    bgp: boolean;
    relay: boolean;
    routeTags: RouteTag[];
    routeSummary: string;
    nodeCount: string;
    nodeRegions: string[];
    routeFeatures: string;
    dedicatedLineOption: string;
    multiplierSummary: string;
    provenance: DataProvenance;
  };

  // 协议与客户端（仅标注有公开资料依据项，未确认不默认勾选）
  protocols: {
    supported: string[];
    unconfirmedNote?: string;
    clients: string[];
    officialClient: string;
    provenance: DataProvenance;
  };

  // 使用与服务信息
  service: {
    freeTrial: string;
    refundPolicy: string;
    deviceLimit: string;
    supportChannel: string;
    paymentMethods: string;
    announcementChannel: string;
    maintenanceNote: string;
    aiAndStreamingNote: string;
    useCases: string[];
    pros: string[];
    limits: string[];
    prePurchaseNotes: string[];
    faq: AirportFaq[];
  };

  // 数据可信度总览
  provenance: {
    price: DataProvenance;
    overallStatus: DataStatus;
    conflictSummary?: string;
  };
}

const VERIFIED_DATE = '2026-12-08';
const REF1_URL = 'https://fanqiangjichang.cc/';

export const AIRPORTS: AirportRecord[] = [
  // =========================================================================
  // 01｜边缘节点 EdgeNova（全站第一主推）
  // =========================================================================
  {
    id: 'jc-01',
    code: 'JC-01',
    rank: 1,
    nameCn: '边缘节点',
    nameEn: 'EdgeNova',
    aliases: ['边缘节点机场', 'EdgeNova机场', '边沿节点'],
    slug: 'edgenova',
    logo: '/images/brands/edgenova.webp',
    logoAlt: '边缘节点 EdgeNova 品牌Logo',
    recommendationLevel: '全站第一主推',
    positioning: '全线 IPLC 专线主力档 · 1x 倍率 · 多周期覆盖',
    summary:
      '边缘节点（EdgeNova）是机场Max全站第一主推品牌，公开参考资料显示其采用全线 IPLC 专线架构、全系 1x 流量倍率并支持不限同时在线设备数。套餐涵盖 120GB/月标准月付（¥22/月，可用 8 折码 xk808）、限时年付及一次性不限时流量包，适合对晚高峰连接连续性、跨境办公与多端日常使用有较高要求的用户。需注意两个参考站对限时年付与不限时流量包标价存在差异，下单前请以官方实时页面为准。',
    detailedIntro: [
      '边缘节点（EdgeNova）在机场Max固定品牌序列中位列首位（JC-01），核心定位面向以跨境办公、海外资料检索、AI 工具协作及多终端日用为主的主力用户群体。根据参考网站公开整理的资料，其底层链路主打全线 IPLC 专线传输，旨在减少公网国际出口在晚高峰时段的拥堵波动。',
      '在计费透明度方面，参考资料一致标注其采用统一 1x 流量倍率机制，且不限制同时在线设备数量。基础月付方案“极界·标准套餐”标价 ¥22/月（含 120GB 月度流量），并配有 8 折优惠码 xk808；同时提供限时年付及一次性不限时流量包，方便不同消耗频率的用户按需选择。',
      '需要特别提醒的是，本站在交叉核验两份参考资料时发现，边缘节点的限时年付（¥89/年 vs ¥98/年）以及一次性不限时流量包（¥168/200GB vs ¥100/100GB）存在档位与价格差异，因此已在数据库中标注为 CONFLICT（存在资料冲突）。本站尚未对该品牌进行独立测速或长期稳定性测试，建议优先通过单月套餐结合自身本地宽带环境实际验证。',
    ],
    highlights: [
      '参考资料一致显示采用全线 IPLC 专线架构，面向高频主力场景',
      '参考资料标注全系 1x 流量倍率，流量消耗直观易核算',
      '提供月付、限时年付与不限时流量包多种周期结构（年付/一次性需以官网实时页核验）',
      '支持主流第三方代理客户端订阅导入，覆盖多平台设备',
    ],
    registerUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥22/月',
    monthlyPriceNote: '原价 ¥22/月（8 折码 xk808 折后约 ¥17.6/月）',
    representativeTraffic: '120 GB / 月',
    planTypesAvailable: ['月付', '年付', '一次性'],
    couponCode: 'xk808',
    couponNote: '8 折优惠码 xk808（具体适用套餐与有效期以官网结算页为准）',
    plans: [
      {
        name: '极界·标准套餐',
        cycleType: '月付',
        monthlyPrice: '¥22',
        monthlyTraffic: '120 GB / 月',
        trafficResetRule: '按月重置（具体重置日以官网说明为准）',
        multiplier: '1x',
        benefits: '全线 IPLC 专线、1x 倍率、不限同时在线设备数（参考资料）',
        couponCode: 'xk808',
        couponCondition: '参考资料标注 8 折优惠码，折后约 ¥17.6/月',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '限时年付套餐',
        cycleType: '年付',
        annualPrice: '¥89 或 ¥98 / 年（资料冲突）',
        annualMonthlyEquivalent: '约 ¥7.42 – ¥8.17 / 月（年付折算，非月付价）',
        monthlyTraffic: '45 GB / 月 或以官网实时页为准',
        trafficResetRule: '按月重置（年付周期）',
        multiplier: '1x',
        benefits: '低月均折算轻量年付档位',
        couponCode: 'xk808',
        couponCondition: '是否可叠加优惠码以官网结算页为准',
        dataStatus: 'CONFLICT',
        conflictNote: '参考站1记录为 ¥89/年（流量以官网为准）；参考站2记录为 ¥98/年（45GB/月），需以官方页面实时核实。',
      },
      {
        name: '不限时流量套餐',
        cycleType: '一次性',
        oneTimePrice: '¥168（200GB）或 ¥100（100GB）（资料冲突）',
        oneTimeTraffic: '200 GB 或 100 GB（不限时）',
        trafficResetRule: '一次性购买，不按月清零，用完为止',
        multiplier: '1x',
        benefits: '适合低频查阅资料或作为第二条应急备用线',
        couponCode: 'xk808',
        couponCondition: '以官网实时结算页为准',
        dataStatus: 'CONFLICT',
        conflictNote: '参考站1记录为 ¥168/200GB；参考站2记录为 ¥100/100GB，档位不同，待官方核实。',
      },
    ],
    network: {
      iplc: true,
      iepl: false,
      bgp: false,
      relay: false,
      routeTags: ['IPLC'],
      routeSummary: '全线 IPLC 专线（参考资料）',
      nodeCount: '200+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '台湾', '美国及多地区（以官网节点列表为准）'],
      routeFeatures: '参考资料显示采用全线 IPLC 专线架构，减少公网国际出口拥堵影响。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '1x（参考资料）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料（fanqiangjichang.cc / jichangssr.vip）',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['Shadowsocks', 'Trojan（待官方完整清单核实）'],
      unconfirmedNote: '完整协议列表（含 VLESS / Hysteria 2 支持情况）待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料，建议月付起用）',
      refundPolicy: '待核实（下单前请查阅官网服务条款）',
      deviceLimit: '不限同时在线设备数（参考资料，待官方核实）',
      supportChannel: '官网工单系统（待核实其他渠道）',
      paymentMethods: '以官网实时结算页为准（待核实）',
      announcementChannel: '官网公告栏 / 官方通知渠道',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '参考资料提及兼顾主流流媒体与 AI 服务访问，本站未做独立解锁率实测，请以实际节点表现为准。',
      useCases: ['高频跨境办公与文档协作', '日常 AI 工具与海外研发资料访问', '多设备个人主力使用', '搭配不限时流量包作备用'],
      pros: [
        '参考资料明确标注全线 IPLC 专线与 1x 倍率，规则相对清晰',
        '月付 ¥22 起步（叠码约 ¥17.6），支持月付先试错',
        '不限设备数对同时使用电脑与手机的用户较友好',
      ],
      limits: [
        '不提供免费试用，首次体验需先购入月付档',
        '两份参考资料对限时年付与不限时流量包价格存在差异，需在官网确认最新标价',
        '本站尚未对其进行独立测速与长期在线率实测',
      ],
      prePurchaseNotes: [
        '首次使用建议先选 ¥22/月（120GB）极界·标准套餐，验证本地运营商晚高峰表现。',
        '如需购买限时年付或不限时流量包，请直接在官方注册后的套餐页核对当前实时价格与流量额度。',
        '下单前确认优惠码 xk808 是否在当前结算页生效。',
      ],
      faq: [
        {
          q: '边缘节点 EdgeNova 为什么年付和不限时套餐标注了“资料冲突”？',
          a: '两个参考网站记录的年付价格（¥89/年 vs ¥98/年）与不限时流量包（¥168/200GB vs ¥100/100GB）存在差异。为遵守不擅自选低价的原则，本站同时列出差异并提醒以官方实时页面为准。',
        },
        {
          q: '边缘节点支持 Clash Verge Rev 和 Shadowrocket 吗？',
          a: '参考资料显示其支持主流第三方代理客户端订阅导入，包括 Clash Verge Rev、Mihomo、Shadowrocket 与 sing-box。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'CONFLICT',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
        note: '月付 ¥22/120GB 一致；年付（¥89 vs ¥98）与一次性包（¥168/200GB vs ¥100/100GB）存在冲突，待官方核实。',
      },
      overallStatus: 'CONFLICT',
      conflictSummary: '限时年付价格与不限时流量包档位在两份参考资料中不一致，已标注待官方核实。',
    },
  },

  // =========================================================================
  // 02｜极连云 JiLianYun（第二推荐）
  // =========================================================================
  {
    id: 'jc-02',
    code: 'JC-02',
    rank: 2,
    nameCn: '极连云',
    nameEn: 'JiLianYun',
    aliases: ['极连云机场', 'JilianCloud', 'JiLianYun机场'],
    slug: 'jilianyun',
    logo: '/images/brands/jilianyun.webp',
    logoAlt: '极连云 JiLianYun 品牌Logo',
    recommendationLevel: '第二推荐',
    positioning: 'IPLC + 多站 BGP 中转 · 100GB 至 1TB 完整梯度 · 1x 倍率',
    summary:
      '极连云（JiLianYun）位列机场Max全站第二推荐，公开参考资料显示其采用 IPLC 专线与多站 BGP 中转结合的架构，提供 150+ 节点、全系 1x 流量倍率且不限同时在线设备数。其突出特点在于套餐梯度非常完整，从 100GB/月（¥18）起步，覆盖 200GB、500GB、1TB 月付及 ¥96 限时年付体验档、¥399/600GB 不限时大流量包，并配有优惠码 JLY888，能够覆盖从轻度日常到重度大流量的全区间需求。',
    detailedIntro: [
      '极连云（JiLianYun）在机场Max固定序列中为第二推荐品牌（JC-02）。根据两份参考网站一致整理的公开资料，其网络结构采用全 IPLC 专线配合多站 BGP 中转（部分资料提及最高 2.5Gbps 端口带宽），在节点数量与地区覆盖上主打均衡实用。',
      '与仅有单一月付档位的品牌不同，极连云的月度套餐阶梯覆盖极为完整：基础 100GB（¥18/月）、进阶 200GB（¥32/月）、旗舰 500GB（¥61/月）到尊享 1TB（¥122/月），同时兼顾 ¥96/年（60GB/月）的年付体验档以及 ¥399/600GB 的一次性不限时大包，所有档位均参考标注为 1x 倍率。',
      '需注意本站尚未对极连云开展独立测速或晚高峰丢包实测；参考资料中的长周期折扣（1 年 8 折、2 年 7 折、3 年 6 折）及优惠码 JLY888 适用条件，请以官方结算页面实时展示为准。',
    ],
    highlights: [
      '月度套餐梯度完整（100GB / 200GB / 500GB / 1TB），大中小流量皆有对应档位',
      '参考资料显示 IPLC 专线 + 多站 BGP 中转，1x 倍率且不限同时使用设备数',
      '同时提供 ¥96 限时年付体验套餐与 ¥399/600GB 不限时流量包',
      '¥18/月起步门槛适中，适合先月付验证再决定是否升级大流量档',
    ],
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥18/月',
    monthlyPriceNote: '基础套餐 ¥18/月起（100GB/月），优惠码 JLY888',
    representativeTraffic: '100 GB – 1.0 TB / 月',
    planTypesAvailable: ['月付', '年付', '一次性'],
    couponCode: 'JLY888',
    couponNote: '专享优惠码 JLY888；参考资料提及长周期享 1 年 8 折 / 2 年 7 折 / 3 年 6 折',
    plans: [
      {
        name: '极连云·基础套餐',
        cycleType: '月付',
        monthlyPrice: '¥18',
        annualPrice: '¥172.8（参考站2年付折算）',
        annualMonthlyEquivalent: '¥14.4/月（年付折算）',
        monthlyTraffic: '100 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: 'IPLC + 多站 BGP 中转、1x 倍率、不限设备数（参考资料）',
        couponCode: 'JLY888',
        couponCondition: '以官网实时结算页为准',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '极连云·进阶套餐',
        cycleType: '月付',
        monthlyPrice: '¥32',
        annualPrice: '¥307.2（参考站2）',
        annualMonthlyEquivalent: '¥25.6/月（年付折算）',
        monthlyTraffic: '200 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '主流日常与办公甜点流量档',
        couponCode: 'JLY888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '极连云·旗舰套餐',
        cycleType: '月付',
        monthlyPrice: '¥61',
        annualPrice: '¥585.6（参考站2）',
        annualMonthlyEquivalent: '¥48.8/月（年付折算）',
        monthlyTraffic: '500 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '高频流媒体与多设备大流量档',
        couponCode: 'JLY888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '极连云·尊享套餐',
        cycleType: '月付',
        monthlyPrice: '¥122',
        annualPrice: '¥1171.2（参考站2）',
        annualMonthlyEquivalent: '¥97.6/月（年付折算）',
        monthlyTraffic: '1.0 TB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '1TB 超大月度流量池',
        couponCode: 'JLY888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '限时年付套餐体验',
        cycleType: '年付',
        annualPrice: '¥96',
        annualMonthlyEquivalent: '¥8.0/月（年付折算，非月付价）',
        monthlyTraffic: '60 GB / 月',
        trafficResetRule: '按月重置（年付周期）',
        multiplier: '1x',
        benefits: '轻度年付体验档位',
        couponCode: 'JLY888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '极连云·不限时套餐',
        cycleType: '一次性',
        oneTimePrice: '¥399',
        oneTimeTraffic: '600 GB（不限时）',
        trafficResetRule: '一次性购买，用完为止',
        multiplier: '1x',
        benefits: '600GB 大容量不限时备用/低频流量包',
        couponCode: 'JLY888',
        dataStatus: 'REFERENCE_ONLY',
      },
    ],
    network: {
      iplc: true,
      iepl: false,
      bgp: true,
      relay: true,
      routeTags: ['IPLC', 'BGP', '中转线路'],
      routeSummary: '全 IPLC 专线 + 多站 BGP 中转（参考资料）',
      nodeCount: '150+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '台湾', '美国等主流地区（以官网为准）'],
      routeFeatures: '结合 IPLC 跨境专线与多站 BGP 中转入口，兼顾三网接入适配与大流量承载。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '1x（参考资料）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料（fanqiangjichang.cc / jichangssr.vip）',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['Shadowsocks', 'Trojan（完整协议待官方核实）'],
      unconfirmedNote: 'VLESS / Hysteria 2 支持情况待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（建议先选 ¥18 基础月付验证）',
      refundPolicy: '待核实（请查阅官网条款）',
      deviceLimit: '不限同时在线客户端数量（参考资料，待官方核实）',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '以官网实时结算页为准（待核实）',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站尚未对流媒体与 AI 解锁进行独立实测，购买前可先通过月付档位实测常用服务。',
      useCases: ['从 100GB 到 1TB 弹性扩展的个人或家庭用户', '需要 600GB 大容量不限时备用包的用户', '希望按月付低门槛起步的新手'],
      pros: [
        '两份参考资料的套餐档位与价格高度一致，透明度较高',
        '月付梯度覆盖 100GB 至 1TB，且配有 600GB 不限时大包',
        '全系 1x 倍率便于直接按流量规划预算',
      ],
      limits: [
        '无免费试用，需从 ¥18 月付档起步体验',
        '具体协议全集与晚高峰实测表现待进一步核验',
      ],
      prePurchaseNotes: [
        '建议先购买 ¥18/月（100GB）基础套餐测试本地宽带适配度，再考虑 500GB/1TB 或年付折扣。',
        '不限时 600GB 套餐总价 ¥399，仅建议确认长期使用需求后再入手。',
      ],
      faq: [
        {
          q: '极连云的年付价格和月付价格有什么区别？',
          a: '参考资料显示其基础月付为 ¥18/月，若按年付 8 折折算约 ¥172.8/年（合 ¥14.4/月）。本站严格分开展示实际月付与年付折算价，避免混淆。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
        note: '两份参考网站月付、年付体验与 600GB 不限时标价一致；仍需以官网实时结算页为准。',
      },
      overallStatus: 'REFERENCE_ONLY',
    },
  },

  // =========================================================================
  // 03｜光年梯 Lightyear（第三推荐）
  // =========================================================================
  {
    id: 'jc-03',
    code: 'JC-03',
    rank: 3,
    nameCn: '光年梯',
    nameEn: 'Lightyear',
    aliases: ['光年梯机场', 'Lightyear机场'],
    slug: 'lightyear',
    logo: '/images/brands/lightyear.webp',
    logoAlt: '光年梯 Lightyear 品牌Logo',
    recommendationLevel: '第三推荐',
    positioning: '全程 IPLC 物理专线 · VLESS/Trojan/Hysteria 2 · 可选独享专线',
    summary:
      '光年梯（Lightyear）为机场Max全站第三推荐品牌，公开参考资料显示其主打全程 IPLC 物理专线架构并支持现代化多协议栈（VLESS、Trojan、Hysteria 2），提供 120+ 节点、统一 1x 流量倍率且不限设备数。套餐涵盖 110GB–900GB 四档常规月付（¥18/月起，支持 8 折码 GNT80）、¥89/年限时年付（50GB/月），并额外列出 ¥680/月（500GB/月）独享私人专线选项（以官方实时确认为准）。',
    detailedIntro: [
      '光年梯（Lightyear）在机场Max固定品牌序列中位列第三（JC-03）。参考资料显示其核心技术亮点在于现代协议栈覆盖——同时支持 VLESS、Trojan 与基于 QUIC 的 Hysteria 2，配合全程 IPLC 物理专线架构，在弱网与复杂运营商环境下具备更丰富的协议切换空间。',
      '在套餐结构上，光年梯从 ¥18/月入门版（110GB/月）起步，向上提供 220GB（¥34）、450GB（¥68）与 900GB（¥130）月付档，同时设有 ¥89/年（50GB/月）的轻量年付限时套餐；对于有独立线路隔离需求的用户，参考资料还收录了 ¥680/月（500GB/月）的独享私人专线节点档位。',
      '所有套餐均标注 1x 流量倍率并配合 8 折优惠码 GNT80。需提醒用户，上述数据均整理自参考网站公开资料，本站尚未完成独立测速或独享专线实测核验，购买前请以官方后台实时条款为准。',
    ],
    highlights: [
      '参考资料明确列出 VLESS、Trojan、Hysteria 2 现代协议支持',
      '全程 IPLC 物理专线架构，统一 1x 流量倍率且不限设备数',
      '¥18/月（110GB）入门门槛低，并覆盖 ¥89 轻量年付至独享私人专线全层级',
      '配有 8 折优惠码 GNT80（具体叠加规则以官网结算页为准）',
    ],
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥18/月',
    monthlyPriceNote: '入门版 ¥18/月起（110GB/月），8 折码 GNT80',
    representativeTraffic: '110 GB – 900 GB / 月',
    planTypesAvailable: ['月付', '年付'],
    couponCode: 'GNT80',
    couponNote: '8 折优惠码 GNT80（参考资料提及支持长周期 1年8折/2年7折/3年6折，以官网为准）',
    plans: [
      {
        name: '光年梯 入门版',
        cycleType: '月付',
        monthlyPrice: '¥18',
        annualPrice: '¥172.8（参考站2）',
        annualMonthlyEquivalent: '¥14.4/月（年付折算）',
        monthlyTraffic: '110 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '全程 IPLC 物理专线、VLESS/Trojan/Hysteria 2、1x 倍率（参考资料）',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '光年梯 晋级版',
        cycleType: '月付',
        monthlyPrice: '¥34',
        annualPrice: '¥326.4（参考站2）',
        annualMonthlyEquivalent: '¥27.2/月（年付折算）',
        monthlyTraffic: '220 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '日常办公与中等影音流量档',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '光年梯 专业版',
        cycleType: '月付',
        monthlyPrice: '¥68',
        annualPrice: '¥652.8（参考站2）',
        annualMonthlyEquivalent: '¥54.4/月（年付折算）',
        monthlyTraffic: '450 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '高频办公、4K 流媒体与多设备使用',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '光年梯 至尊版',
        cycleType: '月付',
        monthlyPrice: '¥130',
        annualPrice: '¥1248（参考站2）',
        annualMonthlyEquivalent: '¥104/月（年付折算）',
        monthlyTraffic: '900 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '超大月度流量池',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '年付限时套餐',
        cycleType: '年付',
        annualPrice: '¥89',
        annualMonthlyEquivalent: '约 ¥7.42/月（年付折算，非月付价）',
        monthlyTraffic: '50 GB / 月',
        trafficResetRule: '按月重置（年付周期）',
        multiplier: '1x',
        benefits: '低预算轻度年付选择',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '独享私人专线节点',
        cycleType: '月付',
        monthlyPrice: '¥680',
        monthlyTraffic: '500 GB / 月（独享）',
        trafficResetRule: '按月重置',
        multiplier: '1x',
        benefits: '独享专线节点选项（具体交付方式需向官方确认）',
        couponCode: 'GNT80',
        dataStatus: 'REFERENCE_ONLY',
      },
    ],
    network: {
      iplc: true,
      iepl: false,
      bgp: false,
      relay: false,
      routeTags: ['IPLC'],
      routeSummary: '全程 IPLC 物理专线 + 可选独享专线（参考资料）',
      nodeCount: '120+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '台湾', '美国等主流地区（以官网为准）'],
      routeFeatures: '参考资料主打全程 IPLC 物理专线与现代化多协议支持。',
      dedicatedLineOption: '参考资料列出独享私人专线节点（¥680/月），具体以官方确认为准',
      multiplierSummary: '1x（参考资料）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料（fanqiangjichang.cc / jichangssr.vip）',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['VLESS', 'Trojan', 'Hysteria 2'],
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（建议先选 ¥18 入门版月付验证）',
      refundPolicy: '待核实',
      deviceLimit: '不限同时在线设备数（参考资料，待官方核实）',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '以官网实时结算页为准（待核实）',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站尚未进行独立流媒体与 AI 解锁实测，建议先月付体验。',
      useCases: ['看重 VLESS / Hysteria 2 等新协议支持的用户', '需要 110GB–900GB 灵活月付档位的主力用户', '有潜在独享专线评估需求的高阶用户'],
      pros: [
        '现代协议支持明确（VLESS / Trojan / Hysteria 2），适配 Mihomo 与 sing-box 客户端',
        '全系 1x 倍率且套餐档位透明一致',
        '入门月付 ¥18/110GB 与年付限时 ¥89/年均具较高参考价值',
      ],
      limits: [
        '老旧仅支持传统 SS/SSR 的客户端无法发挥 VLESS/Hysteria 2 优势，需升级 Clash Verge Rev 或 Shadowrocket',
        '独享私人专线服务条款需下单前与官方逐项确认',
      ],
      prePurchaseNotes: [
        '确认客户端内核已升级至 Mihomo（Clash Verge Rev）或 sing-box，以完整支持 VLESS 与 Hysteria 2。',
        '首次体验建议先购买 ¥18/月 入门版验证本地网络兼容性。',
      ],
      faq: [
        {
          q: '光年梯支持 Hysteria 2 需要什么客户端？',
          a: '桌面端推荐使用 Clash Verge Rev（Mihomo 内核）或 sing-box 客户端；iOS 端推荐使用最新版本 Shadowrocket。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
        note: '两份参考资料对四档月付、¥89 限时年付及独享档位标价一致。',
      },
      overallStatus: 'REFERENCE_ONLY',
    },
  },

  // =========================================================================
  // 04｜速界 SpeedWorld
  // =========================================================================
  {
    id: 'jc-04',
    code: 'JC-04',
    rank: 4,
    nameCn: '速界',
    nameEn: 'SpeedWorld',
    aliases: ['速界机场', 'SpeedWorld机场'],
    slug: 'speedworld',
    logo: '/images/brands/speedworld.webp',
    logoAlt: '速界 SpeedWorld 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IEPL 企业级专线 · 全周期公开标价 · 150GB 至 1200GB',
    summary:
      '速界（SpeedWorld）收录于机场Max品牌库第 04 位，参考资料显示其主打 IEPL 企业级专线与跨平台影音/游戏场景优化，拥有 160+ 节点。速界的显著特征是月付、季付、半年付、年付四个周期的价格公开较为完整，从极速版 150GB/月（¥25/月，季付 ¥71，半年付 ¥135，年付 ¥255）一直延伸至跃迁版 1200GB/月（¥200/月），并配有优惠码 sujie888。流量倍率在参考资料中标注“以官网为准”。',
    detailedIntro: [
      '速界（SpeedWorld，JC-04）在公开参考资料中定位于 IEPL 企业级专线服务商，面向对多周期灵活订阅以及中高流量档位（150GB 起步、最高 1200GB/月）有明确需求的用户。',
      '两份参考网站均完整收录了速界的极速版、超速版、光速版与跃迁版四档方案，且清晰列出了月付、季付、半年付及年付对应标价，方便用户直接对比不同周期的费用差异。',
      '需要注意的是，速界的节点流量倍率在参考资料中未标明固定值（标注“以官网为准”），且具体协议清单与设备并发限制尚未经官方直接核验，建议购买前在官网套餐详情页确认倍率规则。',
    ],
    highlights: [
      '参考资料显示采用 IEPL 企业级专线，覆盖 160+ 节点',
      '月付、季付、半年付、年付四周期价格公开完整，最高支持 1200GB/月',
      '支持 Windows、macOS、移动端等主流设备客户端接入',
      '提供优惠码 sujie888（具体折扣比例以官网结算页为准）',
    ],
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥25/月',
    monthlyPriceNote: '极速版 ¥25/月起（150GB/月），优惠码 sujie888',
    representativeTraffic: '150 GB – 1200 GB / 月',
    planTypesAvailable: ['月付', '季付', '半年付', '年付'],
    couponCode: 'sujie888',
    couponNote: '专享优惠码 sujie888（具体折扣比例以官网实时结算页为准）',
    plans: [
      {
        name: '极速版',
        cycleType: '月付',
        monthlyPrice: '¥25',
        quarterlyPrice: '¥71',
        semiAnnualPrice: '¥135',
        annualPrice: '¥255',
        annualMonthlyEquivalent: '约 ¥21.25/月（年付折算）',
        monthlyTraffic: '150 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: 'IEPL 企业级专线，四周期可选（参考资料）',
        couponCode: 'sujie888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '超速版',
        cycleType: '月付',
        monthlyPrice: '¥50',
        quarterlyPrice: '¥142',
        semiAnnualPrice: '¥270',
        annualPrice: '¥510',
        annualMonthlyEquivalent: '¥42.5/月（年付折算）',
        monthlyTraffic: '300 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '300GB 中高流量档',
        couponCode: 'sujie888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '光速版',
        cycleType: '月付',
        monthlyPrice: '¥100',
        quarterlyPrice: '¥285',
        semiAnnualPrice: '¥540',
        annualPrice: '¥1020',
        annualMonthlyEquivalent: '¥85/月（年付折算）',
        monthlyTraffic: '600 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '600GB 大流量档',
        couponCode: 'sujie888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '跃迁版',
        cycleType: '月付',
        monthlyPrice: '¥200',
        quarterlyPrice: '¥570',
        annualPrice: '¥2040',
        annualMonthlyEquivalent: '¥170/月（年付折算）',
        monthlyTraffic: '1200 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '1200GB 超大月度流量档',
        couponCode: 'sujie888',
        dataStatus: 'REFERENCE_ONLY',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IEPL'],
      routeSummary: 'IEPL 企业级专线（参考资料）',
      nodeCount: '160+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '台湾', '美国等主流地区（以官网为准）'],
      routeFeatures: '参考资料定位 IEPL 企业级专线，侧重跨区影音与低丢包场景。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '以官网为准（待核实）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '参考资料未完整列出具体协议栈，购买前请在官网确认',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '参考资料线索，协议细节待核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '以官网实时结算页为准（待核实）',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '参考资料提及影音与主机/游戏跨服优化，本站未做独立实测。',
      useCases: ['需要季付/半年付/年付灵活周期的用户', '150GB–1200GB 中大流量 IEPL 专线需求'],
      pros: [
        '月/季/半年/年四周期价格透明度较高',
        '150GB 至 1200GB 档位跨度完整',
      ],
      limits: [
        '节点倍率与具体协议清单在参考资料中尚未明确，需在官网确认',
        '月付起步 ¥25，高于部分基础入门档',
      ],
      prePurchaseNotes: [
        '下单前在官网确认常用节点的流量倍率与同时在线设备数限制。',
        '首次使用建议先买 ¥25 极速版月付，而非直接购买半年付或年付。',
      ],
      faq: [
        {
          q: '速界的极速版年付 ¥255 是否等于月付价？',
          a: '不是。速界极速版实际月付价格为 ¥25/月，¥255 为一次性支付一年的年付总价（折算约 ¥21.25/月）。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'REFERENCE_ONLY',
    },
  },

  // =========================================================================
  // 05｜快狸 KuaiLi
  // =========================================================================
  {
    id: 'jc-05',
    code: 'JC-05',
    rank: 5,
    nameCn: '快狸',
    nameEn: 'KuaiLi',
    aliases: ['快狸机场', 'KuaiLi机场'],
    slug: 'kuaili',
    logo: '/images/brands/kuaili.webp',
    logoAlt: '快狸 KuaiLi 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'BGP 三网优化中转 + 专线备份 · ¥15 低门槛月付',
    summary:
      '快狸（KuaiLi）位列机场Max品牌库第 05 位，参考资料显示其采用 BGP 三网优化中转搭配专线备份架构，提供 140+ 节点且不限同时在线设备数。其核心特点是极低的月付试错门槛——月猩小包 50GB 仅 ¥15/月，另设 100GB（¥22）、250GB（¥35）与 500GB（¥95）三档月付，并配有优惠码 kl888，适合预算敏感的新手或轻度日常用户按月起步。',
    detailedIntro: [
      '快狸（KuaiLi，JC-05）面向预算控制型用户与首次尝试机场服务的新手群体。公开参考资料显示其线路采用 BGP 三网优化中转并辅以专线备份，兼顾电信、联通、移动三大运营商的常规接入体验。',
      '在月付梯度上，快狸提供了 50GB（¥15/月）、100GB（¥22/月）、250GB（¥35/月）与 500GB（¥95/月）四个清晰档位，且参考资料标注不限同时在线设备数。对于只想先花十几元验证基础流程与本地网络环境的用户而言，¥15 月付小包具备较低的试错门槛。',
      '由于参考资料未列出节点固定倍率与详细协议清单，购买前请务必在官网确认各节点倍率与是否包含晚高峰专线分流。',
    ],
    highlights: [
      '¥15/月（50GB）低门槛真实月付，适合新手低成本试错',
      'BGP 三网优化中转 + 专线备份架构（参考资料）',
      '提供 50GB / 100GB / 250GB / 500GB 四档清晰月付方案',
      '参考资料标注不限同时在线设备数，配有优惠码 kl888',
    ],
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥15/月',
    monthlyPriceNote: '月猩小包 ¥15/月起（50GB/月），优惠码 kl888',
    representativeTraffic: '50 GB – 500 GB / 月',
    planTypesAvailable: ['月付'],
    couponCode: 'kl888',
    couponNote: '专享优惠码 kl888（具体折扣比例以官网结算页为准）',
    plans: [
      {
        name: '月猩小包',
        cycleType: '月付',
        monthlyPrice: '¥15',
        monthlyTraffic: '50 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '低门槛入门月付，适合轻度浏览与试错',
        couponCode: 'kl888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '小狸基础版',
        cycleType: '月付',
        monthlyPrice: '¥22',
        monthlyTraffic: '100 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '常规日常 100GB 档位',
        couponCode: 'kl888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '灵狸标准版',
        cycleType: '月付',
        monthlyPrice: '¥35',
        monthlyTraffic: '250 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '250GB 主力中流量档',
        couponCode: 'kl888',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '夜狸强化版',
        cycleType: '月付',
        monthlyPrice: '¥95',
        monthlyTraffic: '500 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '500GB 较高流量月付档',
        couponCode: 'kl888',
        dataStatus: 'REFERENCE_ONLY',
      },
    ],
    network: {
      iplc: false,
      iepl: false,
      bgp: true,
      relay: true,
      routeTags: ['BGP', '中转线路'],
      routeSummary: 'BGP 三网优化中转 + 专线备份（参考资料）',
      nodeCount: '140+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '美国等主流地区（以官网为准）'],
      routeFeatures: 'BGP 三网优化中转结合专线备份，侧重日常通用接入。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '以官网为准（待核实）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '协议支持清单待官方页面核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（¥15 月付低门槛起步）',
      refundPolicy: '待核实',
      deviceLimit: '不限同时在线设备数（参考资料，待官方核实）',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '以官网实时结算页为准（待核实）',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站尚未进行独立解锁与晚高峰测速，建议先用 ¥15 档位实测。',
      useCases: ['首次接触代理客户端的新手试错', '每月 50GB–250GB 轻中度日常浏览', '多设备共用低预算需求'],
      pros: [
        '¥15 真实月付门槛低，试错压力小',
        '参考资料标注不限同时在线设备数',
      ],
      limits: [
        '中转为主架构在晚高峰的表现可能受本地运营商路由影响',
        '节点倍率与协议全集待官方核实',
      ],
      prePurchaseNotes: [
        '首次购入建议选 ¥15 月猩小包或 ¥22 小狸基础版，先核实节点倍率与晚高峰速度。',
      ],
      faq: [
        {
          q: '快狸适合作为新手第一个机场吗？',
          a: '由于提供 ¥15/月（50GB）的真实月付入门档，试错成本较低，适合新手熟悉订阅导入与规则分流；若对晚高峰低抖动要求极高，可与前三位 IPLC 专线品牌横向对比。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'REFERENCE_ONLY',
    },
  },

  // =========================================================================
  // 06｜可信云 Kosing Cloud
  // =========================================================================
  {
    id: 'jc-06',
    code: 'JC-06',
    rank: 6,
    nameCn: '可信云',
    nameEn: 'Kosing Cloud',
    aliases: ['可信云机场', 'Kosing', 'Kosing Cloud机场'],
    slug: 'kosing-cloud',
    logo: '/images/brands/kosing-cloud.webp',
    logoAlt: '可信云 Kosing Cloud 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IEPL 专线 · VLESS/Trojan 现代协议 · ¥15 轻量月付起步',
    summary:
      '可信云（Kosing Cloud）收录于机场Max品牌库第 06 位，公开参考资料显示其采用 IEPL 专线架构并支持 VLESS 与 Trojan 现代加密协议，拥有 110+ 节点。套餐从 ¥15/月小流量包（60GB/月，对应年付 ¥96）起步，另设 150GB（¥25）、300GB（¥50）与 600GB（¥100）月付档，配有 8 折优惠码 kxy80。参考资料提及隐私与无日志取向，但相关承诺与支付细节仍须以官方原文核实为准。',
    detailedIntro: [
      '可信云（Kosing Cloud，JC-06）在参考资料中被归类为注重现代协议与加密通信的 IEPL 专线品牌，公开支持 VLESS 与 Trojan 协议，覆盖 110+ 节点。',
      '价格结构上，可信云兼顾轻量化与中高流量需求：月付小流量包 ¥15/月（60GB/月），同档年付 ¥96/年（折算约 ¥8/月）；常规主力档位则提供 150GB（¥25）、300GB（¥50）与 600GB（¥100）月付，并附带 8 折码 kxy80。',
      '需要特别说明的是，参考网站提及了无日志记录与匿名支付等隐私相关描述，按照机场Max真实性规范，任何涉及无日志、匿名支付及退款规则的敏感服务承诺，均须用户在官方服务条款与隐私政策原文中亲自核实，本站不将其直接表述为已验证官方保证。',
    ],
    highlights: [
      'IEPL 专线架构，参考资料明确支持 VLESS 与 Trojan 协议',
      '¥15/月（60GB）起步与 ¥96/年轻量档门槛清晰，向上覆盖至 600GB/月',
      '提供 8 折优惠码 kxy80（具体适用档位以官网结算页为准）',
    ],
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥15/月',
    monthlyPriceNote: '月付小流量包 ¥15/月起（60GB/月），8 折码 kxy80',
    representativeTraffic: '60 GB – 600 GB / 月',
    planTypesAvailable: ['月付', '年付'],
    couponCode: 'kxy80',
    couponNote: '8 折优惠码 kxy80（下单前请核对适用套餐档位）',
    plans: [
      {
        name: '月付小流量包',
        cycleType: '月付',
        monthlyPrice: '¥15',
        annualPrice: '¥96',
        annualMonthlyEquivalent: '¥8.0/月（年付折算，非月付价）',
        monthlyTraffic: '60 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '轻度浏览与入门试用档位',
        couponCode: 'kxy80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '基础版',
        cycleType: '月付',
        monthlyPrice: '¥25',
        monthlyTraffic: '150 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: 'IEPL 专线 150GB 常规主力档',
        couponCode: 'kxy80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '标准版',
        cycleType: '月付',
        monthlyPrice: '¥50',
        monthlyTraffic: '300 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '300GB 中高流量月付档',
        couponCode: 'kxy80',
        dataStatus: 'REFERENCE_ONLY',
      },
      {
        name: '专业版',
        cycleType: '月付',
        monthlyPrice: '¥100',
        monthlyTraffic: '600 GB / 月',
        trafficResetRule: '按月重置',
        multiplier: '以官网为准（待核实）',
        benefits: '600GB 大流量月付档',
        couponCode: 'kxy80',
        dataStatus: 'REFERENCE_ONLY',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IEPL'],
      routeSummary: 'IEPL 专线（参考资料）',
      nodeCount: '110+ 节点（参考资料，待官方核实）',
      nodeRegions: ['香港', '日本', '新加坡', '美国等主流地区（以官网为准）'],
      routeFeatures: 'IEPL 专线传输结合现代加密协议。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '以官网为准（待核实）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['VLESS', 'Trojan'],
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实（请查阅官网原文条款）',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '参考资料提及支持多种支付方式，是否含匿名支付以官网实时页核实为准',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站尚未进行独立流媒体与 AI 解锁实测。',
      useCases: ['偏好 VLESS / Trojan 现代协议的用户', '60GB 轻量月付或 150GB–600GB IEPL 专线用户'],
      pros: [
        '明确支持 VLESS 与 Trojan 协议',
        '¥15 月付小流量包与 ¥96 年付档入门灵活',
      ],
      limits: [
        '无日志、匿名支付及退款规则等敏感条款须以官方原文核实，本站不做推断背书',
        '节点倍率与设备并发上限待官方核实',
      ],
      prePurchaseNotes: [
        '下单前请先查阅官网隐私政策、支付方式与退款说明原文。',
        '确认客户端支持 VLESS / Trojan 后再导入订阅。',
      ],
      faq: [
        {
          q: '可信云的无日志和匿名支付是否已由本站核验？',
          a: '尚未取得官方原文核验。参考网站提及相关特点，但按照本站规范，涉及隐私与支付的承诺请务必以官网最新条款为准。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'REFERENCE_ONLY',
    },
  },

  // =========================================================================
  // 07｜云界线 YunJieXian
  // =========================================================================
  {
    id: 'jc-07',
    code: 'JC-07',
    rank: 7,
    nameCn: '云界线',
    nameEn: 'YunJieXian',
    aliases: ['云界线机场', 'YunJieXian机场'],
    slug: 'yunjiexian',
    logo: '/images/brands/yunjiexian.webp',
    logoAlt: '云界线 YunJieXian 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IEPL 基础专线 · Shadowsocks / Trojan · 轻量日常与备用',
    summary:
      '云界线（YunJieXian）收录于机场Max品牌库第 07 位，参考资料显示其采用 IEPL 基础专线与 120+ 节点，支持 Shadowsocks 与 Trojan 协议。月付起步原价 ¥22/月，参考资料附带 7 折优惠码 yjx888（折后约 ¥15.40/月起）。目前具体月度流量额度、更高阶套餐档位及节点倍率在参考资料中尚未完整公开，标注为待核实，适合关注轻量日常或备用专线并在官网实时查验档位的用户。',
    detailedIntro: [
      '云界线（YunJieXian，JC-07）在参考资料中定位为轻量日常浏览与第二条备用专线选择，采用 IEPL 基础专线传输，节点规模参考标注为 120+，协议涵盖常见且兼容性广泛的 Shadowsocks 与 Trojan。',
      '价格方面，两份参考资料均记录其基础月付原价为 ¥22/月，配合 7 折优惠码 yjx888 折后约 ¥15.40/月起。由于具体月度流量额度、季付/年付方案及节点倍率尚未在公开参考页完整披露，本站严格将其标为“待核实”，不作猜测填充。',
    ],
    highlights: [
      'IEPL 基础专线，支持兼容性广泛的 Shadowsocks / Trojan 协议',
      '月付原价 ¥22/月起，7 折码 yjx888 折后约 ¥15.40/月起（参考资料）',
      '适合作为轻量日常或主力之外的备用线路评估对象',
    ],
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥22/月',
    monthlyPriceNote: '原价 ¥22/月（7 折码 yjx888 折后约 ¥15.40/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'yjx888',
    couponNote: '参考资料标注 7 折优惠码 yjx888（折后约 ¥15.40/月起，以官网为准）',
    plans: [
      {
        name: 'IEPL 基础方案',
        cycleType: '月付',
        monthlyPrice: '¥22（原价；7 折码约 ¥15.40）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: 'IEPL 基础专线、Shadowsocks / Trojan 协议（参考资料）',
        couponCode: 'yjx888',
        couponCondition: '7 折优惠码，具体适用范围以官网为准',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IEPL'],
      routeSummary: 'IEPL 基础专线（参考资料）',
      nodeCount: '120+ 节点（参考资料，待官方核实）',
      nodeRegions: ['主流热门地区（完整列表待官方核实）'],
      routeFeatures: 'IEPL 基础专线架构，定位轻量日常与备用。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['Shadowsocks', 'Trojan'],
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: '参考网站公开资料',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立实测，请以官方实时说明与月付体验为准。',
      useCases: ['轻度网页浏览与日常资料查阅', '作为主力之外的 IEPL 备用订阅'],
      pros: [
        'Shadowsocks / Trojan 协议对几乎所有主流客户端兼容度高',
        '原价与 7 折优惠码信息清晰分开标注',
      ],
      limits: [
        '月度流量额度、节点倍率与完整档位列表待官方核实',
      ],
      prePurchaseNotes: [
        '注册进入官网后，先核对各套餐实际包含的月度 GB 数与节点倍率，再决定下单。',
      ],
      faq: [
        {
          q: '云界线为什么流量栏显示“待核实”？',
          a: '公开参考资料仅记录了起步原价 ¥22/月与 7 折码，未列出具体月度 GB 数值。为避免编造数据，本站如实标注待核实。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
        note: '起步月付原价 ¥22 与 7 折码 yjx888 一致，具体流量档位待官网核实。',
      },
      overallStatus: 'PENDING',
    },
  },

  // =========================================================================
  // 08｜大佬云 DaLaoYun
  // =========================================================================
  {
    id: 'jc-08',
    code: 'JC-08',
    rank: 8,
    nameCn: '大佬云',
    nameEn: 'DaLaoYun',
    aliases: ['大佬云机场', 'DaLaoYun机场'],
    slug: 'dalaoyun',
    logo: '/images/brands/dalaoyun.webp',
    logoAlt: '大佬云 DaLaoYun 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: '多线 IEPL + 多地 BGP 节点 · 180+ 节点 · 多终端共享取向',
    summary:
      '大佬云（DaLaoYun）收录于机场Max品牌库第 08 位，参考资料显示其采用多线 IEPL 专线与多地 BGP 节点融合架构，提供 180+ 全球节点，面向家庭与多终端同时在线共享场景。月付起步原价 ¥23/月，参考资料提供 7 折优惠码 dly88（折后约 ¥16.10/月起）。具体流量档位、协议完整清单与倍率规则尚未公开完整，标注待核实。',
    detailedIntro: [
      '大佬云（DaLaoYun，JC-08）在参考资料中的主要特点是较丰富的节点数量（180+ 节点）以及“多线 IEPL + 多地 BGP”的混合线路思路，旨在满足家庭多设备或跨平台多终端同时在线的日常需求。',
      '起步月付原价记录为 ¥23/月，配合 7 折优惠码 dly88 折后约 ¥16.10/月起。由于具体月度流量额度、详细协议栈及设备数上限条款尚未在公开参考页完整列出，下单前建议在官方页面核对各档位细则。',
    ],
    highlights: [
      '参考资料标注多线 IEPL 专线 + 多地 BGP 节点融合，节点数 180+',
      '定位兼顾家庭与多终端同时在线共享场景',
      '月付原价 ¥23/月起，7 折码 dly88 折后约 ¥16.10/月起（参考资料）',
    ],
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥23/月',
    monthlyPriceNote: '原价 ¥23/月（7 折码 dly88 折后约 ¥16.10/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'dly88',
    couponNote: '参考资料标注 7 折优惠码 dly88（折后约 ¥16.10/月起，以官网为准）',
    plans: [
      {
        name: '多线 IEPL 起步档',
        cycleType: '月付',
        monthlyPrice: '¥23（原价；7 折码约 ¥16.10）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: '多线 IEPL + 多地 BGP、180+ 节点、多设备共享取向（参考资料）',
        couponCode: 'dly88',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: true,
      relay: true,
      routeTags: ['IEPL', 'BGP', '中转线路'],
      routeSummary: '多线 IEPL 专线 + 多地 BGP 节点（参考资料）',
      nodeCount: '180+ 节点（参考资料，待官方核实）',
      nodeRegions: ['全球多地区（完整清单待官方核实）'],
      routeFeatures: '多线 IEPL 融合多地 BGP 节点，提升多终端并发覆盖能力。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '协议支持清单待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '支持多终端共享（具体上限待官方核实）',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立实测，请先月付验证常用地区节点。',
      useCases: ['家庭多设备日常上网', '需要 180+ 多地区节点覆盖的常规用户'],
      pros: [
        'IEPL + BGP 融合架构且节点数量参考标称较充裕',
        '提供明确原价与 7 折优惠码参考',
      ],
      limits: [
        '具体月度流量额度、协议全集与设备数上限待官方核实',
      ],
      prePurchaseNotes: [
        '家庭多设备使用前，请先在官网核实同时在线 IP 数或设备数限制政策。',
      ],
      faq: [
        {
          q: '大佬云是否支持多台手机和电脑同时使用？',
          a: '参考资料显示其面向家庭与多终端共享场景，但具体同时在线设备数上限仍建议在官网套餐说明中核对。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'PENDING',
    },
  },

  // =========================================================================
  // 09｜环球梯 HuanQiuTi
  // =========================================================================
  {
    id: 'jc-09',
    code: 'JC-09',
    rank: 9,
    nameCn: '环球梯',
    nameEn: 'HuanQiuTi',
    aliases: ['环球梯机场', 'HuanQiuTi机场'],
    slug: 'huanqiuti',
    logo: '/images/brands/huanqiuti.webp',
    logoAlt: '环球梯 HuanQiuTi 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'BGP 中转 + IEPL 专线 · 100+ 主流地区节点 · 新手轻办公',
    summary:
      '环球梯（HuanQiuTi）收录于机场Max品牌库第 09 位，参考资料显示其采用 BGP 中转结合 IEPL 专线架构，覆盖 100+ 主流热门地区节点，定位偏向配置简单、适合首次尝试与轻办公场景。月付起步原价 ¥22/月，配有 7 折优惠码 HQ66（折后约 ¥15.40/月起）。详细月流量额度、倍率及完整协议清单待官方页面核实。',
    detailedIntro: [
      '环球梯（HuanQiuTi，JC-09）面向注重上手门槛低、日常轻办公及主流地区节点覆盖的用户。公开参考资料显示其结合了 BGP 中转与 IEPL 专线线路，节点数量约 100+，聚焦常见热门地区。',
      '起步月付原价为 ¥22/月，配合 7 折优惠码 HQ66 折后约 ¥15.40/月起。本站暂未获取其完整的多档流量列表与节点倍率细则，已如实标注待核实。',
    ],
    highlights: [
      'BGP 中转 + IEPL 专线组合架构（参考资料）',
      '聚焦 100+ 主流热门地区节点，上手逻辑简洁',
      '月付原价 ¥22/月起，7 折码 HQ66 折后约 ¥15.40/月起（参考资料）',
    ],
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥22/月',
    monthlyPriceNote: '原价 ¥22/月（7 折码 HQ66 折后约 ¥15.40/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'HQ66',
    couponNote: '参考资料标注 7 折优惠码 HQ66（折后约 ¥15.40/月起，以官网为准）',
    plans: [
      {
        name: 'BGP+IEPL 入门档',
        cycleType: '月付',
        monthlyPrice: '¥22（原价；7 折码约 ¥15.40）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: 'BGP 中转 + IEPL 专线、100+ 主流地区节点（参考资料）',
        couponCode: 'HQ66',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: true,
      relay: true,
      routeTags: ['BGP', 'IEPL', '中转线路'],
      routeSummary: 'BGP 中转 + IEPL 专线（参考资料）',
      nodeCount: '100+ 节点（参考资料，待官方核实）',
      nodeRegions: ['主流热门地区（完整列表待官方核实）'],
      routeFeatures: 'BGP 中转与 IEPL 专线结合，定位日常轻办公。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '具体协议列表待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立实测，请先通过月付档位自行验证。',
      useCases: ['首次接触代理订阅的轻办公用户', '对主流香港/日本/新加坡/美国节点有基础需求的用户'],
      pros: [
        'BGP 中转 + IEPL 专线搭配，兼顾通用性与入门门槛',
        '原价与 7 折优惠码清晰呈现',
      ],
      limits: [
        '具体月度流量额度、节点倍率与协议全集待官方核实',
      ],
      prePurchaseNotes: [
        '下单前在官网确认实际流量额度、倍率规则及客户端订阅链接格式。',
      ],
      faq: [
        {
          q: '环球梯支持哪些客户端？',
          a: '参考资料指向主流第三方客户端（如 Clash Verge Rev、Mihomo、Shadowrocket、sing-box），具体一键导入方式以官网后台为准。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'PENDING',
    },
  },

  // =========================================================================
  // 10｜闪电鼠 ShanDianShu
  // =========================================================================
  {
    id: 'jc-10',
    code: 'JC-10',
    rank: 10,
    nameCn: '闪电鼠',
    nameEn: 'ShanDianShu',
    aliases: ['闪电鼠机场', 'ShanDianShu机场'],
    slug: 'shandianshu',
    logo: '/images/brands/shandianshu.webp',
    logoAlt: '闪电鼠 ShanDianShu 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IEPL 双入口冗余专线 · 110+ 节点 · 办公与流媒体冗余',
    summary:
      '闪电鼠（ShanDianShu）收录于机场Max品牌库第 10 位，参考资料显示其主打 IEPL 双入口冗余专线架构，旨在降低单一入口波动对日常办公与高清流媒体的影响，覆盖 110+ 节点。月付起步原价 ¥22/月，配有 7 折优惠码 sd88（折后约 ¥15.40/月起）。详细流量档位、倍率及协议清单待官方页面进一步核实。',
    detailedIntro: [
      '闪电鼠（ShanDianShu，JC-10）在参考资料中的差异化卖点为“IEPL 双入口冗余专线”。在跨境网络使用中，单入口维护或拥堵是常见中断诱因，双入口容灾设计有助于提升日常切换的灵活性。',
      '价格方面，起步月付原价为 ¥22/月，使用 7 折优惠码 sd88 后约 ¥15.40/月起。由于具体月度 GB 额度、协议列表与倍率说明尚未完整披露，本站标注为待核实，建议下单前在官网确认详细套餐规格。',
    ],
    highlights: [
      '参考资料主打 IEPL 双入口冗余架构，注重线路容灾切换',
      '覆盖 110+ 节点，月付原价 ¥22/月起（7 折码 sd88 折后约 ¥15.40/月起）',
      '适合关注入口冗余并在月付期实测切换体验的用户',
    ],
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥22/月',
    monthlyPriceNote: '原价 ¥22/月（7 折码 sd88 折后约 ¥15.40/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'sd88',
    couponNote: '参考资料标注 7 折优惠码 sd88（折后约 ¥15.40/月起，以官网为准）',
    plans: [
      {
        name: 'IEPL 双入口主线档',
        cycleType: '月付',
        monthlyPrice: '¥22（原价；7 折码约 ¥15.40）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: 'IEPL 双入口冗余专线、110+ 节点（参考资料）',
        couponCode: 'sd88',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IEPL'],
      routeSummary: 'IEPL 双入口冗余专线（参考资料）',
      nodeCount: '110+ 节点（参考资料，待官方核实）',
      nodeRegions: ['主流热门地区（完整清单待官方核实）'],
      routeFeatures: '双入口冗余 IEPL 架构，降低单点波动影响。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '具体协议列表待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立实测，建议月付期测试双入口切换表现。',
      useCases: ['看重双入口线路冗余的日常办公用户', '主流地区日常浏览与影音需求'],
      pros: [
        '双入口冗余思路清晰，有助于应对单一入口波动',
        '原价与 7 折优惠码清晰标注',
      ],
      limits: [
        '具体月度流量额度、节点倍率与协议全集待官方核实',
      ],
      prePurchaseNotes: [
        '下单前在官网确认双入口节点分布、实际月度流量及倍率。',
      ],
      faq: [
        {
          q: '什么是 IEPL 双入口冗余？',
          a: '指在国内侧提供两条及以上不同机房或运营商入口进入专线，当某一条入口临时维护或波动时可手动切换至另一入口。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'PENDING',
    },
  },

  // =========================================================================
  // 11｜榴莲云 LiuLianYun
  // =========================================================================
  {
    id: 'jc-11',
    code: 'JC-11',
    rank: 11,
    nameCn: '榴莲云',
    nameEn: 'LiuLianYun',
    aliases: ['榴莲云机场', 'LiuLianYun机场'],
    slug: 'liulianyun',
    logo: '/images/brands/liulianyun.webp',
    logoAlt: '榴莲云 LiuLianYun 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IPLC / IEPL 组合专线 · 120+ 节点 · 地区分布均衡',
    summary:
      '榴莲云（LiuLianYun）收录于机场Max品牌库第 11 位，参考资料显示其采用 IPLC 与 IEPL 组合专线架构，覆盖 120+ 节点，地区分布相对均衡，兼顾日常浏览与高清流媒体需求。月付起步原价 ¥24/月，配有 7 折优惠码 ll88（折后约 ¥16.80/月起）。需特别留意其当前提供的官方注册入口使用 HTTP 协议，请访问时注意浏览器地址栏提示。',
    detailedIntro: [
      '榴莲云（LiuLianYun，JC-11）在参考资料中主打 IPLC 与 IEPL 组合专线，提供 120+ 节点，注重热门与常规地区的均衡布局，适合日常影音与网页浏览。',
      '价格方面，基础月付原价为 ¥24/月，参考资料附带 7 折优惠码 ll88（折后约 ¥16.80/月起）。具体流量档位、倍率及完整协议列表尚未公开，标注为待核实。另外，其当前提供的注册地址为 HTTP 协议，本站按原样保留不做擅自改动，提醒用户在浏览器访问时留意安全提示。',
    ],
    highlights: [
      '参考资料标注 IPLC / IEPL 组合专线，覆盖 120+ 均衡地区节点',
      '月付原价 ¥24/月起，7 折码 ll88 折后约 ¥16.80/月起（参考资料）',
      '原样保留官方提供的 HTTP 注册入口并作出明确提示',
    ],
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥24/月',
    monthlyPriceNote: '原价 ¥24/月（7 折码 ll88 折后约 ¥16.80/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'll88',
    couponNote: '参考资料标注 7 折优惠码 ll88（折后约 ¥16.80/月起，以官网为准）',
    plans: [
      {
        name: 'IPLC/IEPL 组合档',
        cycleType: '月付',
        monthlyPrice: '¥24（原价；7 折码约 ¥16.80）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: 'IPLC / IEPL 组合专线、120+ 节点（参考资料）',
        couponCode: 'll88',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: true,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IPLC', 'IEPL'],
      routeSummary: 'IPLC / IEPL 组合专线（参考资料）',
      nodeCount: '120+ 节点（参考资料，待官方核实）',
      nodeRegions: ['主流均衡地区（完整清单待官方核实）'],
      routeFeatures: 'IPLC 与 IEPL 组合专线配置。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '具体协议列表待官方核实',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立流媒体与 AI 解锁实测。',
      useCases: ['需要 IPLC / IEPL 组合专线体验的日常浏览与影音用户'],
      pros: [
        '同时结合 IPLC 与 IEPL 专线思路，节点分布参考标称较均衡',
        '原价与 7 折码标注清晰',
      ],
      limits: [
        '当前官方注册入口为 HTTP 协议，请留意浏览器安全提示并勿复用重要密码',
        '具体月度流量额度、节点倍率与协议全集待官方核实',
      ],
      prePurchaseNotes: [
        '注册链接使用 HTTP 协议，建议注册时使用独立邮箱与独立密码。',
        '下单前在官网确认实际月度流量与各节点倍率。',
      ],
      faq: [
        {
          q: '为什么榴莲云的注册链接是 HTTP 而不是 HTTPS？',
          a: '本站严格保留原始提供的注册地址（http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v），未经验证不擅自更改协议头；访问时请留意浏览器提示并使用独立账号密码。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'PENDING',
    },
  },

  // =========================================================================
  // 12｜神行加速 ShenXing
  // =========================================================================
  {
    id: 'jc-12',
    code: 'JC-12',
    rank: 12,
    nameCn: '神行加速',
    nameEn: 'ShenXing',
    aliases: ['神行加速机场', '神行机场', 'ShenXing机场'],
    slug: 'shenxing',
    logo: '/images/brands/shenxing.webp',
    logoAlt: '神行加速 ShenXing 品牌Logo',
    recommendationLevel: '品牌收录',
    positioning: 'IEPL 智能选路专线 · 100+ 节点 · 移动端网络切换优化',
    summary:
      '神行加速（ShenXing）收录于机场Max品牌库第 12 位，参考资料显示其采用 IEPL 智能选路专线架构，特别侧重移动端 5G/4G 蜂窝网络与 Wi-Fi 频繁切换时的连接体验，覆盖 100+ 主流节点。月付起步原价 ¥23/月，配有 7 折优惠码 sx0077（折后约 ¥16.10/月起）。详细流量档位、倍率及协议清单待官方页面进一步核实。',
    detailedIntro: [
      '神行加速（ShenXing，JC-12）在参考资料中主要面向以手机与平板等移动设备为主力终端的用户，采用 IEPL 智能选路专线并覆盖 100+ 主流节点，强调通勤或外出时蜂窝网络与 Wi-Fi 切换过程中的连接恢复表现。',
      '月付起步原价记录为 ¥23/月，配合 7 折优惠码 sx0077 折后约 ¥16.10/月起。具体月度 GB 额度、协议栈详情与倍率规则尚未公开完整，已标注待核实，建议手机端用户先按月付验证实际切换体验。',
    ],
    highlights: [
      '参考资料主打 IEPL 智能选路专线与移动端网络切换优化',
      '覆盖 100+ 主流节点，适配手机端常见代理客户端',
      '月付原价 ¥23/月起，7 折码 sx0077 折后约 ¥16.10/月起（参考资料）',
    ],
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    updatedAt: VERIFIED_DATE,
    monthlyStartingPrice: '¥23/月',
    monthlyPriceNote: '原价 ¥23/月（7 折码 sx0077 折后约 ¥16.10/月起）',
    representativeTraffic: '待核实（以官网实时档位为准）',
    planTypesAvailable: ['月付'],
    couponCode: 'sx0077',
    couponNote: '参考资料标注 7 折优惠码 sx0077（折后约 ¥16.10/月起，以官网为准）',
    plans: [
      {
        name: 'IEPL 智能选路档',
        cycleType: '月付',
        monthlyPrice: '¥23（原价；7 折码约 ¥16.10）',
        monthlyTraffic: '待核实（以官网实时档位为准）',
        trafficResetRule: '待核实',
        multiplier: '待核实（以官网为准）',
        benefits: 'IEPL 智能选路专线、100+ 节点、移动端切换优化（参考资料）',
        couponCode: 'sx0077',
        dataStatus: 'PENDING',
      },
    ],
    network: {
      iplc: false,
      iepl: true,
      bgp: false,
      relay: false,
      routeTags: ['IEPL'],
      routeSummary: 'IEPL 智能选路专线（参考资料）',
      nodeCount: '100+ 节点（参考资料，待官方核实）',
      nodeRegions: ['主流热门地区（完整清单待官方核实）'],
      routeFeatures: 'IEPL 智能选路专线，侧重移动网络切换场景。',
      dedicatedLineOption: '未确认（待核实）',
      multiplierSummary: '待核实（以官网为准）',
      provenance: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
    },
    protocols: {
      supported: ['待官方核实具体协议列表'],
      unconfirmedNote: '具体协议列表待官方核实',
      clients: ['Shadowrocket', 'Clash Verge Rev', 'Mihomo', 'sing-box'],
      officialClient: '待核实',
      provenance: {
        status: 'PENDING',
        source: '协议细节待官方核实',
        verifiedAt: VERIFIED_DATE,
      },
    },
    service: {
      freeTrial: '无免费试用（参考资料）',
      refundPolicy: '待核实',
      deviceLimit: '待核实',
      supportChannel: '官网工单系统（待核实）',
      paymentMethods: '待核实',
      announcementChannel: '官网公告页',
      maintenanceNote: '暂无独立维护日志记录',
      aiAndStreamingNote: '本站未做独立实测，建议手机端先通过月付档位实测 5G/Wi-Fi 切换表现。',
      useCases: ['通勤与差旅场景高频使用手机客户端的用户', 'iOS / Android 移动端日常浏览与社交'],
      pros: [
        '明确聚焦移动端网络切换体验',
        '月付起步与 7 折优惠码清晰呈现',
      ],
      limits: [
        '具体月度流量额度、节点倍率与协议全集待官方核实',
      ],
      prePurchaseNotes: [
        'iOS 用户建议搭配 Shadowrocket 并开启“网络切换时自动重连”选项；下单前先核对官网实时流量档位。',
      ],
      faq: [
        {
          q: '神行加速适合手机用户吗？',
          a: '参考资料显示其针对移动蜂窝网络与 Wi-Fi 频繁切换场景做了优化，适合移动端高频用户按月付先实际体验。',
        },
      ],
    },
    provenance: {
      price: {
        status: 'REFERENCE_ONLY',
        source: 'fanqiangjichang.cc & jichangssr.vip',
        sourceUrl: REF1_URL,
        verifiedAt: VERIFIED_DATE,
      },
      overallStatus: 'PENDING',
    },
  },
];

export const TOP_THREE_AIRPORTS = AIRPORTS.slice(0, 3);

export function getAirportBySlug(slug: string): AirportRecord | undefined {
  return AIRPORTS.find((a) => a.slug === slug);
}

export const DATA_STATUS_LABELS: Record<DataStatus, string> = {
  VERIFIED_OFFICIAL: '官方核实',
  REFERENCE_ONLY: '参考资料',
  PENDING: '待核实',
  CONFLICT: '资料存在冲突',
};
