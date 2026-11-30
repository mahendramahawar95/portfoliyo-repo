"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "./navigation";
import { Menu, X } from "lucide-react";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="xl:hidden h-11.5 w-11.5 cursor-pointer flex justify-center items-center rounded-sm border-0 bg-primary text-white"
        onClick={() => setOpen(true)}
        aria-label="Open Menu"
      >
        <Menu />
      </button>

      {open && (
        <>
          <div
            className=" fixed inset-0 bg-overlay h-screen bottom-0"
            onClick={() => setOpen(false)}
          />

          <aside className="fixed animate-fade-in-right top-0 right-0 w-80 max-w-full h-screen p-6 bg-white">
            <div className="flex justify-between items-center pb-6 border-b border-border">
              <h3>Menu</h3>

              <button
                className="border-0 bg-transparent"
                onClick={() => setOpen(false)}
              >
                <X />
              </button>
            </div>

            <ul className="margin-0 list-none padding-0">
              {navigation.map((item) => (
                <li
                  onClick={() => setOpen(false)}
                  className="border-b border-border"
                  key={item.href}
                >
                  <Link
                    className="block py-3 text-base font-medium"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              onClick={() => setOpen(false)}
              href="/contact"
              className="flex mt-6 w-full justify-center height-12 text-center py-3 bg-primary text-white "
            >
              Contact us
            </Link>
          </aside>
        </>
      )}
    </>
  );
}
