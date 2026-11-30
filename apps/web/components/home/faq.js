// apps/web/components.tsx
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { SectionHeading } from "../shared/section-heading/section-heading";
import { ArrowRight } from "lucide-react";
import { Section } from "../shared/section/section";
import { Badge } from "../shared/badge/badge";
// Only the first item comes from your markup. Replace the rest with real answers.
const defaultFaqs = [
    {
        question: "What services does Fullstack offer?",
        answer: "We design and engineer digital products end to end: UI/UX, AI-powered web and mobile apps, cloud engineering, SaaS platforms, and product strategy. Engagements can cover a single capability or the full build.",
    },
    {
        question: "How long does a typical project take?",
        answer: "A focused first release usually takes 8 to 12 weeks. Larger platforms are planned in phases, so you ship something useful early and keep improving it.",
    },
    {
        question: "Can you work with our existing team and codebase?",
        answer: "Yes. We can embed with your team, take over a legacy stack in stages, or build alongside you with clear ownership and regular demos.",
    },
    {
        question: "How do you handle security and compliance?",
        answer: "Secure workflows, access controls, and automated checks are built in from day one, not added at the end. We can align with your industry's compliance requirements.",
    },
    {
        question: "What happens after launch?",
        answer: "We offer monitoring, maintenance, and growth support, including performance tuning and new features, on a retainer or as needed.",
    },
];
export function Faq({ items = defaultFaqs }) {
    const baseId = useId();
    const [open, setOpen] = useState(0);
    return (_jsx(Section, { className: "", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "text-center", children: [_jsx(Badge, { text: "Faq" }), _jsx(SectionHeading, { align: "center", descClass: "", heading: "Questions we hear often.", description: "Straight answers on how we partner, build, and ship - so you know what working with Fullstack looks like.", headingClass: "mb-4 mt-4 font-bold tracking-tight text-primary-dark max-w-[738px]", className: "mb-3xl" })] }), _jsx("div", { className: "", children: _jsx("div", { className: " flex flex-col gap-3", children: items.map((item, i) => {
                            const isOpen = open === i;
                            const buttonId = `${baseId}-button-${i}`;
                            const panelId = `${baseId}-panel-${i}`;
                            return (_jsxs("div", { "data-open": isOpen, style: { animationDelay: `${i * 100}ms` }, className: "group relative animate-fade-up overflow-hidden rounded-[1.15rem] border border-ink-900/10 bg-linear-135 from-white/78 to-[rgb(236_246_252/0.55)] inset-shadow-2xs inset-shadow-white/65 transition-[border-color,box-shadow] duration-300 data-[open=true]:border-trust-blue/35 hover:border-trust-blue/35 data-[open=true]:bg-linear-145 data-[open=true]:from-white/92 data-[open=true]:to-[rgb(227_244_252/0.85)] data-[open=true]:shadow-[0_14px_32px_rgb(3_167_255/0.08)] data-[open=true]:inset-shadow-white/90", children: [_jsx("span", { "aria-hidden": "true", className: "pointer-events-none absolute inset-y-[18%] inset-s-0 w-0.75 rounded-e-[3px] bg-linear-180 from-trust-blue to-trust-blue-dark opacity-0 transition-[top,bottom,opacity] duration-300 group-data-[open=true]:inset-y-[12%] group-data-[open=true]:opacity-100" }), _jsx("h3", { children: _jsxs("button", { type: "button", id: buttonId, "aria-expanded": isOpen, "aria-controls": panelId, onClick: () => setOpen(isOpen ? null : i), className: "flex w-full cursor-pointer items-center gap-sm px-5 py-4 text-start", children: [_jsx("span", { "aria-hidden": "true", className: "group-hover:border-trust-blue/35 inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-[0.7rem] border border-ink-900/8 px-1.8 text-sm font-bold tracking-widest font-[Manrope,Arial,Helvetica,sans-serif] transition-colors duration-250 group-data-[open=true]:border-trust-blue/28 group-data-[open=true]:bg-trust-blue/12 group-data-[open=true]:text-trust-blue-dark", children: String(i + 1).padStart(2, "0") }), _jsx("h6", { className: "flex-1 text-h6 font-semibold text-foreground", children: item.question }), _jsx("span", { "aria-hidden": "true", className: "relative group-hover:border-trust-blue/35 size-sm min-h-8 min-w-8 shrink-0 rounded-full border border-ink-900/14 bg-white/75 text-ink-900 transition-colors duration-300 before:absolute before:inset-0 before:m-auto before:h-0.5 before:w-3.5 before:rounded-full before:bg-current after:absolute after:inset-0 after:m-auto after:h-0.5 after:w-3.5 after:rotate-90 after:rounded-full after:bg-current after:transition-transform after:duration-350 after:ease-smooth group-data-[open=true]:border-ink-900 group-data-[open=true]:bg-ink-900 group-data-[open=true]:text-white group-data-[open=true]:after:rotate-0" })] }) }), _jsx("div", { id: panelId, role: "region", "aria-labelledby": buttonId, className: `grid transition-[grid-template-rows] duration-350 ease-smooth ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`, children: _jsx("div", { className: `min-h-0 overflow-hidden transition-[visibility] duration-350 ${isOpen ? "visible" : "invisible"}`, children: _jsx("p", { className: "  pl-19 pb-5 text-small leading-relaxed text-foreground/75 sm:ps-18.4", children: item.answer }) }) })] }, item.question));
                        }) }) }), _jsx("div", { className: "mt-10 text-center", children: _jsxs("a", { href: "#", className: "group inline-flex items-center gap-2 text-small font-semibold text-trust-blue", children: ["Still have a question?", _jsx(ArrowRight, { className: "group-hover:translate-x-1 rtl:group-hover:-translate-x-1" })] }) })] }) }));
}
