"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import LangToggle from "@/components/ui/LangToggle";
import { Menu, X } from "lucide-react";

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const links = [
    { label: t("protocol"), href: "#protocol" },
    { label: t("registry"), href: "#registry" },
    { label: t("assets"), href: "#assets" },
    { label: t("verticals"), href: "#verticals" },
    { label: t("manifesto"), href: "#manifesto" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--bg-primary)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 lg:px-10 flex items-center justify-between h-16 lg:h-[72px]">
        <a href="#" className="shrink-0 group">
          <Logo />
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.78rem] font-medium tracking-tight text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LangToggle />
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[var(--border-default)] bg-[var(--bg-card-elevated)]/60 backdrop-blur-md text-[0.75rem] font-medium tracking-tight text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all"
          >
            {t("contact")}
          </a>
          <button
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-full border border-[var(--border-default)] bg-[var(--bg-card-elevated)]/60 backdrop-blur-md text-[var(--text-secondary)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={15} strokeWidth={1.8} /> : <Menu size={15} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — fullscreen */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-[var(--bg-primary)]/98 backdrop-blur-xl">
          <nav className="flex flex-col px-6 py-10 gap-1">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 border-b border-[var(--border-subtle)] text-2xl font-medium tracking-tight text-[var(--text-primary)] transition-opacity"
                style={{
                  animation: `video-fade-in 0.4s ease-out ${i * 0.05}s backwards`,
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--verification-lime)] text-[var(--ground-black)] text-base font-medium"
            >
              {t("contact")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
