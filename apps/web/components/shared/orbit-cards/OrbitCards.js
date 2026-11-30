import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "./orbit-cards.css";
const defaultCards = [
    {
        id: "01",
        title: "React.js",
        description: "Modern UI development",
        icon: "⚛️",
        label: "Frontend",
    },
    {
        id: "02",
        title: "Next.js",
        description: "Full-stack framework",
        icon: "▲",
        label: "Framework",
    },
    {
        id: "03",
        title: "Node.js",
        description: "Backend development",
        icon: "🟢",
        label: "Backend",
    },
    {
        id: "04",
        title: "TypeScript",
        description: "Type-safe development",
        icon: "TS",
        label: "Language",
    },
    {
        id: "05",
        title: "Tailwind CSS",
        description: "Beautiful interfaces",
        icon: "🎨",
        label: "Styling",
    },
    {
        id: "06",
        title: "PostgreSQL",
        description: "Reliable databases",
        icon: "🐘",
        label: "Database",
    },
];
export function OrbitCards({ cards = defaultCards, centerTitle = "DIGITAL", centerSubtitle = "ECOSYSTEM", duration = 24, className = "", }) {
    return (_jsx("div", { className: `orbit-section orbit relative ${className}`, children: _jsxs("div", { className: "orbit-scene", style: {
                "--orbit-duration": `${duration}s`,
            }, children: [_jsx("div", { className: "orbit-ring orbit-ring--outer" }), _jsx("div", { className: "orbit-ring orbit-ring--inner" }), _jsx("span", { className: "orbit-dot", "aria-hidden": "true" }), _jsxs("div", { className: "absolute left-1/2 top-[50%] z-5 grid size-orbit-center -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/95 bg-orbit-center shadow-orbit-center ring-10 ring-white/25 backdrop-blur-[7px]", children: [_jsx("div", { "aria-hidden": "true", className: "absolute -inset-7.5 -z-1 rounded-full bg-radial-[circle] from-trust-blue/18 to-transparent to-69%" }), _jsxs("div", { className: "relative text-center", children: [_jsx("span", { "aria-hidden": "true", className: "mx-auto mb-3 block size-2.5 rounded-full bg-white shadow-orbit-dot" }), _jsx("h2", { className: "text-body-lg font-extrabold leading-none tracking-wide text-primary-dark", children: centerTitle }), _jsx("p", { className: "mt-1.5 text-kicker font-bold tracking-kicker text-trust-blue-dark", children: centerSubtitle })] })] }), cards.map((card, index) => (_jsx("div", { className: "orbit-card-position  left-full top-[50%]", style: {
                        "--card-index": index,
                        "--card-count": cards.length,
                        "--orbit-delay": `${-(index * duration) / cards.length}s`,
                    }, children: _jsxs("article", { className: "orbit-card ", children: [card.label && (_jsx("span", { className: "orbit-card__label", children: card.label })), _jsx("div", { className: "orbit-card__icon", children: card.icon }), _jsxs("div", { className: "orbit-card__info", children: [_jsx("h3", { children: card.title }), card.description && (_jsx("p", { children: card.description }))] })] }) }, card.id)))] }) }));
}
export default OrbitCards;
