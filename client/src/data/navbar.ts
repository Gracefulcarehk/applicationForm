// Header settings: shared defaults plus page-specific overrides (same idea as the main site's navbarConfig.ts).

export type NavLink = { label: string; href: string };

export type NavButton = 'mainSite' | 'apply';

export type NavbarSettings = {
  links: NavLink[];
  buttons: NavButton[];
  // The one button kept on the bar on phones; the other buttons move into the mobile menu
  mobileButton?: NavButton;
  showWhatsApp: boolean;
};

const defaultNavbar: NavbarSettings = {
  // Landing page sections; absolute so they also work from /apply and /thank-you
  links: [
    { label: '為何加入', href: '/#why' },
    { label: '現正招募', href: '/#roles' },
    { label: '申請流程', href: '/#steps' },
    { label: '常見問題', href: '/#faq' },
  ],
  buttons: ['mainSite', 'apply'],
  mobileButton: 'apply',
  showWhatsApp: true,
};

// Page-specific settings, keyed by route path. Anything not set here falls back to defaultNavbar.
const pageNavbar: Record<string, Partial<NavbarSettings>> = {
  '/': {},
  '/apply': {},
  '/thank-you': {},
};

export const getNavbarSettings = (path: string): NavbarSettings => ({
  ...defaultNavbar,
  ...pageNavbar[path],
});
