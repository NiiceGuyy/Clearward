/**
 * The "Horizon" signature: on the left, scattered points (financial
 * confusion — scattered bills, numbers, uncertainty); moving right,
 * they resolve into one smooth, confident ascending line (clarity).
 * This is the app's one recurring visual idea — it shows up big in
 * the landing hero and small as a section divider / loading motif.
 */
export function HorizonMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Scattered points resolving into a smooth upward line"
    >
      <defs>
        <linearGradient id="horizonStroke" x1="0" y1="0" x2="640" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#a7adb8" />
          <stop offset="0.45" stopColor="#16805a" />
          <stop offset="1" stopColor="#3f93a6" />
        </linearGradient>
        <radialGradient id="tealGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3f93a6" stopOpacity="0.3" />
          <stop offset="1" stopColor="#3f93a6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* scattered confusion points, left third */}
      <g fill="#a7adb8" opacity="0.85">
        <circle cx="34" cy="150" r="4" />
        <circle cx="62" cy="190" r="3" />
        <circle cx="58" cy="110" r="3" />
        <circle cx="98" cy="205" r="4" />
        <circle cx="112" cy="140" r="3" />
        <circle cx="140" cy="175" r="4" />
        <circle cx="90" cy="80" r="3" />
        <circle cx="150" cy="95" r="3" />
      </g>

      {/* glow behind the resolved end of the line */}
      <circle cx="596" cy="58" r="70" fill="url(#tealGlow)" />

      {/* the resolving path: loose/organic on the left, smooth ascending curve on the right */}
      <path
        d="M30 150 C 70 165, 60 120, 100 150 S 150 130, 170 150
           C 230 158, 260 120, 320 118
           S 420 92, 480 84
           S 560 62, 610 40"
        stroke="url(#horizonStroke)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* the resolved point at the end of the line */}
      <circle cx="610" cy="40" r="6" fill="#3f93a6" />
      <circle cx="610" cy="40" r="10" fill="none" stroke="#3f93a6" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}
