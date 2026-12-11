"use client";

import { useState } from "react";
import { AppleShowcaseDockComponent } from "@/interface/component.interface";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import clsx from "clsx";

export default function AppleShowcaseDock({
  eyebrow,
  title,
  subtitle,
  items,
  variant = "light",
}: AppleShowcaseDockComponent) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  if (!items || items.length === 0) return null;

  const activeItem = items[activeIndex] || items[0];
  const isDark = variant === "dark";

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="text-center max-w-3xl mx-auto mb-10">
        {eyebrow && (
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 mb-2">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Stage */}
      <div
        className={clsx(
          "relative rounded-[2rem] p-4 sm:p-8 border overflow-hidden",
          isDark
            ? "bg-slate-950 border-white/10 text-white shadow-[0_28px_70px_-20px_rgba(15,23,42,0.55)]"
            : "bg-white/70 backdrop-blur-[20px] backdrop-saturate-[180%] border-slate-200/70 border-t-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)]",
        )}
      >
        <div className="relative rounded-2xl overflow-hidden border border-slate-200/70 bg-slate-100 aspect-[16/9]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={activeItem.id || activeIndex}
              src={activeItem.imageUrl}
              alt={activeItem.title}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.985 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.01 }
              }
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="w-full h-full object-cover object-top"
            />
          </AnimatePresence>
        </div>

        {/* Caption bar */}
        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
          <div>
            {activeItem.badge && (
              <span className="inline-block text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full mb-1">
                {activeItem.badge}
              </span>
            )}
            <h3
              className={clsx(
                "text-lg sm:text-xl font-bold tracking-tight",
                isDark ? "text-white" : "text-slate-900",
              )}
            >
              {activeItem.title}
            </h3>
            <p
              className={clsx(
                "text-sm mt-0.5",
                isDark ? "text-slate-300" : "text-slate-600",
              )}
            >
              {activeItem.description}
            </p>
          </div>
        </div>

        {/* Translucent Apple Dock / Segmented Switcher */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-slate-900/5 backdrop-blur-xl border border-slate-200/70">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id || idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={clsx(
                    "relative px-4 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-colors duration-150 active:scale-[0.97] cursor-pointer",
                    isActive
                      ? "text-slate-900"
                      : isDark
                        ? "text-slate-300 hover:text-white"
                        : "text-slate-600 hover:text-slate-900",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="apple-showcase-dock-pill"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-white shadow-sm border border-slate-200/60"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
