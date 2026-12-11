"use client";

import { useState } from "react";
import { ApplePricingComponent } from "@/interface/component.interface";
import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";
import { LuCheck, LuSparkles } from "react-icons/lu";

export default function ApplePricing({
  eyebrow,
  title,
  subtitle,
  addonBanner,
  tiers,
  variant = "cloud_local",
}: ApplePricingComponent) {
  const [billingMode, setBillingMode] = useState<"cloud" | "local">("cloud");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="text-center max-w-3xl mx-auto">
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

        {variant === "cloud_local" && (
          <div className="mt-7 inline-flex items-center p-1 rounded-full bg-slate-900/5 backdrop-blur-xl border border-slate-200/70">
            <button
              type="button"
              onClick={() => setBillingMode("cloud")}
              className={clsx(
                "relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors active:scale-[0.97] cursor-pointer",
                billingMode === "cloud" ? "text-slate-900" : "text-slate-600",
              )}
            >
              {billingMode === "cloud" && (
                <motion.span
                  layoutId="apple-pricing-mode-pill"
                  transition={{ type: "spring", bounce: 0, duration: 0.32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm border border-slate-200/60"
                />
              )}
              <span className="relative z-10">Cloud Mensual</span>
            </button>
            <button
              type="button"
              onClick={() => setBillingMode("local")}
              className={clsx(
                "relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors active:scale-[0.97] cursor-pointer",
                billingMode === "local" ? "text-slate-900" : "text-slate-600",
              )}
            >
              {billingMode === "local" && (
                <motion.span
                  layoutId="apple-pricing-mode-pill"
                  transition={{ type: "spring", bounce: 0, duration: 0.32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm border border-slate-200/60"
                />
              )}
              <span className="relative z-10">Local / On-Premise</span>
            </button>
          </div>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
        {tiers.map((tier, idx) => {
          const displayPrice =
            billingMode === "local" && tier.localPrice
              ? tier.localPrice
              : tier.monthlyPrice;
          const displayPeriod =
            billingMode === "local" && tier.localPeriodLabel
              ? tier.localPeriodLabel
              : tier.periodLabel || "/ mes";

          return (
            <motion.div
              key={tier.id || idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                bounce: 0,
                duration: 0.4,
                delay: idx * 0.05,
              }}
              className={clsx(
                "relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-shadow",
                tier.highlighted
                  ? "bg-slate-900 text-white border border-slate-800 shadow-[0_28px_65px_-18px_rgba(15,23,42,0.45)]"
                  : "bg-white/75 backdrop-blur-[20px] backdrop-saturate-[180%] text-slate-900 border border-slate-200/70 border-t-white shadow-[0_14px_38px_-14px_rgba(15,23,42,0.08)]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span
                      className={clsx(
                        "text-[11px] font-semibold px-3 py-1 rounded-full",
                        tier.highlighted
                          ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                          : "bg-blue-50 text-blue-700",
                      )}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p
                  className={clsx(
                    "text-sm leading-relaxed",
                    tier.highlighted ? "text-slate-300" : "text-slate-600",
                  )}
                >
                  {tier.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-sm font-semibold opacity-75">
                    {tier.currency || "S/"}
                  </span>
                  <span className="text-4xl font-bold tracking-tight tabular-nums">
                    {displayPrice}
                  </span>
                  <span className="text-sm opacity-75">{displayPeriod}</span>
                </div>

                {tier.limits && tier.limits.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {tier.limits.map((lim, i) => (
                      <span
                        key={i}
                        className={clsx(
                          "text-[11px] font-medium px-2.5 py-1 rounded-full",
                          tier.highlighted
                            ? "bg-white/10 text-slate-200"
                            : "bg-slate-100 text-slate-700",
                        )}
                      >
                        {lim}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-6 space-y-2.5">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      <LuCheck
                        className={clsx(
                          "w-4 h-4 mt-0.5 shrink-0",
                          tier.highlighted ? "text-blue-400" : "text-blue-600",
                        )}
                      />
                      <span
                        className={
                          tier.highlighted ? "text-slate-200" : "text-slate-700"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={tier.ctaHref}
                target="_blank"
                rel="noreferrer"
                className={clsx(
                  "mt-8 w-full inline-flex items-center justify-center py-3 px-5 rounded-full font-semibold text-sm active:scale-[0.97] transition-all duration-100 ease-out",
                  tier.highlighted
                    ? "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_10px_25px_-6px_rgba(37,99,235,0.5)]"
                    : "bg-slate-900 hover:bg-slate-800 text-white",
                )}
              >
                {tier.ctaLabel}
              </a>
            </motion.div>
          );
        })}
      </div>

      {addonBanner && (
        <div className="mt-8 rounded-3xl bg-white/75 backdrop-blur-[20px] backdrop-saturate-[180%] border border-slate-200/70 border-t-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)]">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <LuSparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-block text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full mb-1">
                {addonBanner.badge}
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">
                {addonBanner.title}
              </h4>
              <p className="text-sm text-slate-600">{addonBanner.description}</p>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <span className="text-lg font-bold text-slate-900 tabular-nums">
              {addonBanner.price}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
