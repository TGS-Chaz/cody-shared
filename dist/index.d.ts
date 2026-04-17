import { Product } from './types.js';
export { CodyAgentRequest, CodyAgentResponse, CodyConversation, CodyInsight, CodyMessage, ConversationContextType, InsightType, MessageRole, OrgMember, Organization, Plan } from './types.js';
export { tokens } from './tokens.js';
export { CreateSupabaseClientOptions, createCodySupabaseClient } from './supabase.js';
import * as react_jsx_runtime from 'react/jsx-runtime';
export { SupabaseClient } from '@supabase/supabase-js';

interface ProductInfo {
    id: Product;
    name: string;
    shortName: string;
    description: string;
    url: string;
    status: 'live' | 'in-development';
    iconGlyph: string;
}
interface ProductSwitcherProps {
    /** Product the user is currently in — highlighted in the switcher */
    currentProduct: Product;
    /** Products to display. Caller provides their own list so each app can override. */
    products: ProductInfo[];
    /** Optional callback when a product is selected. Defaults to window.location.href = url. */
    onSelect?: (product: ProductInfo) => void;
    /** Optional className for the trigger button (for positioning in each app's nav). */
    className?: string;
}
declare function ProductSwitcher({ currentProduct, products, onSelect, className, }: ProductSwitcherProps): react_jsx_runtime.JSX.Element;

/**
 * Default Cody product registry. Consumer apps import this and pass it to
 * <ProductSwitcher products={CODY_PRODUCTS} />. Each app is free to override
 * URLs (e.g., for dev/staging/prod environments) by spreading or filtering.
 */
declare const CODY_PRODUCTS: ProductInfo[];

export { CODY_PRODUCTS, Product, type ProductInfo, ProductSwitcher, type ProductSwitcherProps };
