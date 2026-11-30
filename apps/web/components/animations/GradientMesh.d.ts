type GradientMeshProps = {
    /** Blob colors (hex). Blobs cycle through this list. */
    colors?: string[];
    /** Base background color behind the blobs */
    background?: string;
    blobCount?: number;
    /** Animation speed multiplier */
    speed?: number;
    /** Blob size relative to the container's larger side (0.3–0.8 works well) */
    blobSize?: number;
    /** CSS blur in px applied on top for a smoother mesh look */
    blur?: number;
    /** A blob follows the cursor */
    mouseInteraction?: boolean;
    /** Film grain overlay (0 = off, ~0.08 is subtle) */
    grain?: number;
};
export default function GradientMesh({ colors, background, blobCount, speed, blobSize, blur, mouseInteraction, grain, }: GradientMeshProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=GradientMesh.d.ts.map