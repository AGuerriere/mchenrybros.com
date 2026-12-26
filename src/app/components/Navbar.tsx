"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import WhatsAppButton from "./WhatsAppButton";

const projectPages = ["/the-paddocks", "/salthouse-hotel", "/ballycastle-homecare"];

const links = [
  { href: "./", label: "Home", paths: ["/"] },
  { href: "./about", label: "About us", paths: ["/about"] },
  { href: "./portfolio", label: "Portfolio", paths: ["/portfolio", ...projectPages] },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white">
      <div className="container-page flex h-[72px] items-center justify-between">
        <Link href="./" onClick={close}>
          <Image src="./images/logo.webp" width={78} height={50} alt="McHenry Bros home" priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {links.map(({ href, label, paths }) => {
            const active = paths.includes(pathname);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1 font-medium transition-colors hover:border-gold ${
                  active ? "border-gold" : "border-transparent"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <a href="./#contact-us" className="border-b-2 border-transparent py-1 font-medium transition-colors hover:border-gold">
            Contact
          </a>
          <WhatsAppButton />
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="absolute inset-x-0 top-full border-b border-ink/10 bg-white shadow-lg lg:hidden">
          <div className="container-page flex flex-col pb-5">
            {links.map(({ href, label, paths }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={paths.includes(pathname) ? "page" : undefined}
                className="border-b border-ink/10 py-4 text-lg font-medium aria-[current=page]:font-bold"
              >
                {label}
              </Link>
            ))}
            <a href="./#contact-us" onClick={close} className="py-4 text-lg font-medium">
              Contact
            </a>
            <WhatsAppButton className="mt-1 w-full" />
          </div>
        </nav>
      )}
    </header>
  );
}
