type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

/** Full lockup: FP monogram + wordmark + tagline. Header/footer use. */
export default function Logo({ variant = "light", className }: LogoProps) {
  const ink = variant === "light" ? "white" : "#1c3d2a";
  return (
    <svg
      viewBox="0 0 220 52"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke={ink}
        strokeWidth="1.5"
      />
      <text
        x="26"
        y="34"
        fontFamily="Georgia, serif"
        fontSize="19"
        fontWeight="700"
        fill={ink}
        textAnchor="middle"
        letterSpacing="-0.5"
      >
        FP
      </text>
      <text
        x="62"
        y="22"
        fontFamily="Georgia, serif"
        fontSize="18"
        fontWeight="700"
        fill={ink}
        letterSpacing="0.5"
      >
        Fröb Partner
      </text>
      <text
        x="64"
        y="37"
        fontFamily="Georgia, serif"
        fontSize="8.5"
        fontWeight="400"
        fill="#4a8c62"
        letterSpacing="4"
      >
        DIN HYRESPARTNER
      </text>
    </svg>
  );
}
