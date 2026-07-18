"use client";

import { motion } from "framer-motion";
import { stats } from "@/data/portfolio";
import CountUp from "./CountUp";

export default function Stats() {
  return (
    <section className="relative border-y border-line/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
                className="font-display text-4xl font-black text-accent sm:text-5xl"
              >
                <CountUp value={s.value} />
              </motion.div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-widest2 text-bone/50">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
