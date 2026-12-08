export interface NavSubItem {
  label: string;
  href: string;
  desc: string;
}

export interface NavItem {
  id: string;
  code: string;
  label: string;
  href: string;
  children: NavSubItem[];
}

export const SITE = {
  domain: 'jichangmax.cc',
  url: 'https://jichangmax.cc',
  nameCn: '机场Max',
  nameEn: 'JICHANGMAX',
  kicker: 'JICHANGMAX / AIRPORT GUIDE',
  tagline: '中文机场推荐与品牌资料索引',
  defaultTitle: '2026机场推荐与机场排行榜｜品牌评测、套餐价格比较与选购指南 - 机场Max',
  defaultDescription:
    '机场Max整理12家机场品牌资料、套餐价格、线路信息与使用指南，提供边缘节点、极连云、光年梯等品牌对比、选购参考和客户端教程。',
  lang: 'zh-CN',
  updatedAt: '2026-12-08',
  /** 正式上线版本：开放正式内容页面索引 */
  noindex: false,
} as const;

export const HOT_KEYWORDS = [
  { label: '机场推荐', href: '/jichang-tuijian/' },
  { label: '机场排行榜', href: '/rankings/' },
  { label: '边缘节点', href: '/brands/edgenova/' },
  { label: '极连云', href: '/brands/jilianyun/' },
  { label: '光年梯', href: '/brands/lightyear/' },
  { label: '月付机场', href: '/guides/yuefu-jichang-tuijian/' },
  { label: 'IPLC机场', href: '/knowledge/iplc-vs-iepl/' },
  { label: '套餐价格', href: '/plans/' },
] as const;

export const PRIMARY_NAV: NavItem[] = [
  {
    id: 'recommend',
    code: '01',
    label: '机场推荐',
    href: '/jichang-tuijian/',
    children: [
      { label: '2026 机场推荐清单', href: '/jichang-tuijian/', desc: '边缘节点、极连云、光年梯主推与全量目录' },
      { label: '新手机场怎么选', href: '/guides/xinshou-xuanze-jichang/', desc: '零基础五步避坑与月付起步' },
      { label: '稳定机场推荐标准', href: '/guides/wending-jichang-tuijian/', desc: '晚高峰低抖动与专线筛选逻辑' },
      { label: '月付机场推荐', href: '/guides/yuefu-jichang-tuijian/', desc: '低风险按月验证本地宽带适配' },
      { label: '便宜机场推荐指南', href: '/guides/pianyi-jichang-tuijian/', desc: '低预算档位边界与备用策略' },
    ],
  },
  {
    id: 'ranking',
    code: '02',
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '2026 机场排行榜总表', href: '/rankings/', desc: '12家品牌固定推荐序列与参数对照' },
      { label: '大流量机场推荐', href: '/guides/daliuliang-jichang-tuijian/', desc: '500GB+ 流量池与单 GB 核算' },
      { label: '1x 倍率机场说明', href: '/guides/1x-beilv-jichang/', desc: '拆解节点倍率与真实可用流量' },
      { label: '套餐价格对比表', href: '/plans/', desc: '按月付、年付、一次性分列对比' },
    ],
  },
  {
    id: 'brands',
    code: '03',
    label: '机场品牌库',
    href: '/brands/',
    children: [
      { label: '完整 12 家品牌目录', href: '/brands/', desc: '支持中英文检索与线路/协议/套餐筛选' },
      { label: '01 边缘节点 EdgeNova', href: '/brands/edgenova/', desc: '全站第一主推 · 全线 IPLC 专线' },
      { label: '02 极连云 JiLianYun', href: '/brands/jilianyun/', desc: '第二推荐 · 100GB 至 1TB 完整梯度' },
      { label: '03 光年梯 Lightyear', href: '/brands/lightyear/', desc: '第三推荐 · VLESS/Trojan/Hysteria 2' },
    ],
  },
  {
    id: 'reviews',
    code: '04',
    label: '品牌评测',
    href: '/jichang-pingce/',
    children: [
      { label: '品牌评测中心', href: '/jichang-pingce/', desc: '全部 12 家品牌独立评测档案入口' },
      { label: '边缘节点深度评测', href: '/reviews/edgenova/', desc: '线路、套餐与资料核验分析' },
      { label: '极连云深度评测', href: '/reviews/jilianyun/', desc: 'IPLC + BGP 中转与全档位拆解' },
      { label: '机场选购指南总览', href: '/xuangou-zhinan/', desc: '系统建立机场判断与核验清单' },
    ],
  },
  {
    id: 'plans',
    code: '05',
    label: '套餐比较',
    href: '/plans/',
    children: [
      { label: '12 家套餐价格总表', href: '/plans/', desc: '月付 → 年付 → 一次性统一对照' },
      { label: '套餐类型解析', href: '/jichang-taocan/', desc: '月付、年付折算与一次性流量包区别' },
      { label: '1x 倍率计算说明', href: '/guides/1x-beilv-jichang/', desc: '识别高倍率套餐的真实成本' },
    ],
  },
  {
    id: 'tutorials',
    code: '06',
    label: '教程与知识',
    href: '/clients/',
    children: [
      { label: '客户端教程中心', href: '/clients/', desc: 'Clash Verge Rev / Mihomo / Shadowrocket / sing-box' },
      { label: '网络知识库', href: '/knowledge/', desc: 'IPLC / IEPL 专线与机场/VPN 区别' },
      { label: '网络故障排查', href: '/fix/', desc: '连接失败、订阅报错、DNS 与晚高峰排障' },
      { label: '常见问题 FAQ', href: '/faq/', desc: '机场选购、付费与使用高频问答' },
    ],
  },
];
