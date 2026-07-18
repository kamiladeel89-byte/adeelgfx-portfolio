"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest2 text-accent"
        >
          <span className="h-px w-8 bg-accent" /> About
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.h3
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="font-display text-3xl font-black leading-[1.05] sm:text-5xl"
          >
            The Designer Behind The Clicks
          </motion.h3>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
          >
            <p className="text-base leading-relaxed text-bone/65 sm:text-lg">
              Hi, I&apos;m Adeel, a professional YouTube Thumbnail Designer
              from Pakistan. I specialize in creating eye-catching,
              natural-looking thumbnails for gaming, business, finance,
              documentary, sports, AI, and educational content. My goal is to
              design thumbnails that increase clicks while maintaining a
              clean and professional look.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
