"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Database, Satellite, ShieldCheck, Layers, Check, Lock, Activity, Zap } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  database: Database,
  satellite: Satellite,
  "shield-check": ShieldCheck,
  layers: Layers,
};

const badgeIconMap: Record<string, React.ElementType> = {
  VERIFIED: Check,
  VERIFICADO: Check,
  LOCKED: Lock,
  BLOQUEADO: Lock,
  "MRV ACTIVE": Activity,
  "MRV ACTIVO": Activity,
  "CCP ALIGNED": Check,
  "CCP ALINEADO": Check,
  "LIVE · GAMING": Zap,
  "EN VIVO · GAMING": Zap,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function Architecture() {
  const t = useTranslations("architecture");
  const modules = t.raw("modules") as {
    id: string; title: string; icon: string; desc: string; badges: string[];
  }[];

  return (
    <section
      className="relative py-32 lg:py-52 bg-[var(--bg-secondary)] overflow-hidden"
      id="protocol"
    >
      {/* Subtle grid backdrop */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20 lg:mb-28">
          <div className="lg:col-span-6">
            <motion.span
              className="eyebrow-accent block mb-10"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            >
              {t("eyebrow")}
            </motion.span>
            <motion.h2
              className="heading-display text-[clamp(2.2rem,5vw,4.2rem)]"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
            >
              {t("h2_pre")}<br />
              <em>{t("h2_em")}</em>
            </motion.h2>
          </div>
          <motion.div
            className="lg:col-span-5 lg:col-start-8 self-end"
            variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-[var(--text-secondary)] text-xl leading-[1.75] font-light">
              {t("lead")}
            </p>
          </motion.div>
        </div>

        {/* Modules */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {modules.map((mod, i) => {
            const Icon = iconMap[mod.icon] || Database;
            return (
              <motion.div
                key={mod.id}
                className="group relative p-8 lg:p-9 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.07 }}
              >
                {/* Top index */}
                <div className="flex items-center justify-between mb-9">
                  <span
                    className="text-[0.55rem] font-medium tracking-[0.25em] uppercase text-[var(--text-muted)]"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {mod.id}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-glow)] flex items-center justify-center">
                    <Icon size={16} strokeWidth={1.6} className="text-[var(--accent)]" />
                  </div>
                </div>

                {/* Title — stays prominent in display, not in mono */}
                <h3
                  className="text-[1.2rem] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--text-primary)] mb-3"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {mod.title}
                </h3>

                <p className="text-[0.92rem] text-[var(--text-muted)] leading-[1.7] mb-9 min-h-[80px]">
                  {mod.desc}
                </p>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 pt-5 border-t border-[var(--border-subtle)]">
                  {mod.badges.map((badge) => {
                    const BadgeIcon = badgeIconMap[badge] || Check;
                    const isLime =
                      badge.includes("VERIFIED") ||
                      badge.includes("VERIFICADO") ||
                      badge.includes("ACTIVE") ||
                      badge.includes("ACTIVO") ||
                      badge.includes("LIVE") ||
                      badge.includes("EN VIVO") ||
                      badge.includes("ALIGNED") ||
                      badge.includes("ALINEADO");
                    return (
                      <span
                        key={badge}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[0.55rem] font-medium tracking-[0.15em] uppercase ${
                          isLime
                            ? "bg-[var(--accent-glow)] text-[var(--accent)]"
                            : "bg-[var(--bg-tertiary)] text-[var(--text-muted)]"
                        }`}
                        style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                      >
                        <BadgeIcon size={9} strokeWidth={2} />
                        {badge}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
