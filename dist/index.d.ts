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
    /**
     * Where the dropdown panel anchors relative to the trigger button.
     * - 'right': dropdown's right edge aligns with trigger's right edge (extends leftward). Default.
     *            Correct when the trigger is near the right edge of the viewport.
     * - 'left':  dropdown's left edge aligns with trigger's left edge (extends rightward).
     *            Correct when the trigger is near the left edge of the viewport (e.g., sidebar).
     */
    alignment?: 'left' | 'right';
}
declare function ProductSwitcher({ currentProduct, products, onSelect, className, alignment, }: ProductSwitcherProps): react_jsx_runtime.JSX.Element;

/**
 * Default Cody product registry. Consumer apps import this and pass it to
 * <ProductSwitcher products={CODY_PRODUCTS} />. Each app is free to override
 * URLs (e.g., for dev/staging/prod environments) by spreading or filtering.
 */
declare const CODY_PRODUCTS: ProductInfo[];

interface AmbientBriefResponse {
    /** The prose text to display. Must be ≥ minBriefLength or the panel hides. */
    brief: string;
    /** Whether this response came from a cache hit. Drives soft-revalidate behavior. */
    cached?: boolean;
    /** ISO timestamp used for the "Updated N min ago" meta line. */
    generated_at?: string;
    /** Extra fields are allowed and ignored by the primitive. */
    [key: string]: unknown;
}
type AmbientBriefVariant = 'standard' | 'hero';
interface AmbientBriefPanelProps {
    /** Stable identifier used as React key / effect dependency. */
    entityKey: string;
    /** Async fetcher. Called on mount and on refresh. Return null to hide. */
    fetchBrief: (forceRefresh: boolean) => Promise<AmbientBriefResponse | null>;
    /** Optional pre-flight. If false, the panel stays hidden and fetchBrief is not called. */
    shouldRender?: () => boolean | Promise<boolean>;
    /** Visual variant. Default 'standard'. */
    variant?: AmbientBriefVariant;
    /** Meta-row subtitle after the Cody mark. Default 'Cody' for standard, 'Cody · Today' for hero. */
    subtitle?: string;
    /** Meta-row verb before the timestamp. Default 'Updated' for standard, 'Generated' for hero. */
    metaLabel?: string;
    /** Minimum brief length to display. Default 40. */
    minBriefLength?: number;
    /** Background-refresh threshold in minutes for cached responses. 0 disables. Default 30 (standard), 0 (hero). */
    softRevalidateAfterMinutes?: number;
    /** URL for the Cody icon image. Each consumer app passes its own brand asset. */
    iconSrc: string;
    /** Optional className on the outer card. */
    className?: string;
}
declare function AmbientBriefPanel({ entityKey, fetchBrief, shouldRender, variant, subtitle, metaLabel, minBriefLength, softRevalidateAfterMinutes, iconSrc, className, }: AmbientBriefPanelProps): react_jsx_runtime.JSX.Element | null;

export { AmbientBriefPanel, type AmbientBriefPanelProps, type AmbientBriefResponse, type AmbientBriefVariant, CODY_PRODUCTS, Product, type ProductInfo, ProductSwitcher, type ProductSwitcherProps };
