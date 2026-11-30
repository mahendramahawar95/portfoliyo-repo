import type { ReactNode } from "react";
export interface HeroSectionProps {
    badge?: string;
    heading?: ReactNode;
    texts?: string[];
    description?: ReactNode;
    /** Replace the default button (for example with a link-based CTA). */
    cta?: ReactNode;
    /** Replace the default gradient mesh + particle network. Pass `null` for none. */
    background?: ReactNode;
    className?: string;
}
export declare function HeroSection({ badge, heading, texts, description, cta, className, }: HeroSectionProps): import("react").JSX.Element;
//# sourceMappingURL=hero-section.d.ts.map