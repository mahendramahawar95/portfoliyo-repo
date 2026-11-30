import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@repo/ui/lib/cn";
export function Badge({ className = "", text, ...props }) {
    return (_jsxs("span", { className: cn(`w-fit uppercase text-xs font-medium inline-flex items-center gap-2 rounded-full bg-white px-4 py-2  ${className}`), ...props, children: [_jsx("span", { className: "size-2 rounded-full bg-accent", "aria-hidden": "true" }), _jsx("span", { className: "text-xs font-medium uppercase tracking-widest text-muted", children: text })] }));
}
