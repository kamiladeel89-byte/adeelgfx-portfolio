"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import MagneticButton from "./MagneticButton";

const MARQUEE_WORDS = [
  "HIGH CTR",
  "THUMBNAIL DESIGN",
  "CHANNEL BRANDING",
  "PHOTO MANIPULATION",
  "FAST DELIVERY",
];

export default function Hero() {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  function handleMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  }

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28"
    >
      {/* cursor-follow glow */}
      <motion.div
        className="pointer-events-none absolute -z-10 h-[520px] w-[520px] rounded-full bg-accent/20 blur-[120px]"
        style={{ left: sx, top: sy, translateX: "-50%", translateY: "-50%" }}
      />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,_rgba(255,90,31,0.10),_transparent_55%)]" />
      <div className="pointer-events-none absolute -right-40 top-1/3 -z-20 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-accent/15 via-accent/5 to-transparent blur-[100px]" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 font-mono text-xs uppercase tracking-widest2 text-accent"
        >
          Thumbnail Designer • Pakistan
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-[15vw] font-black leading-[0.85] tracking-tightest sm:text-[10vw] lg:text-[8.2vw]"
        >
          ADEEL <span className="text-outline">GFX</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl font-display text-2xl font-extrabold leading-tight sm:text-4xl"
        >
          Design That Gets{" "}
          <span className="relative inline-block">
            <span className="text-accent">Clicks.</span>
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-bone/65 sm:text-lg"
        >
          I create high-converting YouTube thumbnails that increase CTR,
          attract viewers, and help creators grow faster. Every design is
          crafted to stand out and perform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#portfolio"
            className="group relative overflow-hidden rounded-full bg-bone px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink"
          >
            View Portfolio
          </MagneticButton>
          <MagneticButton
            href="https://wa.me/923103464838"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-bone transition-colors hover:border-accent hover:text-accent"
          >
            Hire Me on WhatsApp
            <span className="inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Signature: infinite CTR marquee strip pinned above the fold */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mask-fade-x mt-16 border-y border-line/70 py-4"
      >
        <div className="flex w-max animate-marquee gap-10">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((w, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-mono text-xs uppercase tracking-widest2 text-bone/40"
            >
              {w}
              <span className="h-1 w-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
