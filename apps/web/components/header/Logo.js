import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";
import { Cpu } from "lucide-react";
export default function Logo() {
    return (_jsxs(Link, { href: "/", className: "flex items-center  text-lg font-bold no-underline transition-colors duration-300 text-primary", children: [_jsx(Cpu, { className: "size-10 mr-2 text-primary" }), " Fullstack", _jsx("span", { className: "text-blue-500", children: "Dev" })] }));
}
