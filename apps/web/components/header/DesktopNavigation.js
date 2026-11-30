import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { navigation } from "./navigation";
export default function DesktopNavigation() {
    return (_jsx("ul", { className: "m-0 hidden list-none items-center gap-8 p-0 xl:flex", children: navigation.map((item) => {
            const hasChildren = !!item.children?.length;
            // const isWide = (item.children?.length ?? 0) > 6;
            return (_jsx("li", { className: "group relative", children: _jsxs(Link, { href: item.href, className: "inline-flex items-center gap-1 py-2 font-medium text-foreground no-underline transition-colors duration-300 hover:text-primary", children: [item.label, hasChildren && (_jsx(ChevronDown, { "aria-hidden": "true", className: "size-3.5 text-content-secondary transition-transform duration-300 group-hover:rotate-180 group-hover:text-primary group-focus-within:rotate-180" }))] }) }, item.href));
        }) }));
}
