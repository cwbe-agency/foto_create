"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { NAV_LINKS, STUDIO } from "@/lib/data";
import clsx from "clsx";
import Button from "@/components/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        data-testid="site-navbar"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled
            ? "bg-ivory/85 backdrop-blur-xl border-b border-ink/5"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex items-center justify-between h-[72px] md:h-[88px]">
          {/* Logo */}
          <a
            href="#hero"
            data-testid="nav-logo"
            className="flex items-center gap-3 group"
          >
            <span className="relative w-[40px] h-[40px] md:w-[60px] md:h-[60px] shrink-0">
              <Image
              src={
                scrolled
                  ? "/logos/logo-dark.png"
                  : "/logos/logo-light.png"
              }
              alt="FOTO CREATE logo"
              fill
              sizes="40px"
              className="object-contain transition-all duration-500"
              priority
            />
            </span>
            <span
              className={clsx(
                "flex flex-col leading-none transition-colors duration-500",
                scrolled ? "text-ink" : "text-ivory"
              )}
            >
              <span className="font-serif-display text-[1.05rem] md:text-[1.2rem] tracking-tight">
                Foto Create
              </span>
              <span className="text-[0.6rem] tracking-[0.32em] uppercase opacity-70">
                Studio · Siliguri
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className={clsx(
                  "link-sweep text-[0.78rem] tracking-[0.22em] uppercase font-light transition-colors duration-500",
                  scrolled
                    ? "text-ink/80 hover:text-burnt"
                    : "text-ivory/90 hover:text-gold"
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile menu */}
          <div className="flex items-center gap-3">
          <Button
            href="#contact"
            data-testid="nav-cta-enquire"
            variant="outline"
            fill={scrolled ? "ink" : "ivory"}
            textColor={scrolled ? "text-ink" : "text-ivory"}
            hoverTextColor={
              scrolled
                ? "hover:text-ivory"
                : "hover:text-charcoal"
            }
            hoverBgColor={
              scrolled
                ? "hover:bg-ink"
                : "hover:bg-ivory"
            }
            className={clsx(
              "hidden md:inline-flex items-center px-5 py-2.5 border transition-all duration-500",
              scrolled
                ? "border-charcoal"
                : "border-ivory"
            )}
          >
            Enquire
          </Button>

            <button
              data-testid="mobile-menu-toggle"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className={clsx(
                "lg:hidden p-2 transition-colors",
                scrolled ? "text-ink" : "text-ivory"
              )}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-charcoal text-ivory flex flex-col"
          >
            <div className="flex items-center justify-between h-[72px] px-6 md:px-10 border-b border-ivory/10">
              <span className="font-serif-display text-xl tracking-tight">
                Foto Create
              </span>
              <button
                aria-label="Close menu"
                data-testid="mobile-menu-close"
                onClick={() => setOpen(false)}
                className="p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center gap-7 px-8">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6 }}
                  className="font-serif-display text-4xl md:text-5xl tracking-tight hover:text-gold transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>

            <div className="px-8 pb-10 border-t border-ivory/10 pt-6 flex flex-col gap-2 text-sm">
              <span className="eyebrow text-gold">Get in touch</span>
              <a
                href={`tel:${STUDIO.phoneIntl}`}
                className="text-ivory/80 hover:text-ivory"
              >
                {STUDIO.phone}
              </a>
              <a
                href={STUDIO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-ivory/80 hover:text-ivory"
              >
                @{STUDIO.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
