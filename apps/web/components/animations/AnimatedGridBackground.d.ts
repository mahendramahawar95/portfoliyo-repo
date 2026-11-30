import "./animated-grid-background.css";
type AnimatedGridBackgroundProps = {
    /** "light" matches your white gradient mesh, "dark" suits dark sections */
    theme?: "light" | "dark";
    /** Grid cell size in px */
    cellSize?: number;
    /** Seconds for the grid to slide one cell. Higher = slower. */
    panDuration?: number;
    /** Turn the sliding grid off but keep the glows */
    pan?: boolean;
    className?: string;
};
export default function AnimatedGridBackground({ theme, cellSize, panDuration, pan, className, }: AnimatedGridBackgroundProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=AnimatedGridBackground.d.ts.map