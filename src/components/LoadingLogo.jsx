import { motion, useReducedMotion } from "framer-motion";
import { Newspaper } from "lucide-react";

function Dots() {
  const reduce = useReducedMotion();
  if (reduce) return <span className="text-gray-500 dark:text-gray-400">...</span>;

  return (
    <span className="inline-flex gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-primary-500/80"
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </span>
  );
}

export default function LoadingLogo({ label = "Curating headlines…" }) {
  const reduce = useReducedMotion();

  return (
    <div className="w-[320px] max-w-[92vw]">
      <div className="relative">
        {/* glow */}
        <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-r from-primary-500/25 via-accent-500/20 to-primary-500/25 blur-2xl" />

        {/* card */}
        <div className="relative glass-card rounded-[28px] border border-white/10 dark:border-white/5 shadow-2xl overflow-hidden">
          {/* top bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-black/5 dark:border-white/10">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-black tracking-wider text-white bg-red-500">
                LIVE
              </span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                WOW News Signal
              </span>
            </div>

            <motion.span
              className="text-[11px] font-semibold text-gray-500 dark:text-gray-400"
              animate={reduce ? {} : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              syncing
            </motion.span>
          </div>

          {/* center logo + orbital ring */}
          <div className="px-6 pt-7 pb-6 text-center">
            <div className="relative mx-auto w-[74px] h-[74px]">
              <motion.div
                className="absolute -inset-[10px] rounded-[26px]"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(99,102,241,.0), rgba(99,102,241,.9), rgba(34,211,238,.9), rgba(99,102,241,.0))",
                  filter: "blur(0px)",
                }}
                animate={reduce ? {} : { rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative w-full h-full rounded-[22px] bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center shadow-xl shadow-primary-500/25">
                <Newspaper className="w-8 h-8 text-white" />
              </div>
            </div>

            <div className="mt-4 font-display font-extrabold text-2xl gradient-text">
              WOW News
            </div>

            <div className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {label} <Dots />
            </div>

            {/* tiny “signal” lines */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="h-2 rounded-full bg-gray-200/70 dark:bg-gray-800/70 overflow-hidden relative"
                  animate={reduce ? {} : { opacity: [0.55, 1, 0.55] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.15 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer" />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ticker */}
          <div className="border-t border-black/5 dark:border-white/10 bg-white/40 dark:bg-black/20">
            <div className="overflow-hidden">
              <motion.div
                className="flex items-center gap-3 px-5 py-4 whitespace-nowrap"
                animate={reduce ? {} : { x: [0, -420] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                {["Breaking", "Markets", "Science", "Health", "Sports", "Tech", "World"].map(
                  (t, idx) => (
                    <span
                      key={`${t}-${idx}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold
                                 bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    >
                      {t}
                    </span>
                  )
                )}

                {/* repeat once to avoid empty gap */}
                {["Breaking", "Markets", "Science", "Health", "Sports", "Tech", "World"].map(
                  (t, idx) => (
                    <span
                      key={`${t}-r-${idx}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold
                                 bg-gray-900 text-white dark:bg-white dark:text-gray-900"
                    >
                      {t}
                    </span>
                  )
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}