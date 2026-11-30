"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import Link from "next/link";
import { useState } from "react";
import { navigation } from "./navigation";
export default function MobileMenu() {
    const [open, setOpen] = useState(false);
    return (_jsxs(_Fragment, { children: [_jsx("button", { className: "block xl:hidden h-11.5 w-11.5 cursor-pointer rounded-sm border-0 bg-primary text-white", onClick: () => setOpen(true), "aria-label": "Open Menu", children: "\u2630" }), open && (_jsxs(_Fragment, { children: [_jsx("div", { className: " fixed inset-0 bg-overlay", onClick: () => setOpen(false) }), _jsxs("aside", { className: "fixed top-0 right-0 w-80 max-w-full h-screen p-6 bg-white", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsx("h3", { children: "Menu" }), _jsx("button", { className: "border-0 bg-transparent", onClick: () => setOpen(false), children: "\u2715" })] }), _jsx("ul", { className: "margin-0 list-none padding-0", children: navigation.map((item) => (_jsx("li", { className: "border-b border-border", children: _jsx(Link, { className: "block py-3 text-base font-medium", href: item.href, children: item.label }) }, item.href))) }), _jsx(Link, { href: "/appointment", className: "flex mt-6 w-full justify-center height-12 text-center py-3 bg-primary text-white ", children: "Book Appointment" })] })] }))] }));
}
