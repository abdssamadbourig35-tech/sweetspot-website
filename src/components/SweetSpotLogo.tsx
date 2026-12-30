interface SweetSpotLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  wordmarkColor?: string;
}

export function SweetSpotLogo({
  className = '',
  size = 'md',
  showWordmark = true,
  wordmarkColor = 'text-[#FFF4F0]',
}: SweetSpotLogoProps) {
  const iconDims =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const textClass =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {/* Blush pink map-pin with an "S" inside a deep burgundy circle */}
      <svg
        viewBox="0 0 48 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        {/* Subtle ground shadow oval */}
        <ellipse cx="24" cy="49.5" rx="10" ry="2.6" fill="#F2C4C4" opacity="0.45" />
        {/* Blush pink map pin silhouette */}
        <path
          d="M24 2C13.506 2 5 10.506 5 21C5 34.25 21.15 46.8 23.06 48.22C23.62 48.64 24.38 48.64 24.94 48.22C26.85 46.8 43 34.25 43 21C43 10.506 34.494 2 24 2Z"
          fill="#F2C4C4"
        />
        {/* Inner deep burgundy circle */}
        <circle cx="24" cy="20.5" r="12.5" fill="#7A1E22" />
        {/* Rounded playful S inside */}
        <text
          x="24"
          y="25.8"
          textAnchor="middle"
          fill="#F2C4C4"
          fontFamily="'Fredoka', ui-rounded, system-ui, sans-serif"
          fontWeight="700"
          fontSize="16"
        >
          S
        </text>
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight leading-none whitespace-nowrap ${textClass} ${wordmarkColor}`}
        >
          SweetSpot
        </span>
      )}
    </span>
  );
}
