"use client";

import { motion } from "framer-motion";
import { Equal, Plus } from "lucide-react";

const terms = [
  { label: "Different People", note: "Unique backgrounds and lives" },
  { label: "Different Strengths", note: "Skills that complement" },
  { label: "Mutual Trust", note: "The ground everything stands on" },
  { label: "Collaboration", note: "Working as one" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

/** "Different People + Different Strengths + Mutual Trust + Collaboration = Something Greater." */
export function Equation() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      variants={container}
      className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2"
      role="img"
      aria-label="Different People, plus Different Strengths, plus Mutual Trust, plus Collaboration, equals Something Greater."
    >
      {terms.map((t, i) => (
        <div key={t.label} className="contents">
          <motion.div
            variants={item}
            className="flex-1 rounded-2xl border border-white/12 bg-white/[0.04] px-6 py-6 text-center backdrop-blur-sm lg:py-8"
          >
            <p className="font-display text-2xl leading-tight text-white">{t.label}</p>
            <p className="mt-2 text-sm text-white/55">{t.note}</p>
          </motion.div>
          {i < terms.length - 1 && (
            <motion.span variants={item} aria-hidden className="mx-auto flex size-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
              <Plus className="size-4" strokeWidth={2.5} />
            </motion.span>
          )}
        </div>
      ))}

      <motion.span variants={item} aria-hidden className="mx-auto flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy lg:mx-2">
        <Equal className="size-5" strokeWidth={2.5} />
      </motion.span>

      <motion.div
        variants={item}
        className="flex-[1.3] rounded-2xl bg-gold px-6 py-8 text-center text-navy shadow-[0_30px_70px_-25px_rgba(245,185,76,0.7)] lg:py-12"
      >
        <p className="font-display text-3xl leading-tight italic">Something Greater.</p>
      </motion.div>
    </motion.div>
  );
}
