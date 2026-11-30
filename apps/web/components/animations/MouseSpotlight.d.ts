type MouseSpotlightProps = {
    /** Diameter of the main spotlight in px */
    size?: number;
    /** Main spotlight color as "r, g, b" */
    color?: string;
    /** Trailing secondary glow color as "r, g, b" (set to "" to disable) */
    trailColor?: string;
    /** Peak opacity of the glow (0-1) */
    intensity?: number;
    /** 0-1. Lower = smoother, more lag. 1 = no lag */
    follow?: number;
    /** CSS mix-blend-mode, e.g. "normal", "multiply", "screen", "soft-light" */
    blendMode?: React.CSSProperties["mixBlendMode"];
};
export default function MouseSpotlight({ size, color, trailColor, intensity, follow, blendMode, }: MouseSpotlightProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=MouseSpotlight.d.ts.map