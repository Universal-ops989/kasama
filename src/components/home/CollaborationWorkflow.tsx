"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { workflowSteps } from "@/content";
import { cn } from "@/lib/cn";

/**
 * Interactive seven-step diagram. Implemented as an accessible tab list:
 * arrow keys move between steps, and the detail panel updates.
 */
export function CollaborationWorkflow() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const total = workflowSteps.length;

  const select = (index: number, focus = false) => {
    const next = (index + total) % total;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: total - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  const step = workflowSteps[active];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Steps */}
      <div className="relative lg:col-span-6">
        {/* Progress rail */}
        <div aria-hidden className="absolute top-6 bottom-6 left-[1.4rem] w-px bg-white/15">
          <motion.div
            className="w-px origin-top bg-gold"
            initial={false}
            animate={{ height: `${(active / (total - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <ol
          role="tablist"
          aria-label="How collaboration works, step by step"
          aria-orientation="vertical"
          className="relative space-y-1"
        >
          {workflowSteps.map((s, i) => {
            const isActive = i === active;
            const isDone = i < active;
            return (
              <li key={s.title} role="presentation">
                <button
                  ref={(el) => {
                    tabsRef.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`workflow-tab-${i}`}
                  aria-selected={isActive}
                  aria-controls="workflow-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={onKeyDown}
                  className={cn(
                    "group flex w-full items-center gap-5 rounded-2xl py-3 pr-4 text-left transition-colors duration-300",
                    isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]",
                  )}
                >
                  <span
                    className={cn(
                      "relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300",
                      isActive
                        ? "border-gold bg-gold text-navy shadow-[0_0_0_6px_rgba(245,185,76,0.15)]"
                        : isDone
                          ? "border-gold/60 bg-navy text-gold"
                          : "border-white/20 bg-navy text-white/60 group-hover:border-white/40",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={cn(
                      "text-base transition-colors sm:text-lg",
                      isActive ? "font-semibold text-white" : "text-white/65 group-hover:text-white/90",
                    )}
                  >
                    {s.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detail panel */}
      <div className="lg:col-span-6">
        <div
          id="workflow-panel"
          role="tabpanel"
          aria-labelledby={`workflow-tab-${active}`}
          tabIndex={0}
          className="relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-midnight to-navy p-8 sm:p-12"
        >
          <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-gold/10 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="font-display text-8xl leading-none text-gold/25">
                {String(active + 1).padStart(2, "0")}
              </p>
              <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-gold uppercase">{step.short}</p>
              <h3 className="font-display mt-3 text-3xl text-white sm:text-4xl">{step.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-white/75">{step.detail}</p>
            </motion.div>
          </AnimatePresence>

          <div className="relative mt-10 flex items-center justify-between gap-4">
            <div aria-hidden className="flex gap-1.5">
              {workflowSteps.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === active ? "w-8 bg-gold" : "w-1.5 bg-white/25",
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => select(active - 1)}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/50 hover:text-white"
              >
                Previous<span className="sr-only"> step</span>
              </button>
              <button
                type="button"
                onClick={() => select(active + 1)}
                className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy transition hover:bg-[#f8c76b]"
              >
                {active === total - 1 ? "Start again" : "Next"}
                <span className="sr-only"> step</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
