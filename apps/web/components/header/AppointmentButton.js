import { jsx as _jsx } from "react/jsx-runtime";
import Link from "next/link";
import { Button } from "@repo/ui";
export default function AppointmentButton() {
    return (_jsx(Button, { variant: "primary", size: "md", className: "text-background rounded-sm h-11.5", children: _jsx(Link, { href: "/contact", children: "Contact Us" }) }));
}
