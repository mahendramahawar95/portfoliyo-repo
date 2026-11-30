import type { ReactNode } from "react";
type Tone = "blue" | "orange";
export interface OrbitItem {
    title: string;
    description: string;
    icon: ReactNode;
    href?: string;
    tone?: Tone;
}
export interface OrbitRing {
    items: OrbitItem[];
    /** Ring diameter as a percentage of the orbit area. */
    size: number;
    /** Seconds for one full turn. */
    duration: number;
    /** Spin the opposite way. */
    reverse?: boolean;
    /** Rotate the starting positions, in degrees. */
    offset?: number;
}
export interface ServicesOrbitProps {
    rings?: OrbitRing[];
    centerTitle?: string;
    centerText?: string;
    className?: string;
}
export declare function ServicesOrbit({ rings, centerTitle, centerText, className, }: ServicesOrbitProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=services-orbit.d.ts.map