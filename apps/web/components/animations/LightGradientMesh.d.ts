type LightGradientMeshProps = {
    /** Light base color behind the gradients */
    background?: string;
    /** Animation speed multiplier */
    speed?: number;
    /** Size of the circles relative to the container's larger side */
    size?: number;
    /** Horizontal center of the orange (left) and blue (right) circles, 0-1 */
    orangeX?: number;
    blueX?: number;
    /** How far each circle drifts (0-1 of container). Keep small to preserve the gap. */
    drift?: number;
    /** Optional extra CSS blur in px (gradients are already soft) */
    blur?: number;
};
export default function LightGradientMesh({ background, speed, size, orangeX, blueX, drift, blur, }: LightGradientMeshProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=LightGradientMesh.d.ts.map