"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play } from "lucide-react";
import { REELS, STUDIO } from "@/lib/data";

export default function Reels() {
  return (
    <section
      id="reels"
      data-testid="reels-section"
      className="relative bg-charcoal text-ivory py-24 md:py-32 lg:py-40 overflow-hidden"
    >
      {/* subtle grain */}
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative mx-auto max-w-[1500px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="eyebrow text-gold"
            >
              Cinematic Films · 4K
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif-display text-4xl md:text-5xl lg:text-[4.2rem] leading-[1.05] tracking-tight mt-4 max-w-3xl"
            >
              Films that feel
              <br />
              <span className="italic text-gold">like the day itself.</span>
            </motion.h2>
          </div>
          <motion.a
            href={STUDIO.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            data-testid="reels-youtube-link"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-flex items-center gap-3 text-[0.72rem] tracking-[0.28em] uppercase text-ivory/80 hover:text-gold transition-colors"
          >
            <span className="link-sweep">Watch on YouTube</span>
          </motion.a>
        </div>

        {/* Horizontal scrollable rail */}
        <div className="relative -mx-6 md:-mx-10 lg:-mx-14">
          <div className="no-scrollbar overflow-x-auto px-6 md:px-10 lg:px-14">
            <div className="flex gap-5 md:gap-7 min-w-min">
              {REELS.map((r, i) => (
                <motion.a
                  key={r.title}
                  href={STUDIO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`reel-card-${i}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative shrink-0 w-[80vw] sm:w-[55vw] md:w-[40vw] lg:w-[28vw] aspect-[3/4] overflow-hidden bg-ink/30"
                >
                  <Image
                    src={r.thumb}
                    alt={r.title}
                    fill
                    sizes="(max-width: 768px) 80vw, 30vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />

                  {/* Play */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full border border-gold/70 flex items-center justify-center transition-all duration-700 group-hover:border-gold group-hover:scale-110">
                      <span className="absolute inset-0 rounded-full bg-gold/0 group-hover:bg-gold/10 transition-colors duration-700" />
                      <Play className="w-6 h-6 md:w-7 md:h-7 text-gold ml-1" fill="currentColor" />
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="eyebrow text-gold/90">{r.subtitle}</span>
                    <h3 className="font-serif-display text-2xl md:text-3xl mt-2 leading-tight">
                      {r.title}
                    </h3>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 border-t border-ivory/15 pt-10">
          {[
            { n: "600K+", l: "Reel Views" },
            { n: "180+", l: "Wedding Films" },
            { n: "4K", l: "Sony A7-Series" },
            { n: "21 Days", l: "Avg. Delivery" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-serif-display text-3xl md:text-4xl">
                {s.n}
              </div>
              <div className="eyebrow mt-1 text-ivory/55 text-[0.62rem]">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
