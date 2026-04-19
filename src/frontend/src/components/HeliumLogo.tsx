import { useId } from "react";

type LogoSize = "sm" | "md" | "lg";

interface HeliumLogoProps {
  size?: LogoSize;
  showWordmark?: boolean;
  className?: string;
}

const SIZE_MAP: Record<LogoSize, { svg: number; text: string }> = {
  sm: { svg: 32, text: "text-lg" },
  md: { svg: 48, text: "text-2xl" },
  lg: { svg: 96, text: "text-4xl" },
};

export function HeliumLogo({
  size = "md",
  showWordmark = true,
  className = "",
}: HeliumLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradientId = `hd-grad-${uid}`;
  const { svg: svgSize, text: textClass } = SIZE_MAP[size];

  return (
    <div className={`logo-container gap-2.5 ${className}`}>
      {/* SVG mark */}
      <svg
        width={svgSize}
        height={svgSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg flex-shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            {/* Indigo → amber gradient matching app palette */}
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* ── H letterform ── */}
        <g className="h-letterform">
          {/* Left vertical bar */}
          <line
            x1="7"
            y1="10"
            x2="7"
            y2="30"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Right vertical bar */}
          <line
            x1="17"
            y1="10"
            x2="17"
            y2="30"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Crossbar */}
          <line
            x1="7"
            y1="20"
            x2="17"
            y2="20"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* ── Sound waves (3 arcs, right side) ── */}
        <g className="sound-waves">
          {/* Wave 1 — closest, smallest */}
          <path
            d="M 21 17 Q 26 20 21 23"
            stroke={`url(#${gradientId})`}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            opacity="1"
          />
          {/* Wave 2 — medium */}
          <path
            d="M 24 14.5 Q 32 20 24 25.5"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.75"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
          {/* Wave 3 — outermost, largest */}
          <path
            d="M 27 12 Q 38 20 27 28"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
        </g>
      </svg>

      {/* Wordmark */}
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight leading-none ${textClass} whitespace-nowrap`}
        >
          <span className="text-gradient-primary">Helium</span>
          <span className="text-gradient-accent ml-0.5">Dock</span>
        </span>
      )}
    </div>
  );
}
