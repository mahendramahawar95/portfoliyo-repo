import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from "../shared/badge/badge";
import { SectionHeading } from "../shared/section-heading/section-heading";
import { Section } from "../shared/section/section";
const defaultStats = [
    {
        label: "Products",
        value: "110+",
        description: "Digital products launched across industries",
    },
    {
        label: "Experience",
        value: "10+",
        description: "Years of design-led development",
    },
    {
        label: "Partners",
        value: "70+",
        description: "Customers served worldwide",
    },
];
export function ImpactDelivery({ stats = defaultStats }) {
    return (_jsx(Section, { className: "", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "text-center", children: [_jsx(Badge, { text: "Impact & Delivery" }), _jsx(SectionHeading, { align: "center", descClass: "", heading: "We build products that matter.", description: "Thoughtful design, clean full-stack engineering, and AI where it actually helps - from the first prototype to post-launch growth. Web, mobile, or smarter digital interfaces: we think with you and build for what\u2019s next.", headingClass: "mb-4 mt-4 font-bold tracking-tight text-primary-dark max-w-[738px]", className: "mb-3xl" })] }), _jsx("div", { className: "grid grid-cols-1 overflow-hidden rounded-panel border border-trust-blue/18 bg-linear-105 from-ink-900 from-0% via-ink-800 via-55% to-ink-700 text-white inset-shadow-2xs inset-shadow-white/5 sm:grid-cols-3 rtl:bg-linear-255", children: stats.map((stat, i) => (_jsxs("div", { style: { animationDelay: `${i * 120}ms` }, className: "relative flex animate-fade-up flex-col gap-xs px-lg py-xl transition-colors duration-300 hover:bg-trust-blue/8 max-sm:not-last:border-b max-sm:not-last:border-white/10 after:absolute after:inset-y-[18%] after:end-0 after:hidden after:w-px after:bg-white/12 sm:not-last:after:block", children: [_jsx("span", { className: "text-kicker font-bold uppercase tracking-kicker text-trust-blue", children: stat.label }), _jsx("span", { className: "text-h2 font-bold leading-none tabular-nums", children: stat.value }), _jsx("p", { className: "max-w-[28ch] text-small text-white/70", children: stat.description })] }, stat.label))) })] }) }));
}
