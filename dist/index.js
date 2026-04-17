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
export {
  CODY_PRODUCTS,
  ProductSwitcher,
  createCodySupabaseClient,
  tokens
};
