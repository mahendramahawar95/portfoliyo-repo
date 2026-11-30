import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "@repo/ui/lib/cn";
export function Section({ bg, gradient, className, id, children, ...props }) {
    return (_jsx("section", { className: cn("w-full py-2xl", className, bg, gradient), id: id, ...props, children: children }));
}
