// Design tokens — keep in sync with tokens.css
export const tokens = {
  color: {
    // Primary brand
    primary: 'hsl(168, 100%, 36%)',
    primaryDark: 'hsl(168, 100%, 42%)',
    cta: 'hsl(16, 100%, 60%)',

    // Backgrounds (dark mode default)
    background: 'hsl(222, 35%, 6%)',
    backgroundElevated: 'hsl(222, 30%, 9%)',
    card: 'hsl(222, 25%, 11%)',

    // Text
    foreground: 'hsl(0, 0%, 98%)',
    muted: 'hsl(0, 0%, 63%)',
    subtle: 'hsl(0, 0%, 45%)',

    // Semantic
    success: 'hsl(142, 76%, 45%)',
    warning: 'hsl(38, 92%, 50%)',
    destructive: 'hsl(0, 72%, 51%)',
    info: 'hsl(199, 89%, 48%)',
  },

  font: {
    display: '"Satoshi", system-ui, sans-serif',
    body: '"General Sans", system-ui, sans-serif',
    mono: '"JetBrains Mono", "Fira Code", monospace',
  },

  radius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },

  shadow: {
    premium: '0 4px 24px -4px hsl(0 0% 0% / 0.15)',
    premiumLg: '0 12px 48px -8px hsl(0 0% 0% / 0.25)',
    tealGlow: '0 0 24px hsl(168 100% 36% / 0.3)',
    orangeGlow: '0 0 24px hsl(16 100% 60% / 0.3)',
  },
} as const;
