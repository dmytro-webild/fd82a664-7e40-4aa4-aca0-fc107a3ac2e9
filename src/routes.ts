export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/pricing', label: 'Pricing', pageFile: 'PricingPage' },
];
