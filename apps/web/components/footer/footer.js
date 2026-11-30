"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Input } from "@repo/ui";
import { Mail } from "lucide-react";
export default function Footer() {
    const [email, setEmail] = useState("");
    const handleSubscribe = (e) => {
        e.preventDefault();
        // console.log("Subscribed:", email);
    };
    const columns = [
        {
            heading: "Company",
            links: [
                "About Us",
                "Our Team",
                "Careers",
                "Blog & Insights",
                "Contact Us",
            ],
        },
        {
            heading: "Services",
            links: [
                "Full-Stack Development",
                "Web & Mobile Apps",
                "UI/UX Design",
                "Cloud & DevOps",
                "AI & Automation",
            ],
        },
        {
            heading: "Solutions",
            links: [
                "SaaS Platforms",
                "E-commerce",
                "Fintech Apps",
                "Enterprise Dashboards",
                "Legacy Modernization",
            ],
        },
        {
            heading: "Quick Links",
            links: [
                "Case Studies",
                "FAQs",
                "Privacy Policy",
                "Terms of Service",
                "Support",
            ],
        },
    ];
    return (_jsx("footer", { className: "border-t w-full border-border bg-background rounded-xl ", children: _jsxs("div", { className: "container  py-12", children: [_jsxs("div", { className: "flex flex-col lg:flex-row gap-10", children: [_jsxs("div", { className: "w-full lg:w-[30%]", children: [_jsx("h4", { className: "text-sm font-semibold mb-2", children: "Stay Updated" }), _jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Subscribe to our newsletter for engineering insights, product updates, and tips on building scalable software." }), _jsxs("form", { onSubmit: handleSubscribe, className: "space-y-3", children: [_jsx(Input, { type: "email", leftIcon: _jsx(Mail, { size: 16 }), placeholder: "Enter your email", value: email, onChange: (e) => setEmail(e.target.value), required: true }), _jsx("button", { type: "submit", className: "w-full rounded-lg bg-gradient-primary text-white font-medium h-10 hover:bg-gradient-secondary transition-all duration-300", children: "Subscribe" })] }), _jsxs("div", { className: "flex items-center gap-3 mt-6", children: [_jsx("a", { href: "#", className: "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors", children: _jsx(Mail, { size: 16 }) }), _jsx("a", { href: "#", className: "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors", children: _jsx(Mail, { size: 16 }) }), _jsx("a", { href: "#", className: "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors", children: _jsx(Mail, { size: 16 }) }), _jsx("a", { href: "#", className: "flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors", children: _jsx(Mail, { size: 16 }) })] })] }), _jsx("div", { className: "w-full lg:w-[70%]", children: _jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-8", children: columns.map((col) => (_jsxs("div", { children: [_jsx("h4", { className: "text-sm font-semibold mb-4", children: col.heading }), _jsx("ul", { className: "space-y-2.5", children: col.links.map((link) => (_jsx("li", { children: _jsx("a", { href: "#", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: link }) }, link))) })] }, col.heading))) }) })] }), _jsxs("div", { className: "mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-sm", children: [_jsxs("p", { className: "text-sm text-muted-foreground", children: ["\u00A9 ", new Date().getFullYear(), " YourCompany. All rights reserved."] }), _jsxs("div", { className: "flex items-center gap-6", children: [_jsx("a", { href: "#", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Privacy Policy" }), _jsx("a", { href: "#", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Terms of Service" }), _jsx("a", { href: "#", className: "text-sm text-muted-foreground hover:text-foreground transition-colors", children: "Cookies" })] })] })] }) }));
}
