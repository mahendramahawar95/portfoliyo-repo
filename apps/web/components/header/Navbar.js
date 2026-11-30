import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Logo from "./Logo";
import DesktopNavigation from "./DesktopNavigation";
import HeaderActions from "./HeaderActions";
export default function Navbar() {
    return (_jsx("nav", { className: " bg-transparent xl:mb-4 h-20 flex justify-between items-center", "aria-label": "Main Navigation", children: _jsx("div", { className: "container mx-auto px-4", children: _jsxs("div", { className: "flex items-center justify-between h-16", children: [_jsx(Logo, {}), _jsx(DesktopNavigation, {}), _jsx(HeaderActions, {})] }) }) }));
}
