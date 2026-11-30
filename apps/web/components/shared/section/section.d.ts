import { HTMLAttributes } from "react";
interface SectionGradient {
  from: string;
  to: string;
}
export interface SectionProps extends HTMLAttributes<HTMLElement> {
  bg?: string;
  id?: string;
  gradient?: SectionGradient;
}
export declare function Section({
  bg,
  gradient,
  className,
  id,
  children,
  ...props
}: SectionProps): import("react").JSX.Element;
export {};
//# sourceMappingURL=section.d.ts.map
