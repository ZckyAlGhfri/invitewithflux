export default function FluxMonogram({ size = 34, dark = true, className = '' }) {
  const accent = dark ? '#D4AF37' : '#B5892E';
  const bright = dark ? '#F0D484' : '#C99B3B';
  const fill = dark ? '#0E0D0B' : '#14120E';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Outer hairline emblem frame */}
      <rect
        x="2.2"
        y="2.2"
        width="43.6"
        height="43.6"
        rx="11"
        fill={fill}
        stroke={accent}
        strokeWidth="1.35"
        strokeOpacity="0.72"
      />
      {/* Subtle 4-point celestial crest above envelope */}
      <path
        d="M24 9.5L25 12L27.5 13L25 14L24 16.5L23 14L20.5 13L23 12L24 9.5Z"
        fill={bright}
        fillOpacity="0.92"
      />
      {/* Luxury invitation envelope body */}
      <rect
        x="10.5"
        y="19"
        width="27"
        height="18.5"
        rx="2.6"
        stroke={accent}
        strokeWidth="1.65"
      />
      {/* Lower diagonal inner envelope folds */}
      <path
        d="M11.6 36.6L20.2 28.4M36.4 36.6L27.8 28.4"
        stroke={accent}
        strokeWidth="1.15"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      {/* Symmetrical envelope V-flap */}
      <path
        d="M11.2 20.1L24 29.4L36.8 20.1"
        stroke={bright}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Diamond wax seal at the flap apex */}
      <path
        d="M24 25.1L28.1 29.2L24 33.3L19.9 29.2L24 25.1Z"
        fill={fill}
        stroke={bright}
        strokeWidth="1.5"
      />
      <circle cx="24" cy="29.2" r="1.45" fill={bright} />
    </svg>
  );
}
