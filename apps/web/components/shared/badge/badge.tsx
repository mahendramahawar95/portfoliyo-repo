import { cn } from "@repo/ui/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  /** Background color — any valid CSS color or var(--color-...) token */
  className?: string;
  /** Text color — any valid CSS color or var(--color-...) token */
  text?: string;
};

export function Badge({ className = "", text, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        `w-fit uppercase text-xs font-medium inline-flex items-center gap-2 rounded-full bg-white px-4 py-2  ${className}`,
      )}
      {...props}
    >
      <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
      <span className="text-xs font-medium uppercase tracking-widest text-muted">
        {text}
      </span>
    </span>
  );
}
