"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

export default function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(formatValue(value, 0));

  const numeric = parseFloat(String(value).replace(/[^\d.]/g, "")) || 0;
  const prefix = String(value).match(/^[^\d]*/)?.[0] ?? "";
  const suffix = String(value).match(/[^\d]*$/)?.[0] ?? "";

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, numeric, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(`${prefix}${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, numeric, prefix, suffix]);

  function formatValue(v) {
    return String(v);
  }

  return (
    <motion.span ref={ref} className={className}>
      {numeric ? display : value}
    </motion.span>
  );
}
