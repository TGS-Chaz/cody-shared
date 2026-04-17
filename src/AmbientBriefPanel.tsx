// Shared state-machine + display primitive for ambient AI brief components.
//
// Variants:
//   'standard' — compact card used on entity-detail pages (Account, Deal,
//                Contact). Smaller icon, 3-line skeleton, subtler shadow.
//   'hero'     — larger card used on dashboards / summary surfaces. Bigger
//                icon, 4-line skeleton, heavier teal glow.
//
// The primitive is layout + state only. Consumers pass a `fetchBrief` that
// normalizes their Edge Function response into `{ brief, cached?, generated_at? }`
// and optionally a `shouldRender` pre-flight check (used to skip the API call
// entirely for empty entities).

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Sparkles, Loader2 } from 'lucide-react';

export interface AmbientBriefResponse {
  /** The prose text to display. Must be ≥ minBriefLength or the panel hides. */
  brief: string;
  /** Whether this response came from a cache hit. Drives soft-revalidate behavior. */
  cached?: boolean;
  /** ISO timestamp used for the "Updated N min ago" meta line. */
  generated_at?: string;
  /** Extra fields are allowed and ignored by the primitive. */
  [key: string]: unknown;
}

export type AmbientBriefVariant = 'standard' | 'hero';

export interface AmbientBriefPanelProps {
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

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return '';
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const diffMs = Date.now() - then;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString();
}

function ageInMinutes(iso: string | null | undefined): number {
  if (!iso) return Infinity;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return Infinity;
  return Math.floor((Date.now() - then) / 60000);
}

// ── Sub-components ──────────────────────────────────────────────────────────

interface VariantTokens {
  cardClass: string;
  iconWrapperClass: string;
  iconImgClass: string;
  bodyTextClass: string;
  subtitleClass: string;
  metaGap: string;
  bodyMargin: string;
  bodyMeasure: string;
  skeletonRows: number;
  boxShadowCard: string;
  borderAlpha: string;
  gradientAlpha: string;
  initialY: number;
  duration: number;
}

function tokensFor(variant: AmbientBriefVariant): VariantTokens {
  if (variant === 'hero') {
    return {
      cardClass: 'w-full rounded-xl px-5 py-4 mb-6 relative overflow-hidden',
      iconWrapperClass: 'shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5',
      iconImgClass: 'w-5 h-5',
      bodyTextClass: 'text-[14px] leading-relaxed text-foreground/90 whitespace-pre-wrap',
      subtitleClass: 'text-[11px] font-semibold uppercase tracking-wider text-primary',
      metaGap: 'gap-2 mb-1.5',
      bodyMargin: 'mb-6',
      bodyMeasure: '',
      skeletonRows: 4,
      boxShadowCard: '0 0 32px hsl(168 100% 42% / 0.10), inset 0 1px 0 hsl(0 0% 100% / 0.02)',
      borderAlpha: '0.22',
      gradientAlpha: '0.07',
      initialY: 10,
      duration: 0.4,
    };
  }
  return {
    cardClass: 'w-full rounded-xl px-4 py-3 mb-4 relative overflow-hidden',
    iconWrapperClass: 'shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5',
    iconImgClass: 'w-4 h-4',
    bodyTextClass: 'text-[13px] leading-relaxed text-foreground/90',
    subtitleClass: 'text-[10px] font-semibold uppercase tracking-wider text-primary',
    metaGap: 'gap-2 mb-1',
    bodyMargin: 'mb-4',
    bodyMeasure: '',
    skeletonRows: 3,
    boxShadowCard: '0 0 24px hsl(168 100% 42% / 0.08), inset 0 1px 0 hsl(0 0% 100% / 0.02)',
    borderAlpha: '0.18',
    gradientAlpha: '0.05',
    initialY: 8,
    duration: 0.3,
  };
}

function Skeleton({ variant }: { variant: AmbientBriefVariant }) {
  const isHero = variant === 'hero';
  const rows = isHero ? 4 : 3;
  const widths = isHero
    ? ['92%', '100%', '88%', '76%']
    : ['100%', '92%', '70%'];
  const rowHeight = isHero ? 'h-[14px]' : 'h-3';
  const iconSize = isHero ? 'w-6 h-6' : 'w-5 h-5';
  const iconLabel = isHero ? 'h-3 w-32' : 'h-3 w-28';
  const cardPadding = isHero ? 'px-5 py-4 mb-6' : 'px-4 py-3 mb-4';
  const iconRowMargin = isHero ? 'mb-3' : 'mb-2';
  const shadow = isHero
    ? '0 0 32px hsl(168 100% 42% / 0.05)'
    : '0 0 24px hsl(168 100% 42% / 0.04)';
  return (
    <div
      className={`w-full rounded-xl ${cardPadding}`}
      style={{
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border-subtle)',
        boxShadow: shadow,
      }}
    >
      <div className={`flex items-center gap-2 ${iconRowMargin}`}>
        <div className={`skeleton-shimmer ${iconSize} rounded-full`} />
        <div className={`skeleton-shimmer h-3 ${iconLabel.split(' ')[1]} rounded`} />
      </div>
      <div className="space-y-2">
        {Array.from({ length: rows }, (_, i) => (
          <div
            key={i}
            className={`skeleton-shimmer ${rowHeight} rounded`}
            style={{ width: widths[i] }}
          />
        ))}
      </div>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────

export function AmbientBriefPanel({
  entityKey,
  fetchBrief,
  shouldRender,
  variant = 'standard',
  subtitle,
  metaLabel,
  minBriefLength = 40,
  softRevalidateAfterMinutes,
  iconSrc,
  className = '',
}: AmbientBriefPanelProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'hidden'>('loading');
  const [brief, setBrief] = useState<string>('');
  const [generatedAt, setGeneratedAt] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const cancelledRef = useRef(false);

  const effectiveSubtitle = subtitle ?? (variant === 'hero' ? 'Cody · Today' : 'Cody');
  const effectiveMetaLabel = metaLabel ?? (variant === 'hero' ? 'Generated' : 'Updated');
  const effectiveRevalidate =
    softRevalidateAfterMinutes ?? (variant === 'hero' ? 0 : 30);

  const tokens = tokensFor(variant);

  async function load(forceRefresh: boolean) {
    try {
      if (shouldRender && !forceRefresh) {
        const ok = await shouldRender();
        if (cancelledRef.current) return;
        if (!ok) { setState('hidden'); return; }
      }
      const data = await fetchBrief(forceRefresh);
      if (cancelledRef.current) return;
      const text = (data?.brief ?? '').trim();
      if (!data || !text || text.length < minBriefLength) {
        setState('hidden');
        return;
      }
      setBrief(text);
      setGeneratedAt(data.generated_at ?? null);
      setState('loaded');

      if (
        effectiveRevalidate > 0 &&
        data.cached &&
        ageInMinutes(data.generated_at) > effectiveRevalidate
      ) {
        setTimeout(() => { if (!cancelledRef.current) load(true); }, 100);
      }
    } catch (err) {
      console.error('[AmbientBriefPanel] load failed:', err);
      if (!cancelledRef.current) setState('hidden');
    }
  }

  useEffect(() => {
    cancelledRef.current = false;
    setState('loading');
    setBrief('');
    setGeneratedAt(null);

    if (!entityKey) { setState('hidden'); return; }
    load(false);

    return () => { cancelledRef.current = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entityKey]);

  async function handleRefresh() {
    if (refreshing) return;
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }

  if (state === 'hidden') return null;
  if (state === 'loading') return <Skeleton variant={variant} />;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={brief}
        initial={{ opacity: 0, y: tokens.initialY }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: tokens.duration, ease: [0.23, 1, 0.32, 1] }}
        className={`${tokens.cardClass} ${className}`}
        style={{
          background: `linear-gradient(135deg, hsl(168 100% 42% / ${tokens.gradientAlpha}), transparent ${
            variant === 'hero' ? '55%' : '60%'
          }), hsl(var(--card))`,
          border: `1px solid hsl(168 100% 42% / ${tokens.borderAlpha})`,
          boxShadow: tokens.boxShadowCard,
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className={tokens.iconWrapperClass}
            style={{
              background: `hsl(168 100% 42% / ${variant === 'hero' ? '0.14' : '0.12'})`,
              border: `1px solid hsl(168 100% 42% / ${variant === 'hero' ? '0.28' : '0.25'})`,
            }}
          >
            <img src={iconSrc} alt="" className={tokens.iconImgClass} />
          </div>
          <div className="flex-1 min-w-0">
            <div className={`flex items-center ${tokens.metaGap}`}>
              <span className={tokens.subtitleClass}>{effectiveSubtitle}</span>
              <Sparkles className={variant === 'hero' ? 'w-3 h-3 text-primary/60' : 'w-2.5 h-2.5 text-primary/60'} />
              <span className="text-[10px] text-muted-foreground/70">
                {generatedAt ? `${effectiveMetaLabel} ${formatRelativeTime(generatedAt)}` : effectiveMetaLabel}
              </span>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                aria-label="Refresh brief"
                className="ml-auto text-[10px] text-muted-foreground/60 hover:text-primary transition-colors flex items-center gap-1 disabled:opacity-50"
              >
                {refreshing ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
                {refreshing ? 'Refreshing' : 'Refresh'}
              </button>
            </div>
            <p className={tokens.bodyTextClass}>{brief}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
