"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function GamingVertical() {
  const t = useTranslations("gaming");
  const operators = t.raw("operators") as { id: string; name: string; program: string; metric: string }[];
  const mechanisms = t.raw("mechanisms") as { id: string; title: string; desc: string }[];

  return (
    <section
      className="relative py-32 lg:py-52 overflow-hidden bg-[var(--ground-black-deep)]"
      id="verticals"
    >
      {/* Vegas night image background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=2400&q=80&auto=format&fit=crop"
          alt=""
          fill
          aria-hidden="true"
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--ground-black-deep)] via-[var(--ground-black-deep)]/85 to-[var(--ground-black-deep)]" />
        <div className="absolute inset-0 bg-[var(--ground-black-deep)]/70" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20 lg:mb-28">
          <div className="lg:col-span-7">
            <motion.span
              className="block mb-7 text-[0.6875rem] font-medium tracking-[0.22em] uppercase text-[var(--accent)] inline-flex items-center gap-2.5"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              <span className="w-7 h-px bg-current" />
              {t("eyebrow")}
            </motion.span>
            <motion.h2
              className="text-[clamp(2.4rem,5.5vw,4.4rem)] font-medium leading-[1.0] tracking-[-0.045em] text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
            >
              {t("h2_pre")}<br />
              <em
                className="text-white/65 font-normal"
                style={{ fontFamily: "var(--font-source-serif), serif", letterSpacing: "-0.02em" }}
              >
                {t("h2_em")}
              </em>
            </motion.h2>
          </div>
          <motion.div
            className="lg:col-span-5 self-end"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-white/65 text-lg leading-[1.55] font-light">
              {t("lead")}
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Operators column */}
          <div className="lg:col-span-5">
            <span
              className="block mb-6 text-[0.55rem] font-medium tracking-[0.22em] uppercase text-white/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("operators_label")}
            </span>
            <div className="space-y-2.5">
              {operators.map((op, i) => (
                <motion.div
                  key={op.id}
                  className="group relative px-5 py-4 rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/15 transition-all duration-300 flex items-center gap-4"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <span
                    className="text-[0.7rem] tracking-[0.15em] text-white/30 w-6 shrink-0"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {op.id}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4
                      className="text-[0.95rem] font-medium tracking-[-0.01em] text-white"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {op.name}
                    </h4>
                    <p
                      className="text-[0.78rem] text-white/45 mt-0.5"
                      style={{ fontFamily: "var(--font-source-serif), serif", fontStyle: "italic" }}
                    >
                      {op.program}
                    </p>
                  </div>
                  <span
                    className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-md text-[0.55rem] font-medium tracking-[0.12em] uppercase bg-[var(--verification-lime)]/10 text-[var(--verification-lime)] border border-[var(--verification-lime)]/15"
                    style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                  >
                    {op.metric}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mechanisms column */}
          <div className="lg:col-span-7">
            <span
              className="block mb-6 text-[0.55rem] font-medium tracking-[0.22em] uppercase text-white/40"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("mechanisms_label")}
            </span>
            <div className="space-y-3">
              {mechanisms.map((m, i) => (
                <motion.div
                  key={m.id}
                  className="group p-6 lg:p-7 rounded-xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[var(--verification-lime)]/30 transition-all duration-400"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex items-start gap-5">
                    <span
                      className="text-[0.6rem] font-medium tracking-[0.18em] text-[var(--verification-lime)] shrink-0 pt-0.5"
                      style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
                    >
                      {m.id}
                    </span>
                    <div className="flex-1">
                      <h4
                        className="text-[1.05rem] font-medium tracking-[-0.015em] text-white mb-2.5"
                        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                      >
                        {m.title}
                      </h4>
                      <p className="text-[0.92rem] text-white/55 leading-[1.55]">{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
