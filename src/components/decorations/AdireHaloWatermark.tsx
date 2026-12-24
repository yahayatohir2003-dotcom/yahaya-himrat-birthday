interface AdireHaloWatermarkProps {
  className?: string;
}

/**
 * Inspired directly by the hand-dyed circular Adire resist rings
 * across Yahaya Himrat's royal amethyst attire.
 */
export function AdireHaloWatermark({ className = '' }: AdireHaloWatermarkProps) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="adireGold" x1="0" y1="0" x2="420" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAE2A2" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#CE67E6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E6B74B" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <circle
        cx="210"
        cy="210"
        r="198"
        stroke="url(#adireGold)"
        strokeWidth="1"
        strokeDasharray="6 10"
        opacity="0.5"
      />
      <circle
        cx="210"
        cy="210"
        r="172"
        stroke="#CE67E6"
        strokeWidth="0.9"
        strokeDasharray="2 7"
        opacity="0.4"
      />
      <circle
        cx="210"
        cy="210"
        r="142"
        stroke="url(#adireGold)"
        strokeWidth="1.2"
        opacity="0.35"
      />

      {/* Concentric Adire bead points around the halo */}
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = (idx * 360) / 16;
        const rad = (angle * Math.PI) / 180;
        const x = 210 + Math.cos(rad) * 172;
        const y = 210 + Math.sin(rad) * 172;
        const innerX = 210 + Math.cos(rad) * 142;
        const innerY = 210 + Math.sin(rad) * 142;
        return (
          <g key={idx}>
            <circle cx={x} cy={y} r={idx % 2 === 0 ? 3.2 : 1.8} fill="#FAE2A2" opacity="0.55" />
            <circle cx={x} cy={y} r={7} stroke="#CE67E6" strokeWidth="0.7" opacity="0.3" />
            <circle cx={innerX} cy={innerY} r={1.8} fill="#E3A4F5" opacity="0.5" />
          </g>
        );
      })}
    </svg>
  );
}
