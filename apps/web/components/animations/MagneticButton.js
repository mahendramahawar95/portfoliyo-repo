"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useRef } from "react";
import "./MagneticButton.css";
export default function MagneticButton({ children, className = "", as = "button", strength = 0.3, labelStrength = 0.15, area = 16, ...props }) {
    const fieldRef = useRef(null);
    const buttonRef = useRef(null);
    const labelRef = useRef(null);
    const frame = useRef(0);
    const Tag = as;
    const move = (e) => {
        // Skip touch: no hover on touch devices
        if (e.pointerType === "touch")
            return;
        const field = fieldRef.current;
        const button = buttonRef.current;
        const label = labelRef.current;
        if (!field || !button || !label)
            return;
        const { clientX, clientY } = e;
        cancelAnimationFrame(frame.current);
        frame.current = requestAnimationFrame(() => {
            // The field wrapper never moves, so the center stays stable
            const rect = field.getBoundingClientRect();
            const dx = clientX - (rect.left + rect.width / 2);
            const dy = clientY - (rect.top + rect.height / 2);
            button.style.transition = "transform 150ms ease-out";
            label.style.transition = "transform 150ms ease-out";
            button.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
            label.style.transform = `translate3d(${(dx * labelStrength).toFixed(1)}px, ${(dy * labelStrength).toFixed(1)}px, 0)`;
        });
    };
    const reset = () => {
        cancelAnimationFrame(frame.current);
        const button = buttonRef.current;
        const label = labelRef.current;
        if (!button || !label)
            return;
        // Slight overshoot gives a springy return
        const spring = "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)";
        button.style.transition = spring;
        label.style.transition = spring;
        button.style.transform = "translate3d(0, 0, 0)";
        label.style.transform = "translate3d(0, 0, 0)";
    };
    return (_jsx("span", { ref: fieldRef, className: "magnetic-field", 
        // Extends the hover area without affecting layout
        style: { padding: area, margin: -area }, onPointerMove: move, onPointerLeave: reset, children: _jsx(Tag, { ref: buttonRef, className: `magnetic-btn ${className}`, ...props, children: _jsx("span", { ref: labelRef, className: "magnetic-btn__label", children: children }) }) }));
}
