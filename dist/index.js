import {
  tokens
} from "./chunk-OX56CJCC.js";
import "./chunk-6F4PWJZI.js";
import {
  createCodySupabaseClient
} from "./chunk-BW5TIICG.js";

// src/ProductSwitcher.tsx
import { useState, useRef, useEffect } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
function ProductSwitcher({
  currentProduct,
  products,
  onSelect,
  className = "",
  alignment = "right"
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const handleSelect = (product) => {
    setOpen(false);
    if (product.status === "in-development") return;
    if (onSelect) {
      onSelect(product);
    } else {
      window.location.href = product.url;
    }
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: containerRef,
      className,
      style: { position: "relative", display: "inline-block" },
      children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            "aria-label": "Switch Cody product",
            "aria-expanded": open,
            "aria-haspopup": "menu",
            onClick: () => setOpen((v) => !v),
            style: {
              width: 36,
              height: 36,
              padding: 0,
              border: "none",
              background: "transparent",
              borderRadius: "var(--cody-radius-md, 8px)",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "currentColor",
              transition: "background 150ms ease"
            },
            onMouseEnter: (e) => {
              e.currentTarget.style.background = "hsl(var(--cody-card, 222 25% 11%) / 0.6)";
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.background = "transparent";
            },
            children: /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 18 18", fill: "currentColor", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsx("circle", { cx: "3", cy: "3", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "9", cy: "3", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "15", cy: "3", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "3", cy: "9", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "9", cy: "9", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "15", cy: "9", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "3", cy: "15", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "9", cy: "15", r: "1.5" }),
              /* @__PURE__ */ jsx("circle", { cx: "15", cy: "15", r: "1.5" })
            ] })
          }
        ),
        open && /* @__PURE__ */ jsxs(
          "div",
          {
            role: "menu",
            style: {
              position: "absolute",
              top: "calc(100% + 8px)",
              ...alignment === "right" ? { right: 0 } : { left: 0 },
              width: 320,
              maxHeight: "80vh",
              overflow: "auto",
              background: "hsl(var(--cody-card, 222 25% 11%))",
              border: "1px solid hsl(var(--cody-subtle, 0 0% 45%) / 0.2)",
              borderRadius: "var(--cody-radius-lg, 12px)",
              boxShadow: "var(--cody-shadow-premium-lg, 0 12px 48px -8px rgba(0,0,0,0.25))",
              padding: 12,
              zIndex: 1e3
            },
            children: [
              /* @__PURE__ */ jsx(
                "div",
                {
                  style: {
                    padding: "4px 8px 8px",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: 0.5,
                    textTransform: "uppercase",
                    color: "hsl(var(--cody-muted, 0 0% 63%))"
                  },
                  children: "Cody Products"
                }
              ),
              /* @__PURE__ */ jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: products.map((p) => {
                const isCurrent = p.id === currentProduct;
                const isDev = p.status === "in-development";
                return /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    onClick: () => handleSelect(p),
                    disabled: isDev,
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      textAlign: "left",
                      padding: 12,
                      borderRadius: "var(--cody-radius-md, 8px)",
                      border: isCurrent ? "1px solid hsl(var(--cody-primary, 168 100% 36%))" : "1px solid transparent",
                      background: isCurrent ? "hsl(var(--cody-primary, 168 100% 36%) / 0.08)" : "hsl(var(--cody-background-elevated, 222 30% 9%))",
                      cursor: isDev ? "not-allowed" : "pointer",
                      opacity: isDev ? 0.55 : 1,
                      transition: "background 150ms ease, transform 150ms ease"
                    },
                    onMouseEnter: (e) => {
                      if (!isDev && !isCurrent) {
                        e.currentTarget.style.background = "hsl(var(--cody-card, 222 25% 11%))";
                      }
                    },
                    onMouseLeave: (e) => {
                      if (!isCurrent) {
                        e.currentTarget.style.background = "hsl(var(--cody-background-elevated, 222 30% 9%))";
                      }
                    },
                    children: [
                      /* @__PURE__ */ jsx(
                        "div",
                        {
                          style: {
                            width: 32,
                            height: 32,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "var(--cody-radius-sm, 4px)",
                            background: "hsl(var(--cody-primary, 168 100% 36%) / 0.15)",
                            color: "hsl(var(--cody-primary, 168 100% 36%))",
                            fontWeight: 700,
                            fontSize: 14,
                            marginBottom: 8
                          },
                          children: p.iconGlyph
                        }
                      ),
                      /* @__PURE__ */ jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }, children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            style: {
                              fontSize: 13,
                              fontWeight: 600,
                              color: "hsl(var(--cody-foreground, 0 0% 98%))"
                            },
                            children: p.shortName
                          }
                        ),
                        isCurrent && /* @__PURE__ */ jsx(
                          "div",
                          {
                            style: {
                              fontSize: 9,
                              letterSpacing: 0.5,
                              textTransform: "uppercase",
                              fontWeight: 700,
                              padding: "1px 5px",
                              borderRadius: 3,
                              background: "hsl(var(--cody-primary, 168 100% 36%))",
                              color: "hsl(var(--cody-background, 222 35% 6%))"
                            },
                            children: "Here"
                          }
                        ),
                        isDev && /* @__PURE__ */ jsx(
                          "div",
                          {
                            style: {
                              fontSize: 9,
                              letterSpacing: 0.5,
                              textTransform: "uppercase",
                              fontWeight: 600,
                              padding: "1px 5px",
                              borderRadius: 3,
                              background: "hsl(var(--cody-subtle, 0 0% 45%) / 0.2)",
                              color: "hsl(var(--cody-muted, 0 0% 63%))"
                            },
                            children: "Coming"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsx(
                        "div",
                        {
                          style: {
                            fontSize: 11,
                            lineHeight: 1.4,
                            color: "hsl(var(--cody-muted, 0 0% 63%))"
                          },
                          children: p.description
                        }
                      )
                    ]
                  },
                  p.id
                );
              }) })
            ]
          }
        )
      ]
    }
  );
}

// src/products.ts
var CODY_PRODUCTS = [
  {
    id: "crm",
    name: "Cody CRM",
    shortName: "CRM",
    description: "Wholesale sales CRM for cannabis farms",
    url: "https://cody-crm.vercel.app",
    status: "live",
    iconGlyph: "C"
  },
  {
    id: "intel",
    name: "Cody Intel",
    shortName: "Intel",
    description: "Washington cannabis market intelligence",
    url: "https://cody-intel.vercel.app",
    status: "live",
    iconGlyph: "I"
  },
  {
    id: "grow",
    name: "Cody Grow",
    shortName: "Grow",
    description: "Seed-to-sale cultivation and compliance",
    url: "https://cody-grow.vercel.app",
    status: "live",
    iconGlyph: "G"
  },
  {
    id: "retail",
    name: "Cody Retail",
    shortName: "Retail",
    description: "Dispensary OS \u2014 coming soon",
    url: "#",
    status: "in-development",
    iconGlyph: "R"
  }
];

// src/AmbientBriefPanel.tsx
import { useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles, Loader2 } from "lucide-react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function formatRelativeTime(iso) {
  if (!iso) return "";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffMs = Date.now() - then;
  const mins = Math.floor(diffMs / 6e4);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString();
}
function ageInMinutes(iso) {
  if (!iso) return Infinity;
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return Infinity;
  return Math.floor((Date.now() - then) / 6e4);
}
function tokensFor(variant) {
  if (variant === "hero") {
    return {
      cardClass: "w-full rounded-xl px-5 py-4 mb-6 relative overflow-hidden",
      iconWrapperClass: "shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5",
      iconImgClass: "w-5 h-5",
      bodyTextClass: "text-[14px] leading-relaxed text-foreground/90 whitespace-pre-wrap",
      subtitleClass: "text-[11px] font-semibold uppercase tracking-wider text-primary",
      metaGap: "gap-2 mb-1.5",
      bodyMargin: "mb-6",
      bodyMeasure: "",
      skeletonRows: 4,
      boxShadowCard: "0 0 32px hsl(168 100% 42% / 0.10), inset 0 1px 0 hsl(0 0% 100% / 0.02)",
      borderAlpha: "0.22",
      gradientAlpha: "0.07",
      initialY: 10,
      duration: 0.4
    };
  }
  return {
    cardClass: "w-full rounded-xl px-4 py-3 mb-4 relative overflow-hidden",
    iconWrapperClass: "shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5",
    iconImgClass: "w-4 h-4",
    bodyTextClass: "text-[13px] leading-relaxed text-foreground/90",
    subtitleClass: "text-[10px] font-semibold uppercase tracking-wider text-primary",
    metaGap: "gap-2 mb-1",
    bodyMargin: "mb-4",
    bodyMeasure: "",
    skeletonRows: 3,
    boxShadowCard: "0 0 24px hsl(168 100% 42% / 0.08), inset 0 1px 0 hsl(0 0% 100% / 0.02)",
    borderAlpha: "0.18",
    gradientAlpha: "0.05",
    initialY: 8,
    duration: 0.3
  };
}
function Skeleton({ variant }) {
  const isHero = variant === "hero";
  const rows = isHero ? 4 : 3;
  const widths = isHero ? ["92%", "100%", "88%", "76%"] : ["100%", "92%", "70%"];
  const rowHeight = isHero ? "h-[14px]" : "h-3";
  const iconSize = isHero ? "w-6 h-6" : "w-5 h-5";
  const iconLabel = isHero ? "h-3 w-32" : "h-3 w-28";
  const cardPadding = isHero ? "px-5 py-4 mb-6" : "px-4 py-3 mb-4";
  const iconRowMargin = isHero ? "mb-3" : "mb-2";
  const shadow = isHero ? "0 0 32px hsl(168 100% 42% / 0.05)" : "0 0 24px hsl(168 100% 42% / 0.04)";
  return /* @__PURE__ */ jsxs2(
    "div",
    {
      className: `w-full rounded-xl ${cardPadding}`,
      style: {
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border-subtle)",
        boxShadow: shadow
      },
      children: [
        /* @__PURE__ */ jsxs2("div", { className: `flex items-center gap-2 ${iconRowMargin}`, children: [
          /* @__PURE__ */ jsx2("div", { className: `skeleton-shimmer ${iconSize} rounded-full` }),
          /* @__PURE__ */ jsx2("div", { className: `skeleton-shimmer h-3 ${iconLabel.split(" ")[1]} rounded` })
        ] }),
        /* @__PURE__ */ jsx2("div", { className: "space-y-2", children: Array.from({ length: rows }, (_, i) => /* @__PURE__ */ jsx2(
          "div",
          {
            className: `skeleton-shimmer ${rowHeight} rounded`,
            style: { width: widths[i] }
          },
          i
        )) })
      ]
    }
  );
}
function AmbientBriefPanel({
  entityKey,
  fetchBrief,
  shouldRender,
  variant = "standard",
  subtitle,
  metaLabel,
  minBriefLength = 40,
  softRevalidateAfterMinutes,
  iconSrc,
  className = ""
}) {
  const [state, setState] = useState2("loading");
  const [brief, setBrief] = useState2("");
  const [generatedAt, setGeneratedAt] = useState2(null);
  const [refreshing, setRefreshing] = useState2(false);
  const cancelledRef = useRef2(false);
  const effectiveSubtitle = subtitle ?? (variant === "hero" ? "Cody \xB7 Today" : "Cody");
  const effectiveMetaLabel = metaLabel ?? (variant === "hero" ? "Generated" : "Updated");
  const effectiveRevalidate = softRevalidateAfterMinutes ?? (variant === "hero" ? 0 : 30);
  const tokens2 = tokensFor(variant);
  async function load(forceRefresh) {
    try {
      if (shouldRender && !forceRefresh) {
        const ok = await shouldRender();
        if (cancelledRef.current) return;
        if (!ok) {
          setState("hidden");
          return;
        }
      }
      const data = await fetchBrief(forceRefresh);
      if (cancelledRef.current) return;
      const text = (data?.brief ?? "").trim();
      if (!data || !text || text.length < minBriefLength) {
        setState("hidden");
        return;
      }
      setBrief(text);
      setGeneratedAt(data.generated_at ?? null);
      setState("loaded");
      if (effectiveRevalidate > 0 && data.cached && ageInMinutes(data.generated_at) > effectiveRevalidate) {
        setTimeout(() => {
          if (!cancelledRef.current) load(true);
        }, 100);
      }
    } catch (err) {
      console.error("[AmbientBriefPanel] load failed:", err);
      if (!cancelledRef.current) setState("hidden");
    }
  }
  useEffect2(() => {
    cancelledRef.current = false;
    setState("loading");
    setBrief("");
    setGeneratedAt(null);
    if (!entityKey) {
      setState("hidden");
      return;
    }
    load(false);
    return () => {
      cancelledRef.current = true;
    };
  }, [entityKey]);
  async function handleRefresh() {
    if (refreshing) return;
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }
  if (state === "hidden") return null;
  if (state === "loading") return /* @__PURE__ */ jsx2(Skeleton, { variant });
  return /* @__PURE__ */ jsx2(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsx2(
    motion.div,
    {
      initial: { opacity: 0, y: tokens2.initialY },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0 },
      transition: { duration: tokens2.duration, ease: [0.23, 1, 0.32, 1] },
      className: `${tokens2.cardClass} ${className}`,
      style: {
        background: `linear-gradient(135deg, hsl(168 100% 42% / ${tokens2.gradientAlpha}), transparent ${variant === "hero" ? "55%" : "60%"}), hsl(var(--card))`,
        border: `1px solid hsl(168 100% 42% / ${tokens2.borderAlpha})`,
        boxShadow: tokens2.boxShadowCard
      },
      children: /* @__PURE__ */ jsxs2("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsx2(
          "div",
          {
            className: tokens2.iconWrapperClass,
            style: {
              background: `hsl(168 100% 42% / ${variant === "hero" ? "0.14" : "0.12"})`,
              border: `1px solid hsl(168 100% 42% / ${variant === "hero" ? "0.28" : "0.25"})`
            },
            children: /* @__PURE__ */ jsx2("img", { src: iconSrc, alt: "", className: tokens2.iconImgClass })
          }
        ),
        /* @__PURE__ */ jsxs2("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxs2("div", { className: `flex items-center ${tokens2.metaGap}`, children: [
            /* @__PURE__ */ jsx2("span", { className: tokens2.subtitleClass, children: effectiveSubtitle }),
            /* @__PURE__ */ jsx2(Sparkles, { className: variant === "hero" ? "w-3 h-3 text-primary/60" : "w-2.5 h-2.5 text-primary/60" }),
            /* @__PURE__ */ jsx2("span", { className: "text-[10px] text-muted-foreground/70", children: generatedAt ? `${effectiveMetaLabel} ${formatRelativeTime(generatedAt)}` : effectiveMetaLabel }),
            /* @__PURE__ */ jsxs2(
              "button",
              {
                onClick: handleRefresh,
                disabled: refreshing,
                "aria-label": "Refresh brief",
                className: "ml-auto text-[10px] text-muted-foreground/60 hover:text-primary transition-colors flex items-center gap-1 disabled:opacity-50",
                children: [
                  refreshing ? /* @__PURE__ */ jsx2(Loader2, { className: "w-3 h-3 animate-spin" }) : /* @__PURE__ */ jsx2(RefreshCw, { className: "w-3 h-3" }),
                  refreshing ? "Refreshing" : "Refresh"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx2("p", { className: tokens2.bodyTextClass, children: brief })
        ] })
      ] })
    },
    brief
  ) });
}
export {
  AmbientBriefPanel,
  CODY_PRODUCTS,
  ProductSwitcher,
  createCodySupabaseClient,
  tokens
};
