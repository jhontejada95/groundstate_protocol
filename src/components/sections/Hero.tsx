"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.18 * i + 0.1, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const t = useTranslations("hero");
  const pills: string[] = t.raw("pills");

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Video background — drone aerial of tropical rainforest */}
      <div className="absolute inset-0 bg-[var(--ground-black-deep)]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=2400&q=80&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover video-fade-in"
          aria-hidden="true"
        >
          {/* Aerial rainforest river — Coverr CDN */}
          <source
            src="https://videos.pexels.com/video-files/2257012/2257012-uhd_2560_1440_24fps.mp4"
            type="video/mp4"
          />
        </video>

        {/* Layered overlays */}
        <div className="absolute inset-0 hero-overlay z-10" />
        <div
          className="absolute inset-0 z-10 mix-blend-multiply opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(11,15,13,0.4) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(11,15,13,0.6) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center max-w-[1280px] w-full mx-auto px-5 lg:px-10 pt-32 pb-32">
        {/* Status pill */}
        <motion.div
          className="mb-10"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-[var(--verification-lime)] pulse-dot" />
              <span className="relative w-2 h-2 rounded-full bg-[var(--verification-lime)]" />
            </span>
            <span
              className="text-[0.6rem] font-medium tracking-[0.22em] uppercase text-white/85"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("pill")}
            </span>
          </div>
        </motion.div>

        {/* H1 */}
        <motion.h1
          className="text-[clamp(2.6rem,7.5vw,6.5rem)] font-medium leading-[1.0] tracking-[-0.045em] text-white max-w-[1100px] mb-9"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
        >
          {t("h1_pre")}
          <em
            className="text-white/75 font-normal"
            style={{ fontFamily: "var(--font-source-serif), serif", letterSpacing: "-0.02em" }}
          >
            {t("h1_em")}
          </em>
          {t("h1_mid")}
          <span className="text-[var(--verification-lime)]">{t("h1_accent")}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-white/70 text-[1.05rem] lg:text-[1.15rem] leading-[1.55] max-w-[640px] mb-11 font-light"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
        >
          {t("subtitle")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <Button variant="primary" icon="arrow" href="#protocol">
            {t("cta_primary")}
          </Button>
          <Button variant="ghost" icon="arrow-up-right" href="#registry">
            {t("cta_secondary")}
          </Button>
        </motion.div>

        {/* Module pills */}
        <motion.div
          className="mt-10 flex flex-wrap gap-1.5 max-w-[560px]"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          {pills.map((pill: string) => (
            <div
              key={pill}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
            >
              <span className="w-1 h-1 rounded-full bg-[var(--verification-lime)]" />
              <span
                className="text-[0.6rem] font-medium tracking-[0.18em] uppercase text-white/75"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                {pill}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Hero bottom — quote + anchor asset card */}
      <motion.div
        className="relative z-20 border-t border-white/8 backdrop-blur-md bg-black/20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-7 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          {/* Founding quote */}
          <div className="max-w-[640px]">
            <p
              className="text-[0.6rem] font-medium tracking-[0.22em] uppercase text-white/45 mb-2.5"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("quote_label")}
            </p>
            <p
              className="text-base lg:text-lg leading-[1.45] text-white/85 font-light"
              style={{ fontFamily: "var(--font-source-serif), serif", fontStyle: "italic" }}
            >
              &ldquo;{t("quote")}&rdquo;
            </p>
          </div>

          {/* Anchor asset live card */}
          <div className="inline-flex items-stretch gap-0 rounded-xl border border-white/12 bg-black/40 backdrop-blur-md overflow-hidden">
            <div className="px-4 py-3.5 flex items-center gap-2.5 border-r border-white/10">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-[var(--verification-lime)] pulse-dot" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-[var(--verification-lime)]" />
              </span>
              <span
                className="text-[0.55rem] font-medium tracking-[0.22em] uppercase text-[var(--verification-lime)]"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                {t("anchor_asset.status")}
              </span>
            </div>
            <div className="px-4 py-3.5">
              <p
                className="text-[0.55rem] font-medium tracking-[0.18em] uppercase text-white/40 mb-1"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                {t("anchor_asset.label")}
              </p>
              <div className="flex items-baseline gap-2.5">
                <span
                  className="text-[0.95rem] font-medium tracking-[-0.01em] text-white"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  {t("anchor_asset.area")}
                </span>
                <span className="text-[0.7rem] text-white/55">·</span>
                <span className="text-[0.7rem] text-white/65">{t("anchor_asset.name")}</span>
              </div>
            </div>
            <div className="hidden md:flex items-center px-4 py-3.5 border-l border-white/10">
              <CheckCircle2 size={14} className="text-[var(--verification-lime)]" strokeWidth={1.8} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Subtle scroll cue */}
      <motion.div
        className="absolute bottom-[110px] right-8 hidden lg:flex flex-col items-center gap-2 z-20 text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span
          className="text-[0.55rem] font-medium tracking-[0.3em] uppercase rotate-90 origin-center mb-12"
          style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
        >
          {t("scroll_label")}
        </span>
        <span className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}
