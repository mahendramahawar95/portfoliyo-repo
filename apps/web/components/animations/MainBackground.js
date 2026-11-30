import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import LightGradientMesh from "./LightGradientMesh";
import ParticleNetwork from "./ParticleNetwork";
export default function MainBackground() {
    return (_jsxs("div", { "aria-hidden": "true", className: "fixed inset-0 -z-10 h-full w-full overflow-hidden", children: [_jsx(LightGradientMesh, { orangeX: 0.0, blueX: 0.78, drift: 0.05, size: 0.5 }), _jsx(ParticleNetwork, { density: 9, maxParticles: 50, speed: 0.4, connectionDistance: 150, mouseRadius: 190, interaction: "attract" // or "repel"
             })] }));
}
