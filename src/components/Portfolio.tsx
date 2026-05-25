"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { PORTFOLIO_IMAGES } from "@/lib/data";
import clsx from "clsx";
import Button from "@/components/Button";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      data-testid="portfolio-section"
      className="relative bg-ivory py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-14">
        {/* Heading row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="eyebrow text-burnt"
            >
              Featured Portfolio · 2023 — 2025
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif-display text-4xl md:text-5xl lg:text-[4.2rem] leading-[1.05] tracking-tight mt-4 text-ink max-w-3xl"
            >
              A quiet collection of
              <br />
              <span className="italic">loud, unforgettable days.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-ink/60 max-w-sm text-[0.95rem] leading-relaxed md:text-right md:pb-3"
          >
            A handpicked edit from recent weddings, pre-wedding shoots and
            cinematic portraiture across Bengal & North-East India.
          </motion.p>
        </div>

        {/* Bento masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] lg:auto-rows-[230px] gap-3 md:gap-4">
          {PORTFOLIO_IMAGES.map((p, i) => (
            <motion.figure
              key={p.src}
              data-testid={`portfolio-tile-${i}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.9,
                delay: (i % 6) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={clsx(
                "relative overflow-hidden group cursor-pointer bg-charcoal/5",
                p.span === "tall" && "row-span-2",
                p.span === "wide" && "col-span-2",
                p.span === "wide-tall" && "col-span-2 row-span-2"
              )}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <figcaption className="absolute bottom-4 left-4 right-4 text-ivory translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                <span className="eyebrow text-gold">{p.tag}</span>
                <div className="font-serif-display text-lg md:text-xl mt-1">
                  {p.alt}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* View more */}
        <div className="flex justify-center mt-14 md:mt-20">
          <Button
          href="https://www.instagram.com/fotocreate_studio/"
          target="_blank"
          rel="noreferrer"
          data-testid="portfolio-view-more"
          variant="outline"
          fill="ink"
          textColor="text-ink"
          hoverTextColor="hover:text-ivory"
          hoverBgColor="hover:bg-ink"
          className="border border-charcoal px-9 py-4"
        >
          View the full archive
        </Button>
        </div>
      </div>
    </section>
  );
}
