"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { STUDIO } from "@/lib/data";

export default function FloatingWhatsApp() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = `https://wa.me/${
    STUDIO.whatsappNumber
  }?text=${encodeURIComponent(STUDIO.whatsappMessage)}`;

  return (
    <AnimatePresence>
      {shown && (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          data-testid="floating-whatsapp"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 30 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 group"
        >
          <span className="absolute inset-0 rounded-full bg-gold/30 animate-subtle-pulse blur-md" />
          <span className="relative flex items-center gap-2.5 pl-3 pr-5 py-3 bg-charcoal text-ivory border border-gold/30 rounded-full shadow-2xl shadow-charcoal/30 hover:bg-gold hover:text-charcoal transition-all duration-500">
            <span className="w-9 h-9 rounded-full bg-gold/20 group-hover:bg-charcoal/15 flex items-center justify-center transition-colors">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 text-gold group-hover:text-charcoal transition-colors"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1.1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.5.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.9-2-.2-.5-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.9 2.9 4.7 4 .7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
              </svg>
            </span>
            <span className="hidden sm:inline text-[0.7rem] tracking-[0.22em] uppercase font-medium">
              Enquire
            </span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
