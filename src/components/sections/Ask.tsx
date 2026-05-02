"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { KeyRound, BadgeCheck, Network } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const } },
};

const askIcons = [KeyRound, BadgeCheck, Network];

export default function Ask() {
  const t = useTranslations("ask");
  const cards = t.raw("cards") as { id: string; title: string; desc: string }[];

  return (
    <section className="relative py-32 lg:py-52 bg-[var(--bg-primary)] overflow-hidden grain" id="manifesto">
      <div className="topo-lines-bg" />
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

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {cards.map((card, i) => {
            const Icon = askIcons[i];
            return (
              <motion.div
                key={card.id}
                className="group relative p-10 lg:p-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[var(--accent-glow)] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative">
                  <div className="flex items-center justify-between mb-9">
                    <span
                      className="text-[0.55rem] font-medium tracking-[0.25em] uppercase text-[var(--text-muted)]"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                    >
                      {card.id}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-[var(--accent-glow)] flex items-center justify-center">
                      <Icon size={17} strokeWidth={1.5} className="text-[var(--accent)]" />
                    </div>
                  </div>

                  <h3
                    className="text-[1.5rem] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--text-primary)] mb-5"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-[0.95rem] text-[var(--text-muted)] leading-[1.7]">{card.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
