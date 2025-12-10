export interface INavItem {
  name: string;
  url: string;
  icon: string;
}

export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PAYMENTS: '/payments',
  ORDERS: '/orders',
  CUSTOMERS: '/customers',
  FEEDBACK: '/feedback',
  SETTINGS: '/settings',
  HELP: '/help',
  AUTH: '/auth',
} as const;

export const NAV_ITEMS: INavItem[] = [
  {
    icon: 'radix-icons:dashboard',
    name: 'Home',
    url: ROUTES.HOME,
  },
  {
    name: 'Products',
    icon: 'ep:goods',
    url: ROUTES.PRODUCTS,
  },
  {
    name: 'Payments',
    icon: 'ph:contactless-payment',
    url: ROUTES.PAYMENTS,
  },
  {
    name: 'Orders',
    icon: 'fluent:receipt-28-regular',
    url: ROUTES.ORDERS,
  },
  {
    name: 'Customers',
    icon: 'mingcute:group-line',
    url: ROUTES.CUSTOMERS,
  },
  {
    name: 'Feedback',
    icon: 'fluent:person-feedback-48-regular',
    url: ROUTES.FEEDBACK,
  },
  {
    name: 'Settings',
    icon: 'radix-icons:gear',
    url: ROUTES.SETTINGS,
  },
  {
    name: 'Help center',
    icon: 'radix-icons:question-mark',
    url: ROUTES.HELP,
  },
] as const;
