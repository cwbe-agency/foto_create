"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { INSTAGRAM_TILES, STUDIO } from "@/lib/data";

export default function InstagramPreview() {
  return (
    <section
      data-testid="instagram-section"
      className="relative bg-cream py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="eyebrow text-burnt"
            >
              @{STUDIO.instagramHandle}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif-display text-4xl md:text-5xl lg:text-[3.8rem] leading-[1.05] tracking-tight mt-4 text-ink max-w-2xl"
            >
              Latest from
              <span className="italic"> the feed.</span>
            </motion.h2>
          </div>

          <motion.a
            href={STUDIO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-testid="instagram-follow-link"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-7 py-3.5 border border-ink text-ink text-[0.72rem] tracking-[0.28em] uppercase font-medium btn-sweep hover:text-ivory transition-colors duration-500"
          >
            <Instagram className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Follow on Instagram</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {INSTAGRAM_TILES.map((src, i) => (
            <motion.a
              key={src}
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              data-testid={`instagram-tile-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: (i % 4) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative aspect-square overflow-hidden group bg-charcoal/5"
            >
              <Image
                src={src}
                alt="Instagram post preview"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.08]"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-700 flex items-center justify-center">
                <Instagram className="w-7 h-7 text-ivory opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-700" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
