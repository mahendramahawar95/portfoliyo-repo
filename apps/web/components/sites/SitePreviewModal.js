"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
const devices = {
    desktop: "max-w-full",
    tablet: "max-w-[820px]",
    mobile: "max-w-[390px]",
};
export default function SitePreviewModal({ site, onClose }) {
    const [device, setDevice] = useState("desktop");
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);
    return (_jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": site.title, className: "fixed inset-0 z-100 flex flex-col bg-ink-900/95 animate-fade-in", children: [_jsxs("header", { className: "flex items-center gap-sm border-b border-white/10 bg-dark-bg px-4 py-3 text-ice", children: [_jsx("h2", { className: "truncate font-display text-h5", children: site.title }), _jsx("div", { className: "mx-auto hidden gap-1 rounded-pill bg-white/10 p-1 md:flex", children: Object.keys(devices).map((d) => (_jsx("button", { onClick: () => setDevice(d), className: `rounded-pill px-4 py-1.5 text-xs font-semibold capitalize transition ${device === d ? "bg-primary text-white" : "text-ice/70 hover:text-ice"}`, children: d }, d))) }), _jsx("a", { href: site.url, target: "_blank", rel: "noopener noreferrer", className: "ml-auto rounded-button border border-white/20 px-4 py-2 text-xs font-semibold hover:bg-white/10", children: "Open in new tab" }), _jsx("button", { onClick: onClose, "aria-label": "Close preview", className: "grid size-9 place-items-center rounded-full bg-white/10 hover:bg-white/20", children: "\u2715" })] }), _jsxs("div", { className: "flex min-h-0 flex-1", children: [_jsx("div", { className: "relative flex min-w-0 flex-1 justify-center overflow-auto p-4", children: _jsxs("div", { className: `relative h-full w-full overflow-hidden rounded-lg bg-white shadow-portrait transition-[max-width] duration-500 ease-smooth ${devices[device]}`, children: [loading && (_jsx("div", { className: "absolute inset-0 grid place-items-center bg-surface", children: _jsx("span", { className: "size-8 animate-spin rounded-full border-2 border-border-strong border-t-primary" }) })), _jsx("iframe", { src: site.url, title: site.title, loading: "lazy", onLoad: () => setLoading(false), referrerPolicy: "no-referrer", sandbox: "allow-scripts allow-same-origin allow-forms allow-popups", className: "size-full border-0" })] }) }), _jsxs("aside", { className: "hidden w-80 shrink-0 flex-col gap-5 overflow-y-auto border-l border-white/10 bg-card p-6 xl:flex", children: [_jsx("p", { className: "text-kicker font-semibold uppercase tracking-kicker text-trust-blue", children: site.category }), _jsx("p", { className: "text-small text-para", children: site.description }), site.metrics && (_jsx("dl", { className: "grid grid-cols-2 gap-3", children: site.metrics.map((m) => (_jsxs("div", { className: "rounded-lg bg-surface p-3", children: [_jsx("dd", { className: "font-display text-h5 text-primary-dark", children: m.value }), _jsx("dt", { className: "text-xs text-para", children: m.label })] }, m.label))) })), _jsx("ul", { className: "flex flex-wrap gap-2", children: site.tags.map((t) => (_jsx("li", { className: "rounded-pill bg-badge-tag px-3 py-1 text-xs font-medium text-badge-text", children: t }, t))) }), (site.client || site.year) && (_jsxs("p", { className: "text-xs text-para", children: [site.client, " ", site.year && `· ${site.year}`] }))] })] })] }));
}
