"use client";

import { motion } from "framer-motion";
import { services } from "@/data/portfolio";

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest2 text-accent"
        >
          <span className="h-px w-8 bg-accent" /> Services
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-12 font-display text-3xl font-black leading-tight sm:text-5xl"
        >
          What I Can Build For You
        </motion.h3>

        <div className="divide-y divide-line border-y border-line">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex flex-col gap-2 py-7 sm:flex-row sm:items-center sm:justify-between sm:py-8"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-bone/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="font-display text-xl font-bold transition-colors group-hover:text-accent sm:text-2xl">
                  {s.title}
                </h4>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-bone/55 sm:ml-8">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
