"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Image from "next/image";
import { portfolioItems, categories } from "@/data/portfolio";
import Lightbox from "./Lightbox";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const filtered =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-widest2 text-accent"
        >
          <span className="h-px w-8 bg-accent" /> Selected Work
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-3xl font-black leading-tight sm:text-5xl"
        >
          Thumbnails That Perform
        </motion.h3>

        <LayoutGroup>
          <motion.div
            layout
            className="mt-10 flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                  filter === cat
                    ? "text-ink"
                    : "text-bone/60 hover:text-bone"
                }`}
              >
                {filter === cat && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </motion.div>

          <motion.div
            layout
            className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item, i) => (
                <motion.button
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  onClick={() => setActive(item)}
                  className="group relative block w-full overflow-hidden rounded-2xl border border-line text-left"
                >
                  <div className="relative aspect-video w-full">
                    <motion.div
                      initial={{ clipPath: "inset(0 0 100% 0)" }}
                      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                        {item.category}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-bone">
                        {item.title}
                      </h4>
                    </div>
                    <span className="absolute right-3 top-3 flex h-9 w-9 -translate-y-2 items-center justify-center rounded-full bg-bone/90 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      ↗
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <Lightbox item={active} onClose={() => setActive(null)} />
    </section>
  );
}
