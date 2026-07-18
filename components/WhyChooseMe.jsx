"use client";

import { motion } from "framer-motion";
import { whyChooseMe } from "@/data/portfolio";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function WhyChooseMe() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h3 className="mb-8 font-display text-2xl font-black sm:text-3xl">
            Why Choose Me
          </h3>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whyChooseMe.map((point) => (
              <motion.div
                key={point}
                variants={item}
                className="flex items-center gap-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                  ✔
                </span>
                <span className="font-medium text-bone/85">{point}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
