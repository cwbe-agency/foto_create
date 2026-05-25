"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const prev = () =>
    setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const t = TESTIMONIALS[idx];

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative bg-ivory py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1300px] px-6 md:px-10 lg:px-14">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="eyebrow text-burnt"
          >
            Kind Words · From our couples
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-display text-4xl md:text-5xl lg:text-[3.8rem] leading-[1.05] tracking-tight mt-4 text-ink"
          >
            Stories told back
            <span className="italic"> to us.</span>
          </motion.h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-3xl mx-auto"
            >
              <Quote className="w-10 h-10 md:w-12 md:h-12 text-burnt/70 mx-auto mb-6" />
              <p className="font-serif-display italic text-2xl md:text-3xl lg:text-[2.3rem] leading-[1.4] text-ink/85">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="mt-10 flex flex-col items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-1 ring-ink/10">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="text-center">
                  <div className="font-serif-display text-lg text-ink">
                    {t.name}
                  </div>
                  <div className="eyebrow text-ink/55 text-[0.62rem] mt-1">
                    {t.place}
                  </div>
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-14">
            <button
              data-testid="testimonial-prev"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-ink/25 flex items-center justify-center hover:bg-ink hover:text-ivory hover:border-ink transition-all duration-500"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  data-testid={`testimonial-dot-${i}`}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-px transition-all duration-500 ${
                    i === idx ? "w-10 bg-burnt" : "w-5 bg-ink/30"
                  }`}
                />
              ))}
            </div>

            <button
              data-testid="testimonial-next"
              onClick={next}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-ink/25 flex items-center justify-center hover:bg-ink hover:text-ivory hover:border-ink transition-all duration-500"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
