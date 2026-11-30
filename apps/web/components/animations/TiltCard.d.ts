import type { CSSProperties, ReactNode } from "react";
import "./TiltCard.css";
type TiltCardProps = {
    children: ReactNode;
    className?: string;
    style?: CSSProperties;
    /** Maximum tilt in degrees on each axis */
    maxTilt?: number;
    /** CSS perspective in px (lower = more dramatic) */
    perspective?: number;
    /** Scale applied while hovering */
    scale?: number;
    /** Show a soft light that follows the cursor */
    glare?: boolean;
    /** Invert the tilt direction */
    reverse?: boolean;
};
export default function TiltCard({ children, className, style, maxTilt, perspective, scale, glare, reverse, }: TiltCardProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=TiltCard.d.ts.map