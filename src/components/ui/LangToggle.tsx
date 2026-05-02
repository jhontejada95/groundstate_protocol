"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export default function LangToggle() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const setLocale = (next: "en" | "es") => {
    if (next === locale) return;
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  };

  return (
    <div
      className="inline-flex items-center rounded-full border border-[var(--border-default)] bg-[var(--bg-card-elevated)]/60 backdrop-blur-md p-0.5"
      role="group"
      aria-label="Language"
    >
      {(["en", "es"] as const).map((lng) => {
        const active = locale === lng;
        return (
          <button
            key={lng}
            onClick={() => setLocale(lng)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full text-[0.65rem] font-medium tracking-[0.18em] uppercase transition-all duration-200 ${
              active
                ? "bg-[var(--verification-lime)] text-[var(--ground-black)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
          >
            {lng}
          </button>
        );
      })}
    </div>
  );
}
