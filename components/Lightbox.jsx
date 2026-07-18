"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = item ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-5 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong w-full max-w-4xl overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-video w-full bg-panel">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col gap-1 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-display text-xl font-bold">
                  {item.title}
                </h4>
                <p className="mt-1 text-sm text-bone/60">{item.note}</p>
              </div>
              <span className="mt-3 inline-flex w-fit items-center rounded-full border border-accent/40 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent sm:mt-0">
                {item.category}
              </span>
            </div>
          </motion.div>

          <button
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-bone/70 transition-colors hover:border-accent hover:text-accent"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
