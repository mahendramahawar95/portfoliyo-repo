import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Bot, Cloud, Code2, Layers, Palette, Server, Smartphone, } from "lucide-react";
import { cn } from "@repo/ui/lib/cn";
const icon = "size-4";
const defaultRings = [
    {
        size: 64,
        duration: 45,
        reverse: true,
        offset: 30,
        items: [
            {
                title: "AI & Automation",
                description: "Data intelligence built into the product.",
                icon: _jsx(Bot, { className: icon }),
                tone: "orange",
            },
            {
                title: "Cloud & DevOps",
                description: "CI/CD and monitoring from day one.",
                icon: _jsx(Cloud, { className: icon }),
                tone: "blue",
            },
            {
                title: "API & Backend",
                description: "Secure, well-documented services.",
                icon: _jsx(Server, { className: icon }),
                tone: "blue",
            },
        ],
    },
    {
        size: 100,
        duration: 70,
        items: [
            {
                title: "Full-Stack Development",
                description: "Web products built end to end.",
                icon: _jsx(Code2, { className: icon }),
                tone: "blue",
            },
            {
                title: "UI/UX Design",
                description: "Interfaces people adopt quickly.",
                icon: _jsx(Palette, { className: icon }),
                tone: "orange",
            },
            {
                title: "Mobile Apps",
                description: "iOS and Android from one codebase.",
                icon: _jsx(Smartphone, { className: icon }),
                tone: "blue",
            },
            {
                title: "SaaS Platforms",
                description: "Multi-tenant products that scale.",
                icon: _jsx(Layers, { className: icon }),
                tone: "orange",
            },
        ],
    },
];
const tones = {
    blue: {
        border: "border-trust-blue/20",
        icon: "bg-trust-blue/12 text-trust-blue-dark",
    },
    orange: {
        border: "border-trust-orange/20",
        icon: "bg-trust-orange/12 text-trust-orange-dark",
    },
};
/** Position on the ring as percentages, starting from the top. */
function position(index, total, offset = 0) {
    const angle = ((offset + (360 / total) * index - 90) * Math.PI) / 180;
    return {
        left: `${(50 + 50 * Math.cos(angle)).toFixed(3)}%`,
        top: `${(50 + 50 * Math.sin(angle)).toFixed(3)}%`,
    };
}
function OrbitCard({ item, reverse }) {
    const tone = tones[item.tone ?? "blue"];
    const Tag = item.href ? "a" : "div";
    return (_jsxs(Tag, { ...(item.href ? { href: item.href } : {}), title: item.title, className: cn("flex items-center gap-2.5 rounded-full border bg-white/85 p-1.5 shadow-tcard backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-40 sm:rounded-card sm:p-3", tone.border), children: [_jsx("span", { "aria-hidden": "true", className: cn("grid size-9 shrink-0 place-items-center rounded-pill", tone.icon), children: item.icon }), _jsxs("span", { className: "sr-only min-w-0 sm:not-sr-only", children: [_jsx("span", { className: "block text-small font-semibold leading-tight text-foreground", children: item.title }), _jsx("span", { className: "mt-0.5 line-clamp-2 block text-xs leading-snug text-content-secondary", children: item.description })] })] }));
}
export function ServicesOrbit({ rings = defaultRings, centerTitle = "What we build", centerText = "Design, engineering and AI, from first prototype to growth.", className, }) {
    return (_jsx("div", { role: "group", "aria-label": "Our capabilities", className: cn("group/orbit mx-auto w-full p-6 sm:p-20", className), children: _jsxs("div", { className: "relative isolate aspect-square w-full", children: [rings.map((ring, r) => {
                    const pause = "group-hover/orbit:[animation-play-state:paused] group-focus-within/orbit:[animation-play-state:paused]";
                    const direction = ring.reverse ? "[animation-direction:reverse]" : "";
                    return (_jsx("div", { role: "list", style: {
                            width: `${ring.size}%`,
                            height: `${ring.size}%`,
                            "--orbit-duration": `${ring.duration}s`,
                        }, className: cn("absolute inset-0 m-auto animate-orbit rounded-full border border-dashed border-ink-900/15", direction, pause), children: ring.items.map((item, i) => (_jsx("div", { role: "listitem", style: position(i, ring.items.length, ring.offset), className: "absolute -translate-x-1/2 -translate-y-1/2", children: _jsx("div", { className: cn("animate-orbit-counter", direction, pause), children: _jsx(OrbitCard, { item: item, reverse: ring.reverse }) }) }, item.title))) }, r));
                }), _jsxs("div", { className: "absolute inset-0 z-10 m-auto flex size-[30%] flex-col items-center justify-center rounded-full bg-linear-155 from-ink-900 via-ink-800 to-ink-700 p-2 text-center text-white shadow-lg before:pointer-events-none before:absolute before:-inset-2 before:animate-glow before:rounded-full before:border before:border-trust-blue/30 sm:p-4 sm:before:-inset-3", children: [_jsx("span", { className: "text-xs font-semibold leading-tight sm:text-h5", children: centerTitle }), _jsx("span", { className: "mt-1 hidden max-w-[16ch] text-xs leading-snug text-white/70 sm:block", children: centerText })] })] }) }));
}
