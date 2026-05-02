"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Building, Plane, Landmark, ShoppingBag, Building2, Wheat, Cpu, Globe,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  building: Building,
  plane: Plane,
  landmark: Landmark,
  "shopping-bag": ShoppingBag,
  "building-2": Building2,
  wheat: Wheat,
  cpu: Cpu,
  globe: Globe,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function HorizontalScale() {
  const t = useTranslations("scale");
  const verticals = t.raw("verticals") as {
    title: string; buyers: string; desc: string; icon: string;
  }[];

  return (
    <section className="relative py-32 lg:py-52 bg-[var(--bg-primary)] overflow-hidden grain">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {verticals.map((v, i) => {
            const Icon = iconMap[v.icon] || Globe;
            return (
              <motion.div
                key={v.title}
                className="group relative p-8 lg:p-9 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-all duration-400 hover:-translate-y-1 overflow-hidden flex flex-col"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] group-hover:bg-[var(--accent-glow)] flex items-center justify-center mb-7 transition-colors">
                  <Icon size={15} strokeWidth={1.6} className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
                </div>
                <h3
                  className="text-[1.02rem] font-medium tracking-[-0.015em] text-[var(--text-primary)] mb-2.5"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-[0.92rem] text-[var(--text-muted)] leading-[1.7] mb-7 flex-1">{v.desc}</p>
                <span
                  className="text-[0.55rem] font-medium tracking-[0.18em] uppercase text-[var(--text-soft)] group-hover:text-[var(--text-muted)] transition-colors pt-4 border-t border-[var(--border-subtle)]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  {v.buyers}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
