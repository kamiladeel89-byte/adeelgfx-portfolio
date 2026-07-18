"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { contact } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass-strong overflow-hidden rounded-3xl p-8 sm:p-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl font-display text-3xl font-black leading-tight sm:text-5xl"
          >
            Ready To Work Together?
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <MagneticButton
              href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-mono text-sm font-semibold uppercase tracking-widest text-ink"
            >
              Message on WhatsApp
              <span>→</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-bone/40">
                Email
              </div>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 block text-sm text-bone/85 hover:text-accent"
              >
                {contact.email}
              </a>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-bone/40">
                WhatsApp
              </div>
              <a
                href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-bone/85 hover:text-accent"
              >
                {contact.whatsappDisplay}
              </a>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest2 text-bone/40">
                Location &amp; Availability
              </div>
              <p className="mt-2 text-sm text-bone/85">
                {contact.location} — {contact.availability}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
