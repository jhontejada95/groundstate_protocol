"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { MapPin, FileCheck, Lock, Trees, Leaf, Coffee, Mountain, Filter, Search, Check, Activity } from "lucide-react";

const featureIcons: Record<string, React.ElementType> = { "map-pin": MapPin, "file-check": FileCheck, lock: Lock };
const assetIcons = [Trees, Leaf, Coffee, Mountain];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function RegistryPreview() {
  const t = useTranslations("registry");
  const features = t.raw("features") as { icon: string; text: string }[];
  const assets = t.raw("assets") as { id: string; name: string; meta: string; status: string }[];

  return (
    <section className="relative py-24 lg:py-36 bg-[var(--bg-primary)] overflow-hidden" id="registry">
      <div className="topo-lines-bg" />
      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left — copy */}
          <div className="lg:col-span-5">
            <motion.span
              className="eyebrow-accent block mb-7"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            >
              {t("eyebrow")}
            </motion.span>
            <motion.h2
              className="heading-display text-[clamp(2.2rem,4.6vw,3.8rem)] mb-7"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
            >
              {t("h2_pre")}<em>{t("h2_em")}</em>{t("h2_post")}
            </motion.h2>
            <motion.p
              className="text-[var(--text-secondary)] text-lg leading-[1.55] mb-10 font-light max-w-[460px]"
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.2 }}
            >
              {t("lead")}
            </motion.p>

            <div className="space-y-4">
              {features.map((f, i) => {
                const Icon = featureIcons[f.icon] || MapPin;
                return (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3.5"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-glow)] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={14} strokeWidth={1.8} className="text-[var(--accent)]" />
                    </div>
                    <span className="text-[0.95rem] text-[var(--text-secondary)] leading-[1.55] pt-1">{f.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right — Registry mockup */}
          <motion.div
            className="lg:col-span-7"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* Browser frame mockup */}
            <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--ground-black)] overflow-hidden shadow-2xl shadow-black/20">
              {/* Window chrome */}
              <div className="px-4 py-3 border-b border-white/5 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-3 py-1 rounded-md bg-white/5 inline-flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[var(--verification-lime)]" />
                    <span
                      className="text-[0.55rem] tracking-[0.15em] text-white/50"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                    >
                      groundstate.protocol/registry
                    </span>
                  </div>
                </div>
                <div className="w-16" />
              </div>

              {/* Toolbar */}
              <div className="px-5 py-3.5 border-b border-white/5 flex items-center justify-between gap-3 bg-white/[0.015]">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[0.6rem] font-medium tracking-[0.22em] uppercase text-white/50"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {t("preview_title")}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-white/30" />
                  <span
                    className="text-[0.55rem] tracking-[0.15em] text-[var(--verification-lime)]"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    LIVE
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button className="w-7 h-7 rounded-md hover:bg-white/5 transition-colors flex items-center justify-center" aria-label="Search">
                    <Search size={12} strokeWidth={1.6} className="text-white/50" />
                  </button>
                  <button className="w-7 h-7 rounded-md hover:bg-white/5 transition-colors flex items-center justify-center" aria-label="Filter">
                    <Filter size={12} strokeWidth={1.6} className="text-white/50" />
                  </button>
                </div>
              </div>

              {/* Asset rows */}
              <div className="divide-y divide-white/5">
                {assets.map((asset, i) => {
                  const Icon = assetIcons[i % assetIcons.length];
                  const isLime = asset.status === "VERIFIED" || asset.status === "VERIFICADO";
                  const StatusIcon = isLime ? Check : Activity;
                  return (
                    <div
                      key={asset.id}
                      className="px-5 py-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Asset thumbnail */}
                      <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[var(--mineral-green)]/40 to-[var(--mineral-green)]/10 border border-white/5 flex items-center justify-center shrink-0">
                        <Icon size={16} strokeWidth={1.6} className="text-[var(--carbon-moss)]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span
                            className="text-[0.58rem] tracking-[0.15em] text-white/45"
                            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                          >
                            {asset.id}
                          </span>
                          <span
                            className="text-[0.5rem] tracking-[0.15em] text-white/30"
                            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                          >
                            ·
                          </span>
                          <span
                            className="text-[0.55rem] tracking-[0.12em] uppercase text-white/35"
                            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                          >
                            {asset.meta}
                          </span>
                        </div>
                        <p
                          className="text-[0.92rem] text-white/90 truncate"
                          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                        >
                          {asset.name}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[0.5rem] font-medium tracking-[0.15em] uppercase ${
                            isLime
                              ? "bg-[var(--verification-lime)]/10 text-[var(--verification-lime)]"
                              : "bg-[var(--sand-ledger)]/10 text-[var(--sand-ledger)]"
                          }`}
                          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                        >
                          <StatusIcon size={9} strokeWidth={2.2} />
                          {asset.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}
              <div className="px-5 py-3.5 border-t border-white/5 flex items-center justify-between bg-white/[0.015]">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[0.5rem] tracking-[0.18em] uppercase text-white/35"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {t("hash_label")}
                  </span>
                  <span
                    className="text-[0.55rem] tracking-wider text-white/65"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {t("hash")}
                  </span>
                </div>
                <span
                  className="text-[0.5rem] tracking-[0.18em] uppercase text-[var(--verification-lime)]"
                  style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                >
                  {t("date")}
                </span>
              </div>
            </div>

            {/* Below: secondary info card with stats */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: "Assets", value: "247" },
                { label: "Hectares", value: "94.2k" },
                { label: "tCO₂e", value: "12.4M" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] px-4 py-3.5"
                >
                  <div
                    className="text-[0.5rem] tracking-[0.22em] uppercase text-[var(--text-muted)] mb-1.5"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {s.label}
                  </div>
                  <div
                    className="text-[1.4rem] font-medium tracking-[-0.02em] text-[var(--text-primary)] tabular-nums"
                    style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                  >
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
