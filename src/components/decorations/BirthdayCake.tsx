import { AnimatePresence, motion } from 'framer-motion';

interface BirthdayCakeProps {
  candlesLit: boolean;
  onBlowCandles: () => void;
}

const CANDLE_POSITIONS = [104, 128, 152, 176, 200];

/**
 * Couture 3-tier birthday cake designed in Yahaya Himrat's colour palette:
 * Deep amethyst velvet, pearl-lilac ganache, cascading 22k gold drip,
 * and interactive flickering candles that extinguish into rising wisps of smoke.
 */
export function BirthdayCake({ candlesLit, onBlowCandles }: BirthdayCakeProps) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient candle glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: candlesLit ? [0.45, 0.72, 0.5] : 0.14,
          scale: candlesLit ? [0.96, 1.06, 0.98] : 0.85,
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-6 h-48 w-64 rounded-full bg-gradient-to-b from-gold-400/40 via-amethyst-500/25 to-transparent blur-3xl"
      />

      <motion.button
        type="button"
        onClick={onBlowCandles}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label={
          candlesLit
            ? 'Blow out the birthday candles and make a wish'
            : 'Birthday candles blown out — tap to light again'
        }
        className="group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-3xl"
      >
        <svg
          viewBox="0 0 304 290"
          fill="none"
          className="h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 drop-shadow-[0_28px_45px_rgba(4,1,8,0.85)]"
        >
          <defs>
            <linearGradient id="cakeTierBottom" x1="42" y1="185" x2="262" y2="245" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D1285" />
              <stop offset="48%" stopColor="#941CB0" />
              <stop offset="100%" stopColor="#3D094D" />
            </linearGradient>
            <linearGradient id="cakeTierMid" x1="72" y1="130" x2="232" y2="188" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8ECFD" />
              <stop offset="55%" stopColor="#DFB7EE" />
              <stop offset="100%" stopColor="#B67AC9" />
            </linearGradient>
            <linearGradient id="cakeTierTop" x1="94" y1="84" x2="210" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8517A0" />
              <stop offset="52%" stopColor="#B034CB" />
              <stop offset="100%" stopColor="#4B0B5C" />
            </linearGradient>
            <linearGradient id="goldDrip" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF5D4" />
              <stop offset="45%" stopColor="#E6B74B" />
              <stop offset="100%" stopColor="#A97417" />
            </linearGradient>
            <linearGradient id="cakeStand" x1="40" y1="242" x2="264" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAE2A2" />
              <stop offset="50%" stopColor="#C48D27" />
              <stop offset="100%" stopColor="#7C530E" />
            </linearGradient>
            <radialGradient id="flameGlow" cx="50%" cy="65%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="38%" stopColor="#FFF0A8" />
              <stop offset="78%" stopColor="#F5A623" />
              <stop offset="100%" stopColor="#E65C00" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Pedestal Cake Stand */}
          <ellipse cx="152" cy="276" rx="68" ry="9" fill="#05020A" fillOpacity="0.7" />
          <path d="M138 250H166L174 274H130L138 250Z" fill="url(#cakeStand)" />
          <ellipse cx="152" cy="248" rx="122" ry="14" fill="url(#cakeStand)" />
          <ellipse cx="152" cy="246" rx="116" ry="11" fill="#1F0D2E" stroke="#FAE2A2" strokeWidth="1" strokeOpacity="0.6" />

          {/* Bottom Royal Amethyst Tier */}
          <rect
            x="48"
            y="184"
            width="208"
            height="62"
            rx="12"
            fill="url(#cakeTierBottom)"
            stroke="#CE67E6"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          {/* Decorative Adire-inspired Gold Swag & Pearls on Bottom Tier */}
          <path
            d="M52 212Q78 232 104 212Q130 232 152 212Q174 232 200 212Q226 232 252 212"
            stroke="url(#goldDrip)"
            strokeWidth="2"
            strokeOpacity="0.85"
            fill="none"
          />
          {[65, 104, 152, 200, 239].map((cx) => (
            <circle key={cx} cx={cx} cy="212" r="3.5" fill="#FAE2A2" />
          ))}
          {/* Gold Pearl Base Trim */}
          {Array.from({ length: 15 }).map((_, i) => (
            <circle key={i} cx={58 + i * 13.4} cy="244" r="4" fill="url(#goldDrip)" />
          ))}

          {/* Middle Pearl-Lilac Tier */}
          <rect
            x="74"
            y="130"
            width="156"
            height="56"
            rx="10"
            fill="url(#cakeTierMid)"
            stroke="#FAF5FD"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          {/* Flowing 22k Gold Ganache Drip on Middle Tier */}
          <path
            d="M74 134C74 131 78 130 82 130H222C226 130 230 131 230 134V146C225 146 222 158 216 158C210 158 209 144 202 144C195 144 193 166 186 166C179 166 177 146 170 146C163 146 161 157 154 157C147 157 145 144 138 144C131 144 128 164 121 164C114 164 112 146 105 146C98 146 95 156 89 156C83 156 80 145 74 145V134Z"
            fill="url(#goldDrip)"
          />
          {/* Subtle Orchid Monogram Medallion */}
          <circle cx="152" cy="166" r="11" fill="#590C6D" stroke="#FAE2A2" strokeWidth="1.2" />
          <text
            x="152"
            y="170"
            textAnchor="middle"
            fill="#FAE2A2"
            fontSize="9"
            fontFamily="Cormorant Garamond, serif"
            fontWeight="600"
          >
            YH
          </text>

          {/* Top Amethyst Silk Tier */}
          <rect
            x="96"
            y="84"
            width="112"
            height="48"
            rx="9"
            fill="url(#cakeTierTop)"
            stroke="#F3D6FC"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Top Gold Drip */}
          <path
            d="M96 88C96 85 99 84 103 84H201C205 84 208 85 208 88V98C202 98 199 109 193 109C187 109 185 97 178 97C171 97 169 113 162 113C155 113 152 98 145 98C138 98 135 109 128 109C121 109 119 97 112 97C106 97 102 106 96 104V88Z"
            fill="url(#goldDrip)"
          />

          {/* Five Tall Tapered Birthday Candles */}
          {CANDLE_POSITIONS.map((cx, index) => (
            <g key={cx}>
              {/* Candle Stick */}
              <rect
                x={cx - 3.5}
                y="48"
                width="7"
                height="36"
                rx="3"
                fill={index % 2 === 0 ? '#FAF5FD' : '#FAE2A2'}
                stroke="#C48D27"
                strokeWidth="0.6"
              />
              {/* Spiral Gold Stripe */}
              <path
                d={`M${cx - 3.5} 58L${cx + 3.5} 54M${cx - 3.5} 68L${cx + 3.5} 64M${cx - 3.5} 78L${cx + 3.5} 74`}
                stroke="#B034CB"
                strokeWidth="1"
                strokeOpacity="0.55"
              />
              {/* Wick */}
              <line x1={cx} y1="43" x2={cx} y2="48" stroke="#2D1B14" strokeWidth="1.4" />

              {/* Flickering Flame OR Rising Smoke */}
              <AnimatePresence mode="wait">
                {candlesLit ? (
                  <motion.g
                    key={`flame-${cx}`}
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.2, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <g
                      className="animate-candle-flame"
                      style={{
                        transformOrigin: `${cx}px 44px`,
                        animationDelay: `${index * 0.22}s`,
                      }}
                    >
                      <ellipse cx={cx} cy="34" rx="8.5" ry="12" fill="url(#flameGlow)" opacity="0.6" />
                      <path
                        d={`M${cx} 22C${cx + 5.5} 30 ${cx + 5} 40 ${cx} 43C${cx - 5} 40 ${cx - 5.5} 30 ${cx} 22Z`}
                        fill="#FFC857"
                      />
                      <path
                        d={`M${cx} 29C${cx + 2.8} 34 ${cx + 2.5} 40 ${cx} 42C${cx - 2.5} 40 ${cx - 2.8} 34 ${cx} 29Z`}
                        fill="#FFFDF0"
                      />
                    </g>
                  </motion.g>
                ) : (
                  <motion.path
                    key={`smoke-${cx}`}
                    d={`M${cx} 42C${cx - 4} 33 ${cx + 5} 24 ${cx - 2} 14`}
                    stroke="#F3D6FC"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    initial={{ opacity: 0, y: 4, scale: 0.85 }}
                    animate={{ opacity: [0, 0.65, 0], y: -16, scale: [0.85, 1.08, 1.2] }}
                    transition={{ duration: 1.8, delay: index * 0.08, ease: 'easeOut' }}
                  />
                )}
              </AnimatePresence>
            </g>
          ))}
        </svg>
      </motion.button>
    </div>
  );
}
