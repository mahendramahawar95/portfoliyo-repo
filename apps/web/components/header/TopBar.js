import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";
import { FacebookIcon } from "../icons/FacebookIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { LinkedInIcon } from "../icons/LinkedInIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import { Clock, Mail, Phone } from "lucide-react";
export default function TopBar() {
    const socialClass = "flex h-[25px] w-[25px] items-center justify-center rounded-full bg-black text-white transition-all duration-500";
    return (_jsx("div", { className: "bg-surface-secondary border-b border-border lg:flex hidden", "aria-label": "Top Bar", children: _jsx("div", { className: "container mx-auto px-4", children: _jsxs("div", { className: "flex justify-between items-center h-10", children: [_jsxs("div", { className: "*:flex *:items-center *:gap-1  flex gap-sm items-center text-sm *:text-sm *:text-text-secondary *:no-underline", children: [_jsxs("a", { href: "tel:+18001234567", children: [_jsx(Phone, { className: "size-4  text-primary" }), "+1 (800) 123 4567"] }), _jsxs("a", { href: "mailto:info@fulstackdev.com", children: [_jsx(Mail, { className: "size-4  text-primary" }), "info@fulstack.com"] }), _jsxs("span", { children: [_jsx(Clock, { className: "size-4  text-primary" }), "Mon - Sat : 8:00 AM - 8:00 PM"] })] }), _jsxs("ul", { className: "flex items-center gap-3.5", children: [_jsx("li", { children: _jsx(Link, { href: "/", className: `${socialClass} hover:bg-blue-600 hover:text-white`, children: _jsx(FacebookIcon, { className: "size-3" }) }) }), _jsx("li", { children: _jsx(Link, { href: "/", className: `${socialClass} hover:bg-sky-500 hover:text-white`, children: _jsx(TwitterIcon, { className: "size-3" }) }) }), _jsx("li", { children: _jsx(Link, { href: "/", className: `${socialClass} hover:bg-blue-700 hover:text-white`, children: _jsx(LinkedInIcon, { className: "size-3" }) }) }), _jsx("li", { children: _jsx(Link, { href: "/", className: `${socialClass} hover:bg-pink-500 hover:text-white`, children: _jsx(InstagramIcon, { className: "size-3" }) }) })] })] }) }) }));
}
