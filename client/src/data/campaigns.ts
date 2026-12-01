// Recruitment promotion campaigns. Copy lives here, like recruitment.ts, so a new campaign
// needs a new entry only: the landing section and the /apply notice render from this data.
// These are promotions only: applications are not tagged with a campaign, and staff track quotas themselves.

export type CampaignIcon = 'pay' | 'matching' | 'events' | 'training' | 'support';

export type CampaignPerk = {
  icon: CampaignIcon;
  title: string;
  text: string;
};

export type Campaign = {
  id: string;
  // The owner's on/off switch
  enabled: boolean;
  // Optional ISO times with +08:00; the campaign shows in [startAt, endAt)
  startAt?: string;
  endAt?: string;
  // Short name, used as the label of the /apply notice
  name: string;
  // Small pill above the heading
  badge: string;
  title: string;
  intro: string;
  perksTitle?: string;
  perks: CampaignPerk[];
  // e.g. the quota sentence, shown with an info icon
  note?: string;
  closing?: string;
  // Short text above the application form; omit to show nothing there
  applyNotice?: string;
};

export const campaigns: Campaign[] = [
  {
    id: 'founding-partners-2026',
    enabled: true,
    name: '初代合作夥伴計劃',
    badge: '初代合作夥伴計劃 · 首 100 位',
    title: '成為滿心醫療首 100 位初代合作夥伴！',
    intro:
      '我們相信，每一位護理人員的專業都值得被重視。為答謝首批加入平台的護理專業人員，我們特別推出「初代合作夥伴計劃」，讓你在平台發展初期，一同建立更完善的社區照顧網絡。',
    perksTitle: '初代專屬禮遇',
    perks: [
      { icon: 'pay', title: '額外 5% 服務報酬', text: '指定期限內享有額外服務報酬加成。' },
      { icon: 'matching', title: '優先工作配對', text: '優先接收合適的服務工作機會。' },
      { icon: 'events', title: '優先參與活動', text: '優先獲邀參加培訓、交流及新服務試行。' },
    ],
    note: '名額只限首 100 位符合資格並完成登記及審核的合作服務人員。',
    closing: '成為初代夥伴，與我們一同成長。',
    applyNotice: '計劃進行中：名額只限首 100 位符合資格並完成登記及審核的合作服務人員。',
  },
];

// Campaigns run in [startAt, endAt). A date that cannot be read hides the campaign rather than leaving it open-ended.
export const isCampaignActive = (campaign: Campaign, now: Date): boolean => {
  if (!campaign.enabled) {
    return false;
  }
  const time = now.getTime();
  if (campaign.startAt !== undefined) {
    const start = Date.parse(campaign.startAt);
    if (Number.isNaN(start) || time < start) return false;
  }
  if (campaign.endAt !== undefined) {
    const end = Date.parse(campaign.endAt);
    if (Number.isNaN(end) || time >= end) return false;
  }
  return true;
};

// Only one campaign is shown at a time: the first active one in the list
export const getActiveCampaign = (now: Date = new Date(), list: Campaign[] = campaigns): Campaign | null =>
  list.find((campaign) => isCampaignActive(campaign, now)) ?? null;
