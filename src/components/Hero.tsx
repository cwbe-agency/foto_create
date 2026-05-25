"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_IMAGES, STUDIO } from "@/lib/data";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((p) => (p + 1) % HERO_IMAGES.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative h-[100svh] w-full overflow-hidden bg-charcoal"
    >
      {/* Image slider with Ken-burns */}
      <AnimatePresence mode="sync">
        {HERO_IMAGES.map(
          (src, i) =>
            i === idx && (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1.0 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={src}
                  alt="Cinematic wedding moment"
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.12 }}
                  transition={{ duration: 8, ease: "linear" }}
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(31,30,29,0.55) 0%, rgba(31,30,29,0.15) 35%, rgba(31,30,29,0.65) 100%)",
                  }}
                />
              </motion.div>
            )
        )}
      </AnimatePresence>

      {/* Vertical scrolling marker */}
      <div className="hidden md:flex absolute left-7 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4 text-ivory/70">
        <span className="vertical-rl eyebrow text-[0.65rem]">
          Est. · Siliguri · India
        </span>
        <span className="w-px h-20 bg-ivory/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 px-6 md:px-12 lg:px-16">
        <div className="max-w-[1400px] mx-auto w-full">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="eyebrow text-gold block mb-5"
            data-testid="hero-eyebrow"
          >
            Wedding Photography & Films · Since 2018
          </motion.span>

          <h1
            data-testid="hero-heading"
            className="font-serif-display text-ivory text-[2.6rem] sm:text-[3.4rem] md:text-[5rem] lg:text-[6.4rem] leading-[1.02] tracking-tight max-w-5xl"
          >
            <SplitReveal text="Capturing moments," delay={0.7} />
            <br />
            <SplitReveal
              text="creating memories."
              delay={1.05}
              italic
              accent
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="mt-7 text-ivory/80 max-w-xl font-light text-base md:text-[1.05rem] leading-relaxed"
            data-testid="hero-subheading"
          >
            A boutique wedding & cinematography studio based in Siliguri —
            crafting cinematic, emotion-led films and timeless frames for
            once-in-a-lifetime days.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.9 }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <a
              href="#portfolio"
              data-testid="hero-cta-portfolio"
              className="group relative inline-flex items-center justify-center px-8 py-4 bg-ivory text-charcoal text-[0.72rem] tracking-[0.28em] uppercase font-medium overflow-hidden btn-sweep hover:text-ivory transition-colors duration-500"
              style={{ ["--tw-text-opacity" as never]: "1" }}
            >
              <span className="relative z-10">View Portfolio</span>
            </a>
            <a
              href="#contact"
              data-testid="hero-cta-contact"
              className="group relative inline-flex items-center justify-center px-8 py-4 border border-ivory/70 text-ivory text-[0.72rem] tracking-[0.28em] uppercase font-medium btn-sweep hover:text-charcoal transition-colors duration-500"
            >
              <span className="relative z-10">Contact Us</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom indicator row */}
        <div className="absolute bottom-7 left-0 right-0 px-6 md:px-12 lg:px-16">
          <div className="max-w-[1400px] mx-auto flex items-end justify-between text-ivory/70">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="flex items-center gap-3 text-xs"
            >
              <ArrowDown className="w-4 h-4 animate-bounce" />
              <span className="eyebrow">Scroll · Story</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="hidden md:flex items-center gap-2 text-xs"
            >
              <span className="eyebrow">{String(idx + 1).padStart(2, "0")}</span>
              <span className="w-16 h-px bg-ivory/40 relative overflow-hidden">
                <motion.span
                  key={idx}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 6.5, ease: "linear" }}
                  className="absolute inset-0 bg-gold origin-left"
                />
              </span>
              <span className="eyebrow text-ivory/50">
                {String(HERO_IMAGES.length).padStart(2, "0")}
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SplitReveal({
  text,
  delay = 0,
  italic = false,
  accent = false,
}: {
  text: string;
  delay?: number;
  italic?: boolean;
  accent?: boolean;
}) {
  return (
    <span className={`inline-block overflow-hidden align-bottom`}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        className={`inline-block ${italic ? "italic font-light" : ""} ${
          accent ? "text-gold" : ""
        }`}
      >
        {text}
      </motion.span>
    </span>
  );
}
