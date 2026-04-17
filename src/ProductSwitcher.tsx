import { useState, useRef, useEffect } from 'react';
import type { Product } from './types';

export interface ProductInfo {
  id: Product;
  name: string;              // "Cody CRM"
  shortName: string;         // "CRM"
  description: string;       // short tagline
  url: string;               // where it lives (e.g., "https://cody-crm.vercel.app")
  status: 'live' | 'in-development';
  iconGlyph: string;         // single char or short string as visual identifier
}

export interface ProductSwitcherProps {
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

export function ProductSwitcher({
  currentProduct,
  products,
  onSelect,
  className = '',
  alignment = 'right',
}: ProductSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const handleSelect = (product: ProductInfo) => {
    setOpen(false);
    if (product.status === 'in-development') return;
    if (onSelect) {
      onSelect(product);
    } else {
      window.location.href = product.url;
    }
  };

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      <button
        type="button"
        aria-label="Switch Cody product"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        style={{
          width: 36,
          height: 36,
          padding: 0,
          border: 'none',
          background: 'transparent',
          borderRadius: 'var(--cody-radius-md, 8px)',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'currentColor',
          transition: 'background 150ms ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'hsl(var(--cody-card, 222 25% 11%) / 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        {/* 9-dot grid */}
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <circle cx="3" cy="3" r="1.5" />
          <circle cx="9" cy="3" r="1.5" />
          <circle cx="15" cy="3" r="1.5" />
          <circle cx="3" cy="9" r="1.5" />
          <circle cx="9" cy="9" r="1.5" />
          <circle cx="15" cy="9" r="1.5" />
          <circle cx="3" cy="15" r="1.5" />
          <circle cx="9" cy="15" r="1.5" />
          <circle cx="15" cy="15" r="1.5" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            ...(alignment === 'right' ? { right: 0 } : { left: 0 }),
            width: 320,
            maxHeight: '80vh',
            overflow: 'auto',
            background: 'hsl(var(--cody-card, 222 25% 11%))',
            border: '1px solid hsl(var(--cody-subtle, 0 0% 45%) / 0.2)',
            borderRadius: 'var(--cody-radius-lg, 12px)',
            boxShadow: 'var(--cody-shadow-premium-lg, 0 12px 48px -8px rgba(0,0,0,0.25))',
            padding: 12,
            zIndex: 1000,
          }}
        >
          <div
            style={{
              padding: '4px 8px 8px',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              color: 'hsl(var(--cody-muted, 0 0% 63%))',
            }}
          >
            Cody Products
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {products.map((p) => {
              const isCurrent = p.id === currentProduct;
              const isDev = p.status === 'in-development';
              return (
                <button
                  key={p.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect(p)}
                  disabled={isDev}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    textAlign: 'left',
                    padding: 12,
                    borderRadius: 'var(--cody-radius-md, 8px)',
                    border: isCurrent
                      ? '1px solid hsl(var(--cody-primary, 168 100% 36%))'
                      : '1px solid transparent',
                    background: isCurrent
                      ? 'hsl(var(--cody-primary, 168 100% 36%) / 0.08)'
                      : 'hsl(var(--cody-background-elevated, 222 30% 9%))',
                    cursor: isDev ? 'not-allowed' : 'pointer',
                    opacity: isDev ? 0.55 : 1,
                    transition: 'background 150ms ease, transform 150ms ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!isDev && !isCurrent) {
                      e.currentTarget.style.background = 'hsl(var(--cody-card, 222 25% 11%))';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isCurrent) {
                      e.currentTarget.style.background = 'hsl(var(--cody-background-elevated, 222 30% 9%))';
                    }
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 'var(--cody-radius-sm, 4px)',
                      background: 'hsl(var(--cody-primary, 168 100% 36%) / 0.15)',
                      color: 'hsl(var(--cody-primary, 168 100% 36%))',
                      fontWeight: 700,
                      fontSize: 14,
                      marginBottom: 8,
                    }}
                  >
                    {p.iconGlyph}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: 'hsl(var(--cody-foreground, 0 0% 98%))',
                      }}
                    >
                      {p.shortName}
                    </div>
                    {isCurrent && (
                      <div
                        style={{
                          fontSize: 9,
                          letterSpacing: 0.5,
                          textTransform: 'uppercase',
                          fontWeight: 700,
                          padding: '1px 5px',
                          borderRadius: 3,
                          background: 'hsl(var(--cody-primary, 168 100% 36%))',
                          color: 'hsl(var(--cody-background, 222 35% 6%))',
                        }}
                      >
                        Here
                      </div>
                    )}
                    {isDev && (
                      <div
                        style={{
                          fontSize: 9,
                          letterSpacing: 0.5,
                          textTransform: 'uppercase',
                          fontWeight: 600,
                          padding: '1px 5px',
                          borderRadius: 3,
                          background: 'hsl(var(--cody-subtle, 0 0% 45%) / 0.2)',
                          color: 'hsl(var(--cody-muted, 0 0% 63%))',
                        }}
                      >
                        Coming
                      </div>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: 11,
                      lineHeight: 1.4,
                      color: 'hsl(var(--cody-muted, 0 0% 63%))',
                    }}
                  >
                    {p.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
