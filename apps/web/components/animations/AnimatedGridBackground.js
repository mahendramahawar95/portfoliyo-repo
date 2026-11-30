import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "./animated-grid-background.css";
// No hooks or browser APIs, so this works as a Server Component
export default function AnimatedGridBackground({ theme = "light", cellSize = 56, panDuration = 6, pan = true, className = "", }) {
    const vars = { "--grid-cell": `${cellSize}px` };
    return (_jsxs("div", { "aria-hidden": "true", className: `grid-bg ${theme === "dark" ? "grid-bg--dark" : ""} ${className}`, style: vars, children: [_jsx("div", { className: "grid-bg__glow grid-bg__glow--mix" }), _jsx("div", { className: "grid-bg__glow grid-bg__glow--blue" }), _jsx("div", { className: "grid-bg__glow grid-bg__glow--orange" }), _jsx("div", { className: "grid-bg__mask", children: _jsx("div", { className: "grid-bg__grid", style: pan
                        ? { animationDuration: `${panDuration}s` }
                        : { animation: "none" } }) })] }));
}
