import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import MagneticButton from "../../components/animations/MagneticButton";
// import TextReveal from "../../components/TextReveal";
import RotatingText from "../../components/animations/RotatingText";
import { cn } from "@repo/ui/lib/cn";
import { Section } from "../shared/section/section";
import { Badge } from "../shared/badge/badge";
const defaultTexts = [
    "Powered by AI.",
    "Human-Led insight.",
    "AI Driven precision.",
];
export function HeroSection({ badge = "Building Digital Solutions · AI-Ready Engineering", heading = "Engineering the Future of Digital", texts = defaultTexts, description = "We are an AI-driven Digital solutions company that combines thoughtful design with modern engineering to build secure, scalable digital solutions that help businesses innovate and grow.", cta = _jsx(MagneticButton, { children: "Get started" }), className, }) {
    return (_jsx(_Fragment, { children: _jsx(Section, { className: cn("relative isolate w-full overflow-hidden bg-transparent", className), children: _jsxs("div", { className: "relative z-10 mx-auto max-w-5xl text-center", children: [_jsx(Badge, { text: badge }), _jsx("h1", { className: "text-h1 font-bold tracking-tight text-primary-dark", children: heading }), _jsx(RotatingText, { texts: texts, className: "justify-self-start bg-linear-to-r w-full from-primary via-secondary to-primary-light bg-clip-text text-h2 font-bold text-transparent box-decoration-clone transition-all duration-700 ease-out" }), _jsx("p", { className: "mx-auto mb-lg mt-md max-w-4xl text-body-lg leading-8 text-content-secondary", children: description }), cta] }) }) }));
}
