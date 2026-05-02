"use client";

import { useTranslations } from "next-intl";
import Logo from "@/components/ui/Logo";
import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const t = useTranslations("footer");
  const colProtocol = t.raw("col_protocol") as { title: string; links: string[] };
  const colCompany = t.raw("col_company") as { title: string; links: string[] };
  const colResources = t.raw("col_resources") as { title: string; links: string[] };

  const columns = [colProtocol, colCompany, colResources];

  const socials = [
    { Icon: Twitter, href: "#", label: "Twitter" },
    { Icon: Linkedin, href: "#", label: "LinkedIn" },
    { Icon: Github, href: "#", label: "GitHub" },
  ];

  return (
    <footer className="relative bg-[var(--bg-primary)] border-t border-[var(--border-subtle)]">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-10 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Logo className="mb-5" />
            <p className="text-[0.95rem] text-[var(--text-muted)] leading-[1.55] max-w-[400px] mb-6">
              {t("manifesto_excerpt")}
            </p>
            <p
              className="text-[0.6rem] font-medium tracking-[0.22em] uppercase text-[var(--text-soft)] mb-5"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("tagline")}
            </p>
            <div className="flex gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[var(--border-default)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
                >
                  <Icon size={14} strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col, idx) => (
            <div key={col.title} className={`lg:col-span-2 ${idx === 0 ? "lg:col-start-7" : ""}`}>
              <h4
                className="text-[0.55rem] font-medium tracking-[0.22em] uppercase text-[var(--text-soft)] mb-5"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[0.88rem] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="pt-7 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <span
            className="text-[0.6rem] font-medium tracking-[0.18em] uppercase text-[var(--text-soft)]"
            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
          >
            {t("copyright")}
          </span>
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-glow)] border border-[var(--accent)]/20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" />
            <span
              className="text-[0.55rem] font-medium tracking-[0.22em] uppercase text-[var(--accent)]"
              style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
            >
              {t("version")}
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
