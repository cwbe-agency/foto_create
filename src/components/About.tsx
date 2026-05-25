"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ABOUT_IMAGE, ABOUT_IMAGE_SECONDARY, STUDIO } from "@/lib/data";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      id="about"
      ref={ref}
      data-testid="about-section"
      className="relative bg-cream py-24 md:py-36 lg:py-44 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14 grid lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Image stack */}
        <div className="lg:col-span-6 relative">
          <motion.div
            style={{ y }}
            className="relative aspect-[4/5] w-full max-w-[520px] mx-auto lg:mx-0"
          >
            <Image
              src={ABOUT_IMAGE}
              alt="Founder and lead photographer"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
            {/* <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-[55%] aspect-square hidden sm:block">
              <Image
                src={ABOUT_IMAGE_SECONDARY}
                alt="Behind the lens"
                fill
                sizes="30vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-ivory/20" />
            </div> */}
          </motion.div>

          <div className="absolute -left-2 lg:-left-6 top-0 hidden md:flex flex-col items-center gap-3 text-ink/40">
            <span className="vertical-rl eyebrow">FOUNDER · {STUDIO.founder.toUpperCase()}</span>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:pt-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="eyebrow text-burnt"
          >
            About the studio
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1 }}
            className="font-serif-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight mt-6 text-ink"
          >
            Photography is the
            <br />
            <span className="italic text-burnt">art of remembering.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.25 }}
            className="mt-8 space-y-5 text-ink/75 text-[1.02rem] leading-[1.85] max-w-xl"
          >
            <p>
              Hi, I&apos;m <span className="text-ink font-medium">Amit Paul</span>{" "}
              — founder of Foto Create Studio. For nearly a decade, we&apos;ve
              been quietly documenting some of the most beautiful weddings
              across Siliguri, North Bengal and beyond.
            </p>
            <p>
              We don&apos;t chase trends. We chase light, glances, the seconds
              before tears. Our films are slow, our frames patient — built to be
              opened years from now and still feel like the day itself.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { n: "180+", l: "Weddings filmed" },
              { n: "600K", l: "Views on Reels" },
              { n: "8+", l: "Years of craft" },
            ].map((s) => (
              <div key={s.l} className="border-t border-ink/15 pt-4">
                <div className="font-serif-display text-3xl md:text-4xl text-ink">
                  {s.n}
                </div>
                <div className="eyebrow mt-1 text-ink/55 text-[0.62rem]">
                  {s.l}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
