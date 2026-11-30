import type { ComponentPropsWithoutRef } from "react";
type BadgeProps = ComponentPropsWithoutRef<"span"> & {
    /** Background color — any valid CSS color or var(--color-...) token */
    className?: string;
    /** Text color — any valid CSS color or var(--color-...) token */
    text?: string;
};
export declare function Badge({ className, text, ...props }: BadgeProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=badge.d.ts.map