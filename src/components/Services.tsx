"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { SERVICES } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative bg-cream py-24 md:py-32 lg:py-40 overflow-hidden"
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
              Services we offer
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="font-serif-display text-4xl md:text-5xl lg:text-[4.2rem] leading-[1.05] tracking-tight mt-4 text-ink max-w-3xl"
            >
              From the first glance
              <br />
              <span className="italic">to the final dance.</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* List */}
          <ul className="lg:col-span-7 divide-y divide-ink/15 border-y border-ink/15">
            {SERVICES.map((s, i) => (
              <li
                key={s.title}
                onMouseEnter={() => setActive(i)}
                data-testid={`service-item-${i}`}
                className="group"
              >
                <a
                  href="#contact"
                  className="flex items-center justify-between py-7 md:py-9 px-1 md:px-3 transition-colors duration-500 hover:text-burnt"
                >
                  <div className="flex items-baseline gap-6 md:gap-10 min-w-0">
                    <span className="eyebrow text-ink/40 group-hover:text-burnt transition-colors">
                      {s.n}
                    </span>
                    <span className="font-serif-display text-2xl sm:text-3xl md:text-[2.4rem] lg:text-[2.8rem] tracking-tight leading-none truncate">
                      {s.title}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 opacity-50 group-hover:opacity-100 group-hover:rotate-12 transition-all duration-500 shrink-0" />
                </a>
                {/* Inline mobile blurb */}
                <p className="lg:hidden -mt-3 mb-6 px-1 text-ink/60 text-sm leading-relaxed max-w-md">
                  {s.blurb}
                </p>
              </li>
            ))}
          </ul>

          {/* Reveal panel */}
          <div className="hidden lg:block lg:col-span-5 sticky top-32">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal/5">
              {SERVICES.map((s, i) => (
                <motion.div
                  key={s.title}
                  animate={{
                    opacity: active === i ? 1 : 0,
                    scale: active === i ? 1 : 1.04,
                  }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                </motion.div>
              ))}
              <div className="absolute bottom-6 left-6 right-6 text-ivory">
                <span className="eyebrow text-gold">
                  {SERVICES[active].n} · {SERVICES[active].title}
                </span>
                <p className="font-serif-display italic text-2xl mt-2 leading-snug max-w-sm">
                  {SERVICES[active].blurb}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
