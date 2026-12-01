import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen, within } from '@testing-library/react';
import { Campaign } from '../../data/campaigns';
import CampaignSection from './CampaignSection';
import CampaignApplyNotice from './CampaignApplyNotice';

const renderWithRouter = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

const sample: Campaign = {
  id: 'sample',
  enabled: true,
  name: '樣本活動',
  badge: '樣本活動 · 限時',
  title: '樣本標題',
  intro: '樣本介紹',
  perksTitle: '樣本禮遇',
  perks: [
    { icon: 'training', title: '培訓', text: '培訓說明' },
    { icon: 'support', title: '支援', text: '支援說明' },
  ],
};

describe('CampaignSection', () => {
  test('shows the running campaign with badge, perks, quota note and apply link', () => {
    renderWithRouter(<CampaignSection />);
    const section = document.getElementById('campaign')!;
    expect(section).not.toBeNull();
    const view = within(section);
    expect(view.getByText('初代合作夥伴計劃 · 首 100 位')).toBeInTheDocument();
    expect(view.getByRole('heading', { level: 2 })).toHaveTextContent('成為滿心醫療首 100 位初代合作夥伴！');
    expect(view.getByRole('heading', { level: 3 })).toHaveTextContent('初代專屬禮遇');
    expect(view.getAllByRole('listitem').map((item) => within(item).getByRole('heading', { level: 4 }).textContent)).toEqual([
      '額外 5% 服務報酬',
      '優先工作配對',
      '優先參與活動',
    ]);
    expect(view.getByText('名額只限首 100 位符合資格並完成登記及審核的合作服務人員。')).toBeInTheDocument();
    expect(view.getByText('成為初代夥伴，與我們一同成長。')).toBeInTheDocument();
    expect(view.getByRole('link', { name: '立即申請' })).toHaveAttribute('href', '/apply');
    expect(view.getByRole('link', { name: /WhatsApp 查詢/ })).toHaveAttribute('href', expect.stringContaining('https://wa.me/85290367789'));
  });

  test('renders any campaign from data, leaving out what it does not have', () => {
    renderWithRouter(<CampaignSection campaign={sample} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('樣本標題');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.queryByText(/名額/)).not.toBeInTheDocument();
  });

  test('renders nothing when no campaign is running', () => {
    const { container } = renderWithRouter(<CampaignSection campaign={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('CampaignApplyNotice', () => {
  test('reminds applicants of the running campaign and links back to it', () => {
    renderWithRouter(<CampaignApplyNotice />);
    const notice = screen.getByRole('complementary', { name: '初代合作夥伴計劃' });
    expect(notice).toHaveTextContent('計劃進行中：名額只限首 100 位符合資格並完成登記及審核的合作服務人員。');
    expect(within(notice).getByRole('link', { name: '了解詳情' })).toHaveAttribute('href', '/#campaign');
  });

  test('renders nothing without a campaign or without notice text', () => {
    const { container: none } = renderWithRouter(<CampaignApplyNotice campaign={null} />);
    expect(none).toBeEmptyDOMElement();
    const { container: noText } = renderWithRouter(<CampaignApplyNotice campaign={sample} />);
    expect(noText).toBeEmptyDOMElement();
  });
});
