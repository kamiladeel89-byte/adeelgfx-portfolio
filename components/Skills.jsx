"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={container}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              variants={item}
              whileHover={{ y: -6, borderColor: "#FF5A1F" }}
              className="glass flex min-h-[92px] items-center justify-center rounded-2xl p-4 text-center transition-colors"
            >
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3 + (i % 3) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.15,
                }}
                className="font-mono text-[11px] uppercase tracking-wide text-bone/80 sm:text-xs"
              >
                {skill}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
