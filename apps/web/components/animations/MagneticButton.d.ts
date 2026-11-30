import type { ComponentPropsWithoutRef } from "react";
import "./MagneticButton.css";
type MagneticButtonProps = ComponentPropsWithoutRef<"button"> & {
    /** Render as a link instead of a button */
    as?: "button" | "a";
    href?: string;
    /** How much the button follows the cursor (0-1). 0.3 = subtle */
    strength?: number;
    /** Extra movement of the label for a parallax feel (0-1) */
    labelStrength?: number;
    /** Extend the magnetic field this many px beyond the button edges */
    area?: number;
};
export default function MagneticButton({ children, className, as, strength, labelStrength, area, ...props }: MagneticButtonProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=MagneticButton.d.ts.map