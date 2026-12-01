import { Campaign, campaigns, getActiveCampaign, isCampaignActive } from './campaigns';

const base: Campaign = {
  id: 'test',
  enabled: true,
  name: '測試活動',
  badge: '測試',
  title: '測試活動',
  intro: '介紹',
  perks: [{ icon: 'pay', title: '禮遇', text: '說明' }],
};

describe('campaign data', () => {
  test('every campaign has an id, name, badge, title, intro and at least one perk', () => {
    for (const campaign of campaigns) {
      expect(campaign.id).toMatch(/^[a-z0-9-]+$/);
      for (const text of [campaign.name, campaign.badge, campaign.title, campaign.intro]) {
        expect(text.trim()).not.toBe('');
      }
      expect(campaign.perks.length).toBeGreaterThan(0);
    }
  });

  test('campaign ids are unique', () => {
    const ids = campaigns.map((campaign) => campaign.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('dates, when set, use the Hong Kong offset', () => {
    for (const campaign of campaigns) {
      for (const date of [campaign.startAt, campaign.endAt]) {
        if (date !== undefined) expect(date).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?\+08:00$/);
      }
    }
  });

  test('the founding partners campaign is running with the owner-approved copy', () => {
    const active = getActiveCampaign(new Date('2026-12-01T12:00:00+08:00'));
    expect(active?.id).toBe('founding-partners-2026');
    expect(active?.title).toBe('成為滿心醫療首 100 位初代合作夥伴！');
    expect(active?.perks.map((perk) => perk.title)).toEqual(['額外 5% 服務報酬', '優先工作配對', '優先參與活動']);
    expect(active?.note).toBe('名額只限首 100 位符合資格並完成登記及審核的合作服務人員。');
  });
});

describe('isCampaignActive', () => {
  const period = { ...base, startAt: '2027-01-01T00:00:00+08:00', endAt: '2027-02-01T00:00:00+08:00' };

  test('is off when disabled', () => {
    expect(isCampaignActive({ ...base, enabled: false }, new Date())).toBe(false);
  });

  test('starts at the first instant in Hong Kong time', () => {
    // 2027-01-01 00:00 in Hong Kong is 2026-12-31 16:00 UTC
    expect(isCampaignActive(period, new Date('2026-12-31T15:59:59.999Z'))).toBe(false);
    expect(isCampaignActive(period, new Date('2026-12-31T16:00:00.000Z'))).toBe(true);
  });

  test('ends at the endAt instant', () => {
    expect(isCampaignActive(period, new Date('2027-01-31T15:59:59.999Z'))).toBe(true);
    expect(isCampaignActive(period, new Date('2027-01-31T16:00:00.000Z'))).toBe(false);
  });

  test('is open-ended without dates, and off when a date cannot be read', () => {
    expect(isCampaignActive(base, new Date('2030-01-01T00:00:00Z'))).toBe(true);
    expect(isCampaignActive({ ...base, endAt: 'next month' }, new Date())).toBe(false);
  });
});

describe('getActiveCampaign', () => {
  test('returns the first active campaign in the list', () => {
    const later = { ...base, id: 'later' };
    expect(getActiveCampaign(new Date(), [{ ...base, enabled: false }, later])?.id).toBe('later');
  });

  test('returns null when nothing is running', () => {
    expect(getActiveCampaign(new Date(), [{ ...base, enabled: false }])).toBeNull();
    expect(getActiveCampaign(new Date(), [])).toBeNull();
  });
});
