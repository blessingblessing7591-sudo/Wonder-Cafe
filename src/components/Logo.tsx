interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export function Logo({ compact = false, light = false }: LogoProps) {
  const ink = light ? "#F5EBDD" : "#35251D";
  const gold = "#C49A52";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        viewBox="0 0 88 88"
        className={compact ? "h-11 w-11" : "h-14 w-14"}
        role="img"
        aria-label="Wonder Café logo"
      >
        <circle cx="44" cy="44" r="42" fill={light ? "#2A1C16" : "#F5EBDD"} stroke={gold} strokeWidth="1.6" />
        <circle cx="44" cy="44" r="36.5" fill="none" stroke={gold} strokeWidth="0.7" />
        <path
          d="M18 44c8-18 44-18 52 0"
          fill="none"
          stroke={gold}
          strokeWidth="0.8"
        />
        <path
          d="M18 44c8 18 44 18 52 0"
          fill="none"
          stroke={gold}
          strokeWidth="0.8"
        />
        <path d="M28 38h24v8.5c0 9.2-5.2 14.5-12 14.5s-12-5.3-12-14.5z" fill="none" stroke={ink} strokeWidth="1.8" />
        <path d="M52 41.5h4.4c3.2 0 5.4 2.1 5.4 4.8s-2.2 4.8-5.4 4.8H52" fill="none" stroke={ink} strokeWidth="1.8" />
        <path d="M32 35c3.4-4.8 12.6-4.8 17.2 0" fill="none" stroke={gold} strokeWidth="1.3" />
        <path d="M36 32.2c1.6-2.4 6.4-2.4 8.4 0" fill="none" stroke={gold} strokeWidth="1.1" />
        <text
          x="44"
          y="30"
          textAnchor="middle"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="9"
          fill={gold}
          letterSpacing="1.5"
        >
          W
        </text>
      </svg>
      <span className="leading-none">
        <span
          className={`block font-logo tracking-[0.22em] ${compact ? "text-[0.78rem]" : "text-sm"} ${light ? "text-cream" : "text-brown"}`}
        >
          WONDER CAFÉ
        </span>
        <span
          className={`mt-1 block font-script ${compact ? "text-lg" : "text-xl"} ${light ? "text-gold-soft" : "text-burgundy"}`}
        >
          Golden Era
        </span>
      </span>
    </span>
  );
}
