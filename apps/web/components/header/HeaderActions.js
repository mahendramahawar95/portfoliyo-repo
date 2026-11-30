import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// import SearchButton from "./SearchButton";
import AppointmentButton from "./AppointmentButton";
import MobileMenu from "./MobileMenu";
export default function HeaderActions() {
    return (_jsx(_Fragment, { children: _jsxs("div", { className: "flex justify-end items-center gap-2 ", children: [_jsx(AppointmentButton, {}), _jsx(MobileMenu, {})] }) }));
}
