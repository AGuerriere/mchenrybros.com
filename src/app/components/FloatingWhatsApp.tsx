"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryCallLink } from "../lib/contact";
import WhatsAppButton from "./WhatsAppButton";

export default function FloatingWhatsApp() {
  // The home hero already has a large WhatsApp button, so wait until it scrolls away.
  const isHome = usePathname() === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibility = !isHome || scrolled ? "visible translate-y-0" : "invisible translate-y-full";

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-ink/10 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 lg:inset-x-auto lg:bottom-6 lg:right-6 lg:border-0 lg:bg-transparent lg:p-0 ${visibility}`}
    >
      <WhatsAppButton
        label="Chat on WhatsApp"
        className="flex-1 !px-4 lg:min-h-[3.75rem] lg:rounded-full lg:!px-7 lg:text-lg lg:shadow-lg lg:shadow-ink/25"
      />
      <a href={primaryCallLink} className="btn border border-ink/25 !px-5 text-ink lg:hidden">
        Call
      </a>
    </div>
  );
}
