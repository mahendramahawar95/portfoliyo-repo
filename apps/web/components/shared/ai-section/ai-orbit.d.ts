import type { ReactNode } from "react";
export interface AiSignal {
    label: string;
    value: string;
    sub: string;
    /** Position inside the stage, for example "top-[8%] start-[4%]". */
    position: string;
}
export interface AiCapability {
    label: string;
    href: string;
}
export interface AiSectionProps {
    badge?: string;
    heading?: ReactNode;
    description?: ReactNode;
    /** Replace the default buttons. */
    actions?: ReactNode;
    signals?: AiSignal[];
    capabilities?: AiCapability[];
    className?: string;
}
export default function AiOrbitSection({ signals, className }: AiSectionProps): import("react").JSX.Element;
//# sourceMappingURL=ai-orbit.d.ts.map