import { HTMLAttributes, ReactNode } from "react";
export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  descClass?: string;
  headingClass?: string;
  badgeClass?: string;
  heading: ReactNode;
  description?: ReactNode;
  badge?: string;
  align?: "left" | "center";
}
export declare function SectionHeading({
  descClass,
  headingClass,
  heading,
  description,
  align,
  badge,
  className,
  ...props
}: SectionHeadingProps): import("react").JSX.Element;
//# sourceMappingURL=section-heading.d.ts.map
