import type { ProductInfo } from './ProductSwitcher';

/**
 * Default Cody product registry. Consumer apps import this and pass it to
 * <ProductSwitcher products={CODY_PRODUCTS} />. Each app is free to override
 * URLs (e.g., for dev/staging/prod environments) by spreading or filtering.
 */
export const CODY_PRODUCTS: ProductInfo[] = [
  {
    id: 'crm',
    name: 'Cody CRM',
    shortName: 'CRM',
    description: 'Wholesale sales CRM for cannabis farms',
    url: 'https://cody-crm.vercel.app',
    status: 'live',
    iconGlyph: 'C',
  },
  {
    id: 'intel',
    name: 'Cody Intel',
    shortName: 'Intel',
    description: 'Washington cannabis market intelligence',
    url: 'https://cody-intel.vercel.app',
    status: 'live',
    iconGlyph: 'I',
  },
  {
    id: 'grow',
    name: 'Cody Grow',
    shortName: 'Grow',
    description: 'Seed-to-sale cultivation and compliance',
    url: 'https://cody-grow.vercel.app',
    status: 'live',
    iconGlyph: 'G',
  },
  {
    id: 'retail',
    name: 'Cody Retail',
    shortName: 'Retail',
    description: 'Dispensary OS — coming soon',
    url: '#',
    status: 'in-development',
    iconGlyph: 'R',
  },
];
