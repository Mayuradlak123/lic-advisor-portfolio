interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Original geometric heritage crest representing 40 years of trust & protection.
 */
export function BrandMark({ variant = "dark", className = "w-10 h-10" }: BrandMarkProps) {
  const strokePrimary = variant === "dark" ? "#0f294a" : "#f6eedb";
  const fillPrimary = variant === "dark" ? "#0f294a" : "#173a66";
  const accentGold = "#c49a3a";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer shield frame */}
      <path
        d="M24 4L40 10V23.5C40 33.4 33.1 40.9 24 44C14.9 40.9 8 33.4 8 23.5V10L24 4Z"
        fill={fillPrimary}
        stroke={accentGold}
        strokeWidth="1.75"
      />
      {/* Inner hairline border */}
      <path
        d="M24 7.8L36.5 12.5V23.3C36.5 31.2 31.1 37.3 24 39.9C16.9 37.3 11.5 31.2 11.5 23.3V12.5L24 7.8Z"
        stroke={strokePrimary === "#0f294a" ? "#dfc37d" : "#c49a3a"}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Subtle rising architectural arch / pillar motif */}
      <path
        d="M17.5 30V21.5C17.5 17.9 20.4 15 24 15C27.6 15 30.5 17.9 30.5 21.5V30"
        stroke="#f6eedb"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M15.5 30H32.5" stroke={accentGold} strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="24" cy="22.5" r="2.6" fill={accentGold} />
      <path d="M24 25.1V30" stroke="#f6eedb" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
