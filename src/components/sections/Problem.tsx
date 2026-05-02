"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { TrendingDown, AlertTriangle, Layers3 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

const tileIcons = [TrendingDown, AlertTriangle, Layers3];

export default function Problem() {
  const t = useTranslations("problem");
  const stats = t.raw("stats") as { value: string; label: string; desc: string }[];

  return (
    <section
      className="relative py-32 lg:py-52 bg-[var(--bg-primary)] grain"
      id="problem"
    >
      <div className="topo-lines-bg" />
      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20 lg:mb-32">
          <div className="lg:col-span-5">
            <motion.span
              className="eyebrow-accent block mb-10"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              {t("eyebrow")}
            </motion.span>
            <motion.h2
              className="heading-display text-[clamp(2.2rem,5vw,4.2rem)]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
            >
              {t("h2_pre")}<br />
              <em>{t("h2_em")}</em>
            </motion.h2>
          </div>
          <motion.div
            className="lg:col-span-6 lg:col-start-7 self-end"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-[var(--text-secondary)] text-xl leading-[1.75] font-light">
              {t("lead")}
            </p>
          </motion.div>
        </div>

        {/* Stat tiles */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {stats.map((stat, i) => {
            const Icon = tileIcons[i];
            return (
              <motion.div
                key={i}
                className="group relative p-10 lg:p-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Subtle accent corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent-glow)] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-9">
                    <span
                      className="text-[0.6rem] font-medium tracking-[0.22em] uppercase text-[var(--text-muted)]"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                    >
                      {String(i + 1).padStart(2, "0")} / {stat.label}
                    </span>
                    <Icon size={16} strokeWidth={1.6} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                  </div>

                  <div
                    className="text-[clamp(2.5rem,4.5vw,3.6rem)] font-medium leading-[1] tracking-[-0.04em] text-[var(--text-primary)] mb-9 tabular-nums"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {stat.value}
                  </div>

                  <p className="text-[0.92rem] text-[var(--text-muted)] leading-[1.55]">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
