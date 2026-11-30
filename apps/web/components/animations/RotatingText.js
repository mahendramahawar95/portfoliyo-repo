"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
export default function RotatingText({ texts, className }) {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const id = setInterval(() => {
            setIndex((i) => (i + 1) % texts.length);
        }, 2500);
        return () => clearInterval(id);
    }, [texts]);
    return (_jsx("div", { className: "grid justify-center", children: texts.map((text, i) => (_jsx("h2", { "aria-hidden": i !== index, className: `col-start-1 row-start-1 w-fit ${className} ${i === index
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"}`, children: text }, text))) }));
}
