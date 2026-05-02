"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { MapPin } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function AnchorAsset() {
  const t = useTranslations("anchor");
  const headers = t.raw("table_headers") as string[];
  const projects = t.raw("projects") as { name: string; area: string; carbon: string; impact: string }[];

  return (
    <section
      className="relative bg-[var(--bg-secondary)] overflow-hidden"
      id="assets"
    >
      {/* Top hero — full-bleed image */}
      <div className="relative w-full h-[44vh] lg:h-[60vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=2400&q=85&auto=format&fit=crop"
          alt="Aerial view of tropical rainforest river — Colombian Orinoquía"
          fill
          priority={false}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-secondary)]/50 via-transparent to-[var(--bg-secondary)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-secondary)]/40 to-transparent" />

        {/* Floating coordinate label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-8 left-5 lg:bottom-12 lg:left-10 z-10 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 border border-white/15 bg-black/30 backdrop-blur-md"
        >
          <MapPin size={11} strokeWidth={1.8} className="text-[var(--verification-lime)]" />
          <span
            className="text-[0.55rem] tracking-[0.22em] uppercase text-white/85"
            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
          >
            3.2°N · 73.8°W · Meta, Colombia
          </span>
        </motion.div>
      </div>

      <div className="relative -mt-24 lg:-mt-36 max-w-[1280px] mx-auto px-5 lg:px-10 pb-32 lg:pb-52">
        {/* Header card on top */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20">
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

        {/* Projects table */}
        <motion.div
          className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] overflow-hidden mb-12"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[var(--border-subtle)]">
                  {headers.map((h) => (
                    <th
                      key={h}
                      className="px-6 py-5 text-[0.55rem] font-medium tracking-[0.22em] uppercase text-[var(--text-muted)] whitespace-nowrap"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {projects.map((p, i) => (
                  <motion.tr
                    key={i}
                    className="hover:bg-[var(--bg-tertiary)]/40 transition-colors group"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                  >
                    <td className="px-6 py-5">
                      <div
                        className="text-[0.95rem] font-medium tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {p.name}
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span
                        className="text-[0.85rem] text-[var(--text-secondary)] tabular-nums"
                        style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                      >
                        {p.area}
                      </span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span
                        className="text-[0.85rem] text-[var(--accent)] tabular-nums"
                        style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                      >
                        {p.carbon}
                      </span>
                    </td>
                    <td className="px-6 py-5 max-w-md">
                      <p className="text-[0.86rem] text-[var(--text-muted)] leading-[1.5]">{p.impact}</p>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Closing line */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-12 gap-10 items-end"
        >
          <div className="lg:col-span-7">
            <p className="heading-display text-[clamp(1.8rem,3.5vw,2.6rem)] mb-4">
              {t("closing")}
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[var(--text-muted)] text-base leading-[1.6]">
              {t("closing_sub")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
