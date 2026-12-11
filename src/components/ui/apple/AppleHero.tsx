"use client";

import { AppleHeroComponent } from "@/interface/component.interface";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { LuArrowRight, LuSparkles } from "react-icons/lu";

export default function AppleHero({
  badge,
  title,
  highlight,
  subtitle,
  primaryCta,
  secondaryCta,
  previewImage,
  previewAlt,
  metrics,
  variant = "glass",
}: AppleHeroComponent) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = variant === "dark";

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24">
      <div
        className={
          isDark
            ? "relative overflow-hidden rounded-[2rem] bg-slate-950 text-white px-6 py-12 sm:px-12 sm:py-16 shadow-[0_24px_80px_-20px_rgba(15,23,42,0.55)] border border-white/10"
            : "relative overflow-hidden rounded-[2rem] bg-white/65 backdrop-blur-[20px] backdrop-saturate-[180%] px-6 py-12 sm:px-12 sm:py-16 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.08)] border border-slate-200/70 border-t-white/80"
        }
      >
        {/* Subtle ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-gradient-to-r from-blue-500/15 via-indigo-400/15 to-cyan-400/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          {badge && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className={
                isDark
                  ? "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-blue-200 mb-6"
                  : "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-md border border-blue-200/70 text-xs sm:text-sm font-semibold text-blue-700 mb-6 shadow-xs"
              }
            >
              <LuSparkles className="w-3.5 h-3.5 text-blue-500" />
              <span>{badge}</span>
            </motion.div>
          )}

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4, delay: 0.04 }}
            className={
              isDark
                ? "text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-white"
                : "text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-slate-900"
            }
          >
            {title}{" "}
            {highlight && (
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                {highlight}
              </span>
            )}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4, delay: 0.08 }}
            className={
              isDark
                ? "mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
                : "mt-5 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed"
            }
          >
            {subtitle}
          </motion.p>

          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4, delay: 0.12 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              {primaryCta &&
                (primaryCta.isExternal ? (
                  <a
                    href={primaryCta.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_-6px_rgba(37,99,235,0.45)] active:scale-[0.97] transition-all duration-100 ease-out"
                  >
                    <span>{primaryCta.label}</span>
                    <LuArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base shadow-[0_10px_25px_-6px_rgba(37,99,235,0.45)] active:scale-[0.97] transition-all duration-100 ease-out"
                  >
                    <span>{primaryCta.label}</span>
                    <LuArrowRight className="w-4 h-4" />
                  </Link>
                ))}

              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  className={
                    isDark
                      ? "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base active:scale-[0.97] transition-all duration-100 ease-out"
                      : "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-slate-200/80 text-slate-800 font-semibold text-sm sm:text-base shadow-xs active:scale-[0.97] transition-all duration-100 ease-out"
                  }
                >
                  {secondaryCta.label}
                </a>
              )}
            </motion.div>
          )}
        </div>

        {/* Device / App Window Showcase */}
        {previewImage && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.16 }}
            className="relative z-10 mt-10 sm:mt-12 mx-auto max-w-5xl"
          >
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-900/5 shadow-[0_32px_70px_-18px_rgba(15,23,42,0.22)]">
              {/* macOS / Tauri translucent window bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-white/75 backdrop-blur-md border-b border-slate-200/70">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="text-[11px] font-medium text-slate-500 tracking-tight">
                  Equarix ERP — Desktop &amp; Cloud
                </span>
                <div className="w-10" />
              </div>

              <img
                src={previewImage}
                alt={previewAlt || title}
                className="w-full h-auto object-cover"
              />
            </div>

            {metrics && metrics.length > 0 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className={
                      isDark
                        ? "rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 text-center"
                        : "rounded-2xl bg-white/75 backdrop-blur-md border border-slate-200/70 border-t-white px-4 py-3 text-center shadow-xs"
                    }
                  >
                    <div
                      className={
                        isDark
                          ? "text-lg sm:text-xl font-bold text-white tabular-nums tracking-tight"
                          : "text-lg sm:text-xl font-bold text-slate-900 tabular-nums tracking-tight"
                      }
                    >
                      {metric.value}
                    </div>
                    <div
                      className={
                        isDark
                          ? "text-xs text-slate-300 mt-0.5"
                          : "text-xs text-slate-500 mt-0.5"
                      }
                    >
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
