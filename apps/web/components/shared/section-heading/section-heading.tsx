import { cn } from "@repo/ui/lib/cn";
import { HTMLAttributes, ReactNode } from "react";
import { Badge } from "../badge/badge";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  descClass?: string;
  headingClass?: string;
  badgeClass?: string;
  heading?: ReactNode;
  description?: ReactNode;
  badge?: string;
  flexRow?: boolean;
  badgeSecond?: boolean;
  align?: "left" | "center";
}

export function SectionHeading({
  descClass,
  headingClass,
  heading,
  description,
  align = "left",
  badge,
  className,
  flexRow,
  badgeSecond,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-md mb-xl",
        align === "center" && "items-center text-center",
        flexRow === true &&
          "lg:flex-row lg:tems-end  wrap-break-word lg:grid-cols-2 lg:justify-between lg:items-end",
        className,
      )}
      {...props}
    >
      <div className="wrapper">
        {badge && (
          <Badge
            className={`${badgeSecond === true && "bg-fadeBg border-border-2 border"} mb-sm`}
            text={badge}
          />
        )}
        {heading && (
          <h2
            className={cn(
              "text-h2 font-bold tracking-tight text-dark dot-after",
              headingClass,
            )}
          >
            {heading}
          </h2>
        )}
      </div>

      {description && (
        <p
          className={cn(
            "max-w-[60ch] text-lg text-content-secondary",
            flexRow === true && "lg:max-w-130",
            descClass,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
