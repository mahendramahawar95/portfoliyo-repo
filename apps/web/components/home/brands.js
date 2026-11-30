import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { LogoMarquee } from "@repo/ui";
import { Section } from "../shared/section/section";
import { Badge } from "../shared/badge/badge";
import { SectionHeading } from "../shared/section-heading/section-heading";
export default function Marquee() {
    return (_jsx(Section, { className: "", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "text-center", children: [_jsx(Badge, { text: " Trusted Partners" }), _jsx(SectionHeading, { align: "center", descClass: "text-h5", heading: "", description: "We partner with visionary brands across diverse industries - from e-commerce and healthcare to fintech and real estate. Leading companies trust Fullstack web to shape their digital future.", headingClass: "mb-4 mt-4 font-bold tracking-tight text-primary-dark max-w-[738px]", className: "mb-0" })] }), _jsxs("div", { className: "mx-auto max-w-default", children: [_jsx("p", { className: "mb-xl text-center text-kicker font-bold uppercase tracking-kicker text-content-secondary", children: "Trusted Partners" }), _jsx(LogoMarquee, { logos: [
                                { name: "Partner One", src: "/logo-brand.jpg" },
                                {
                                    name: "Partner Two",
                                    src: "/logo-brand.jpg",
                                    href: "https://example.com",
                                },
                                // ...
                            ] })] })] }) }));
}
