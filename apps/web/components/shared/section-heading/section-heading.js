import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@repo/ui/lib/cn";
import { Badge } from "../badge/badge";
export function SectionHeading({ descClass, headingClass, heading, description, align = "left", badge, className, ...props }) {
    return (_jsxs("div", { className: cn("flex flex-col gap-md ", align === "center" && "items-center text-center", className), ...props, children: [badge && (_jsx(Badge, { text: badge })), _jsx("h2", { className: cn("text-h2 font-bold tracking-tight text-dark", headingClass), children: heading }), description && (_jsx("p", { className: cn("max-w-[60ch] text-lg text-primary-dark/75", descClass), children: description }))] }));
}
