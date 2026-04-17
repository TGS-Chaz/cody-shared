declare const tokens: {
    readonly color: {
        readonly primary: "hsl(168, 100%, 36%)";
        readonly primaryDark: "hsl(168, 100%, 42%)";
        readonly cta: "hsl(16, 100%, 60%)";
        readonly background: "hsl(222, 35%, 6%)";
        readonly backgroundElevated: "hsl(222, 30%, 9%)";
        readonly card: "hsl(222, 25%, 11%)";
        readonly foreground: "hsl(0, 0%, 98%)";
        readonly muted: "hsl(0, 0%, 63%)";
        readonly subtle: "hsl(0, 0%, 45%)";
        readonly success: "hsl(142, 76%, 45%)";
        readonly warning: "hsl(38, 92%, 50%)";
        readonly destructive: "hsl(0, 72%, 51%)";
        readonly info: "hsl(199, 89%, 48%)";
    };
    readonly font: {
        readonly display: "\"Satoshi\", system-ui, sans-serif";
        readonly body: "\"General Sans\", system-ui, sans-serif";
        readonly mono: "\"JetBrains Mono\", \"Fira Code\", monospace";
    };
    readonly radius: {
        readonly sm: "0.25rem";
        readonly md: "0.5rem";
        readonly lg: "0.75rem";
        readonly xl: "1rem";
    };
    readonly shadow: {
        readonly premium: "0 4px 24px -4px hsl(0 0% 0% / 0.15)";
        readonly premiumLg: "0 12px 48px -8px hsl(0 0% 0% / 0.25)";
        readonly tealGlow: "0 0 24px hsl(168 100% 36% / 0.3)";
        readonly orangeGlow: "0 0 24px hsl(16 100% 60% / 0.3)";
    };
};

export { tokens };
