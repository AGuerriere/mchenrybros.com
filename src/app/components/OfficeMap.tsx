"use client";

import { useState } from "react";

// Google Maps can set cookies, so it only loads when a visitor asks for it.
export default function OfficeMap() {
  const [shown, setShown] = useState(false);

  if (shown) {
    return (
      <iframe
        className="mt-8 min-h-[240px] w-full flex-1 rounded-lg border-0 bg-ink/5"
        title="Map showing the McHenry Bros office in Ballycastle"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4554.236378666955!2d-6.25119245130138!3d55.19869289153625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4861d3cd0c5eaaab%3A0x9c0700f19c89ab6c!2sMcHenry%20Bros%20Ltd!5e0!3m2!1sen!2suk!4v1708093786911!5m2!1sen!2suk"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    );
  }

  return (
    <div className="mt-8 flex min-h-[240px] flex-1 flex-col items-center justify-center rounded-lg border border-ink/15 p-5 text-center">
      <p className="font-semibold">2 The Diamond, Ballycastle, BT54 6AW</p>
      <button type="button" onClick={() => setShown(true)} className="btn mt-4 border border-ink/30 hover:border-forest hover:bg-forest hover:text-white">
        Show map
      </button>
      <p className="mt-3 text-sm">The map comes from Google, which may set its own cookies.</p>
    </div>
  );
}
