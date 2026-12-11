"use client";

import { useState } from "react";
import {
  AppleBentoGridComponent,
  AppleBentoItem,
} from "@/interface/component.interface";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import clsx from "clsx";
import {
  LuBoxes,
  LuCheck,
  LuFileSpreadsheet,
  LuLayoutDashboard,
  LuMonitorSmartphone,
  LuShieldCheck,
  LuShoppingBag,
  LuShoppingCart,
  LuX,
} from "react-icons/lu";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  pos: LuShoppingCart,
  sunat: LuFileSpreadsheet,
  almacen: LuBoxes,
  compras: LuShoppingBag,
  reportes: LuLayoutDashboard,
  desktop: LuMonitorSmartphone,
  seguridad: LuShieldCheck,
};

export default function AppleBentoGrid({
  eyebrow,
  title,
  subtitle,
  items,
}: AppleBentoGridComponent) {
  const [selected, setSelected] = useState<AppleBentoItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="max-w-3xl mb-10 sm:mb-14">
        {eyebrow && (
          <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600 mb-2">
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-900 leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {items.map((item, idx) => {
          const IconComponent =
            (item.icon && ICON_MAP[item.icon.toLowerCase()]) || LuLayoutDashboard;
          const isDark = item.tone === "dark";
          const isBlue = item.tone === "blue";

          return (
            <motion.button
              key={item.id || idx}
              type="button"
              onClick={() => setSelected(item)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: "spring",
                bounce: 0,
                duration: 0.4,
                delay: idx * 0.04,
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              className={clsx(
                "group relative text-left rounded-3xl p-6 sm:p-7 overflow-hidden transition-shadow duration-200 cursor-pointer flex flex-col justify-between",
                item.span === 2 ? "md:col-span-2" : "md:col-span-1",
                isDark
                  ? "bg-slate-900 text-white border border-white/10 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.5)]"
                  : isBlue
                    ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white border border-blue-400/40 shadow-[0_18px_40px_-15px_rgba(37,99,235,0.45)]"
                    : "bg-white/75 backdrop-blur-[20px] backdrop-saturate-[180%] text-slate-900 border border-slate-200/70 border-t-white shadow-[0_12px_32px_-12px_rgba(15,23,42,0.08)] hover:shadow-[0_20px_44px_-14px_rgba(15,23,42,0.14)]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={clsx(
                      "w-11 h-11 rounded-2xl flex items-center justify-center",
                      isDark || isBlue
                        ? "bg-white/15 text-white"
                        : "bg-blue-50 text-blue-600 border border-blue-100",
                    )}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span
                    className={clsx(
                      "text-[11px] font-semibold px-3 py-1 rounded-full",
                      isDark || isBlue
                        ? "bg-white/15 text-white/90"
                        : "bg-slate-100 text-slate-600",
                    )}
                  >
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-[-0.02em] mb-2">
                  {item.title}
                </h3>
                <p
                  className={clsx(
                    "text-sm leading-relaxed",
                    isDark || isBlue ? "text-white/80" : "text-slate-600",
                  )}
                >
                  {item.description}
                </p>
              </div>

              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-5 pt-4 border-t border-current/10 flex flex-wrap gap-2">
                  {item.highlights.slice(0, 3).map((hl, i) => (
                    <span
                      key={i}
                      className={clsx(
                        "inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full",
                        isDark || isBlue
                          ? "bg-white/10 text-white/90"
                          : "bg-slate-100/80 text-slate-700",
                      )}
                    >
                      <LuCheck className="w-3 h-3 shrink-0" />
                      {hl}
                    </span>
                  ))}
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Interruptible Apple-style translucent detail sheet */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.94, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ type: "spring", bounce: 0, duration: 0.32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white/90 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/80 shadow-[0_32px_80px_-20px_rgba(15,23,42,0.35)] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
                    {selected.badge}
                  </span>
                  <h3 className="text-2xl font-bold tracking-[-0.025em] text-slate-900">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Cerrar detalle"
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 active:scale-[0.95] transition-all duration-100"
                >
                  <LuX className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {selected.description}
              </p>

              {selected.previewImage && (
                <div className="mt-5 rounded-2xl overflow-hidden border border-slate-200/80">
                  <img
                    src={selected.previewImage}
                    alt={selected.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
              )}

              {selected.highlights && selected.highlights.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {selected.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <span className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <LuCheck className="w-3.5 h-3.5" />
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
