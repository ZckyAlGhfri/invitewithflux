export default function FluxMonogram({ size = 34, dark = true, className = '' }) {
  const stroke = dark ? '#D4AF37' : '#B5892E';
  const fill = dark ? '#0E0D0B' : '#14120E';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="9"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M20 7.5L32.5 20L20 32.5L7.5 20L20 7.5Z"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      <path
        d="M15.5 14H24.5M15.5 14V26M15.5 19.75H22"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="24.25" r="1.25" fill={stroke} />
    </svg>
  );
}
