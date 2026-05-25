"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Cinematic Storytelling",
  "4K Wedding Films",
  "Editorial Portraits",
  "Candid Coverage",
  "Pre-Wedding Shoots",
  "Destination Weddings",
];

export default function Marquee() {
  return (
    <div className="relative bg-ivory border-y border-ink/10 py-6 md:py-7 overflow-hidden">
      <div className="marquee-wrap">
        <div className="marquee-track gap-12 md:gap-16 pr-12 md:pr-16">
          {[...Array(2)].map((_, dup) => (
            <div
              key={dup}
              className="flex items-center gap-12 md:gap-16 pr-12 md:pr-16"
              aria-hidden={dup === 1}
            >
              {ITEMS.map((t, i) => (
                <div key={`${dup}-${i}`} className="flex items-center gap-12 md:gap-16">
                  <span className="font-serif-display italic text-2xl md:text-4xl text-ink/85 whitespace-nowrap">
                    {t}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-burnt shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
