import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import Image from "next/image";
// import { Hero, Button } from "@repo/ui";
import { Button } from "@repo/ui";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Section } from "../shared/section/section";
export default function Banner() {
    return (_jsxs(Section, { className: "relative overflow-hidden glass-panel w-full", children: [_jsx(Image, { src: "/bg-banner-2.png", alt: "", fill: true, priority: true, className: "object-cover object-top top-0! bottom-auto! h-[86%]!" }), _jsxs("div", { className: "container relative z-10 grid grid-cols-1 gap-2xl py-2xl pb-0 lg:grid-cols-[1.1fr_0.9fr]", children: [_jsxs("div", { className: "flex flex-col items-start", children: [_jsx("span", { className: "block text-sm uppercase font  mt-0 font-semibold  text-primary ", children: "hello, I'am" }), _jsx("h2", { className: "text-display mb-3 font-bold tracking-tight text-foreground", children: "Mahendra kumar" }), _jsx("h2", { className: "block text-h2  mt-0 font-bold bg-linear-to-r from-primary via-secondary to-primary-light bg-clip-text text-transparent", children: "Full-Stack Developer & Digital Solutions Partner" }), _jsx("p", { className: "max-w-[46ch] text-body-lg text-content-secondary", children: "I build fast, scalable, SEO-friendly web applications that turn ideas into reliable digital products." }), _jsxs("div", { className: "mt-sm flex flex-wrap items-center gap-sm", children: [_jsxs(Button, { variant: "primary", className: "text-background", children: ["Book an Appointment", _jsx(ArrowRight, { className: "size-icon", "aria-hidden": "true" })] }), _jsx(Button, { variant: "outline", children: "Explore Departments" })] })] }), _jsx("div", { className: "right-colounm rounded-[20%_20%_40%_5%] shadow-xl shadow-primary/35", children: _jsx(Image, { src: "/developer.png", alt: "developer", height: 200, width: 200, className: "  inset-0  object-fit " }) })] })] }));
}
