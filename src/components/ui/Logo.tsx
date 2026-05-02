interface LogoProps {
  className?: string;
  variant?: "full" | "mark";
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", variant = "full", size = "md" }: LogoProps) {
  const dim = size === "sm" ? 28 : size === "lg" ? 44 : 36;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Logo Mark — orbital node above stratified horizon */}
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer orbit ring — sand */}
        <circle
          cx="20"
          cy="14"
          r="9.5"
          stroke="var(--warm)"
          strokeWidth="1"
          fill="none"
          opacity="0.35"
        />
        {/* Inner halo — lime */}
        <circle
          cx="20"
          cy="14"
          r="5.5"
          stroke="var(--verification-lime)"
          strokeWidth="1"
          fill="none"
          opacity="0.55"
        />
        {/* Core node */}
        <circle cx="20" cy="14" r="2.4" fill="var(--verification-lime)" />

        {/* Stratified horizon — three lines descending in opacity */}
        <line x1="3"  y1="27" x2="37" y2="27" stroke="var(--warm)" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="6"  y1="32" x2="34" y2="32" stroke="var(--warm)" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
        <line x1="10" y1="37" x2="30" y2="37" stroke="var(--warm)" strokeWidth="1"   strokeLinecap="round" opacity="0.28" />
      </svg>

      {variant === "full" && (
        <div className="flex flex-col leading-none">
          <span
            className="text-[1.05rem] font-medium tracking-[-0.02em] text-[var(--text-primary)]"
            style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
          >
            Groundstate
          </span>
          <span
            className="text-[0.55rem] font-medium tracking-[0.32em] text-[var(--text-muted)] mt-[3px] uppercase"
            style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}
          >
            Protocol
          </span>
        </div>
      )}
    </div>
  );
}
