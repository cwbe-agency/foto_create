"use client";

import Image from "next/image";
import { Instagram, Youtube, Phone, MapPin } from "lucide-react";
import { STUDIO, NAV_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-ink text-ivory border-t border-ivory/10"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative w-10 h-10 shrink-0">
                <Image
                  src={STUDIO.logoUrl}
                  alt="FOTO CREATE logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </span>
              <div className="leading-none">
                <div className="font-serif-display text-xl tracking-tight">
                  Foto Create Studio
                </div>
                <div className="eyebrow text-ivory/50 text-[0.6rem] mt-1">
                  Wedding Photography & Films
                </div>
              </div>
            </div>

            <p className="mt-6 text-ivory/60 max-w-sm leading-relaxed text-[0.95rem]">
              A boutique studio crafting cinematic wedding films and timeless
              portraits across India. Based out of Siliguri, available
              worldwide.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <a
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                data-testid="footer-instagram"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-charcoal transition-all duration-500"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STUDIO.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                data-testid="footer-youtube"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-charcoal transition-all duration-500"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={`tel:${STUDIO.phoneIntl}`}
                aria-label="Call"
                data-testid="footer-phone"
                className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-charcoal transition-all duration-500"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3">
            <span className="eyebrow text-gold">Navigate</span>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    data-testid={`footer-link-${l.label.toLowerCase()}`}
                    className="link-sweep text-ivory/70 hover:text-ivory text-sm"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <span className="eyebrow text-gold">Studio</span>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3 text-ivory/70">
                <MapPin className="w-4 h-4 mt-1 text-gold/80 shrink-0" />
                <span>{STUDIO.address}</span>
              </li>
              <li className="flex items-start gap-3 text-ivory/70">
                <Phone className="w-4 h-4 mt-1 text-gold/80 shrink-0" />
                <a
                  href={`tel:${STUDIO.phoneIntl}`}
                  className="hover:text-ivory"
                >
                  {STUDIO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-ivory/70">
                <Instagram className="w-4 h-4 mt-1 text-gold/80 shrink-0" />
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ivory"
                >
                  @{STUDIO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Big serif sign-off */}
        <div className="mt-16 md:mt-24 border-t border-ivory/10 pt-10">
          <div className="font-serif-display italic text-ivory/15 text-[3.5rem] md:text-[6rem] lg:text-[9rem] leading-none tracking-tight select-none">
            Foto Create Studio.
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ivory/45">
          <span>
            © {new Date().getFullYear()} Foto Create Studio. All rights
            reserved.
          </span>
          <span className="eyebrow">
            Crafted with care · Siliguri, India
          </span>
        </div>
      </div>
    </footer>
  );
}
