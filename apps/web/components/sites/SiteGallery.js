"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import SiteCard from "./SiteCard";
import SitePreviewModal from "./SitePreviewModal";
import { Section } from "../shared/section/section";
export default function SiteGallery({ sites }) {
    const [active, setActive] = useState(null);
    return (_jsxs(Section, { className: "container", children: [_jsx("div", { className: "mx-auto grid max-w-default gap-lg sm:grid-cols-2 lg:grid-cols-3", children: sites.map((s) => (_jsx(SiteCard, { site: s, onPreview: setActive }, s.slug))) }), active && _jsx(SitePreviewModal, { site: active, onClose: () => setActive(null) })] }));
}
