import React from "react";
import "./orbit-cards.css";
export interface OrbitCardItem {
    id: string;
    title: string;
    description?: string;
    icon?: React.ReactNode;
    label?: string;
}
interface OrbitCardsProps {
    cards?: OrbitCardItem[];
    centerTitle?: string;
    centerSubtitle?: string;
    duration?: number;
    className?: string;
}
export declare function OrbitCards({ cards, centerTitle, centerSubtitle, duration, className, }: OrbitCardsProps): React.JSX.Element;
export default OrbitCards;
//# sourceMappingURL=OrbitCards.d.ts.map