"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useEffect, useRef, useState } from "react";
import "./TextReveal.css";
export default function TextReveal({ text, as: Tag = "h1", mode = "words", stagger = mode === "words" ? 70 : 140, duration = 700, delay = 0, once = true, className = "", }) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry)
                return;
            if (entry.isIntersecting) {
                setVisible(true);
                if (once)
                    observer.disconnect();
            }
            else if (!once) {
                setVisible(false);
            }
        }, { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, [once]);
    const items = mode === "words"
        ? text.split(/\s+/).filter(Boolean)
        : text.split("\n").filter((line) => line.trim().length > 0);
    const vars = {
        "--tr-stagger": `${stagger}ms`,
        "--tr-duration": `${duration}ms`,
        "--tr-delay": `${delay}ms`,
    };
    return (_jsx(Tag, { ref: ref, "aria-label": text.replace(/\n/g, " "), className: `text-reveal text-reveal--${mode} ${visible ? "is-visible" : ""} ${className}`, style: vars, children: items.map((item, i) => (_jsxs(Fragment, { children: [_jsx("span", { className: "text-reveal__mask", "aria-hidden": "true", children: _jsx("span", { className: "text-reveal__inner", style: { "--i": i }, children: item }) }), mode === "words" && i < items.length - 1 ? " " : null] }, `${item}-${i}`))) }));
}
