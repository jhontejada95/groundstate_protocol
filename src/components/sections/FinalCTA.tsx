"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Mail, FileDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 0.61, 0.36, 1] as const } },
};

export default function FinalCTA() {
  const t = useTranslations("cta");

  return (
    <section
      className="relative py-24 lg:py-36 bg-[var(--bg-secondary)] overflow-hidden"
      id="contact"
    >
      <div className="relative max-w-[1280px] mx-auto px-5 lg:px-10">
        <motion.div
          className="relative rounded-3xl p-10 sm:p-14 lg:p-20 text-center overflow-hidden"
          style={{
            backgroundColor: "var(--cloud-white-warm)",
            backgroundImage:
              "radial-gradient(circle at 30% 20%, rgba(184, 255, 92, 0.12) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(216, 199, 163, 0.18) 0%, transparent 60%)",
          }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Subtle accent bar at top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-[var(--ground-black)]/20" />

          <span
            className="block mb-7 text-[0.6875rem] font-medium tracking-[0.22em] uppercase text-[var(--ground-black)]/55"
            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
          >
            {t("eyebrow")}
          </span>

          <h2
            className="text-[clamp(2.2rem,5.5vw,4.6rem)] font-medium leading-[1.0] tracking-[-0.045em] text-[var(--ground-black)] mb-7 max-w-[820px] mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            {t("h2_pre")}
            <em
              className="font-normal text-[var(--ground-black)]/60"
              style={{ fontFamily: "var(--font-source-serif), serif", letterSpacing: "-0.02em" }}
            >
              {t("h2_em")}
            </em>
          </h2>

          <p className="text-[var(--ground-black)]/65 text-lg leading-[1.55] max-w-[600px] mx-auto mb-10 font-light">
            {t("subtitle")}
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:hello@groundstate.protocol"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--ground-black)] text-[var(--cloud-white)] text-[0.875rem] font-medium tracking-[-0.005em] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <Mail size={15} strokeWidth={1.8} />
              <span>{t("cta_primary")}</span>
            </a>
            <a
              href="#"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[var(--ground-black)]/20 text-[var(--ground-black)] hover:border-[var(--ground-black)]/40 hover:bg-[var(--ground-black)]/5 text-[0.875rem] font-medium tracking-[-0.005em] transition-all duration-300"
            >
              <FileDown size={15} strokeWidth={1.8} />
              <span>{t("cta_secondary")}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
