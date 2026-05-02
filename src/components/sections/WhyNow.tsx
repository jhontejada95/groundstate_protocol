"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function WhyNow() {
  const t = useTranslations("whynow");
  const cards = t.raw("cards") as { year: string; title?: string; text: string }[];

  return (
    <section
      className="relative py-32 lg:py-52 bg-[var(--bg-secondary)] overflow-hidden"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "1px 80px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20 lg:mb-28">
          <div className="lg:col-span-7">
            <motion.span
              className="eyebrow-accent block mb-10"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            >
              {t("eyebrow")}
            </motion.span>
            <motion.h2
              className="heading-display text-[clamp(2.4rem,5.5vw,4.4rem)]"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
            >
              {t("h2_pre")}<br />
              <em>{t("h2_em")}</em>
            </motion.h2>
          </div>
          <motion.div
            className="lg:col-span-5 self-end"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-[var(--text-secondary)] text-xl leading-[1.75] font-light">
              {t("lead")}
            </p>
          </motion.div>
        </div>

        {/* Timeline cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative">
          {/* Connecting line on lg+ */}
          <div className="hidden lg:block absolute top-[42px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border-default)] to-transparent" />

          {cards.map((card, i) => (
            <motion.div
              key={card.year}
              className="relative p-8 lg:p-9 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-all duration-400 hover:-translate-y-1"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.08 }}
            >
              {/* Connection node */}
              <div className="hidden lg:block absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg-secondary)]" />

              <div
                className="text-[clamp(2rem,3.5vw,2.8rem)] font-medium leading-[1] tracking-[-0.04em] text-[var(--accent)] mb-7 tabular-nums"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                {card.year}
              </div>
              {card.title && (
                <h4
                  className="text-[0.95rem] font-medium tracking-[-0.01em] text-[var(--text-primary)] mb-3"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {card.title}
                </h4>
              )}
              <p className="text-[0.92rem] text-[var(--text-muted)] leading-[1.7]">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
