import React from 'react'

export function MonogramCrest({ className = 'w-44 h-44' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="J.E Monogram Crest"
      role="img"
    >
      {/* Outer delicate circular wreath rings */}
      <circle cx="110" cy="110" r="88" stroke="#CBB59F" strokeWidth="1" />
      <circle
        cx="110"
        cy="110"
        r="82"
        stroke="#DFCCA7"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />

      {/* Left botanical sprig */}
      <path
        d="M42 152C26 128 24 94 40 66"
        stroke="#8B7E74"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M34 134C22 132 16 124 18 117C26 118 33 125 34 134Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M28 110C17 104 14 95 19 88C26 92 30 101 28 110Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M32 86C23 78 24 68 30 63C36 69 37 78 32 86Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M42 122C50 116 53 107 49 101C42 104 39 113 42 122Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.85"
      />

      {/* Right botanical sprig (mirrored) */}
      <path
        d="M178 152C194 128 196 94 180 66"
        stroke="#8B7E74"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M186 134C198 132 204 124 202 117C194 118 187 125 186 134Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M192 110C203 104 206 95 201 88C194 92 190 101 192 110Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M188 86C197 78 196 68 190 63C184 69 183 78 188 86Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      <path
        d="M178 122C170 116 167 107 171 101C178 104 181 113 178 122Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.85"
      />

      {/* Top diamond accent */}
      <path d="M110 15L114 22L110 29L106 22L110 15Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.8" />

      {/* Bottom tied bow / stem */}
      <path
        d="M94 196C102 192 118 192 126 196"
        stroke="#8B7E74"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="110" cy="194" r="2.2" fill="#8B7E74" />

      {/* Monogram Letters */}
      <text
        x="110"
        y="125"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="60"
        fontWeight="400"
        fontStyle="italic"
        fill="#4A423B"
        letterSpacing="4"
      >
        J.E
      </text>
      <text
        x="110"
        y="153"
        textAnchor="middle"
        fontFamily="'Montserrat', sans-serif"
        fontSize="8.5"
        fontWeight="500"
        fill="#8B7E74"
        letterSpacing="3.8"
      >
        02 · 15 · 2027
      </text>
    </svg>
  )
}

export function InterlockingRings({ className = 'w-32 h-20' }) {
  return (
    <svg
      viewBox="0 0 180 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Interlocking wedding rings"
      role="img"
    >
      {/* Subtle botanical stems underneath */}
      <path
        d="M24 72C48 82 70 84 90 78C110 84 132 82 156 72"
        stroke="#CBB59F"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 77C39 70 32 68 28 71C32 76 38 78 44 77Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.7"
      />
      <path
        d="M136 77C141 70 148 68 152 71C148 76 142 78 136 77Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.7"
      />

      {/* Left Ring */}
      <circle cx="72" cy="52" r="24" stroke="#8B7E74" strokeWidth="2.2" />
      <circle cx="72" cy="52" r="20.5" stroke="#DFCCA7" strokeWidth="1" />

      {/* Right Ring */}
      <circle cx="108" cy="52" r="24" stroke="#6F635B" strokeWidth="2.2" />
      <circle cx="108" cy="52" r="20.5" stroke="#E6D5B8" strokeWidth="1" />

      {/* Interlock illusion arc (left ring passes over right at top) */}
      <path
        d="M89.5 35.5C93.5 40 96 45.7 96 52"
        stroke="#8B7E74"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Small minimalist diamond perched on right ring */}
      <path
        d="M108 19L114 25L108 29L102 25L108 19Z"
        fill="#FAF7F2"
        stroke="#6F635B"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Tiny sparkles */}
      <path d="M108 11V14.5M101 14L103 16.5M115 14L113 16.5" stroke="#CBB59F" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

export function FloralDivider({ className = 'w-48 h-8' }) {
  return (
    <svg
      viewBox="0 0 240 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="8" y1="16" x2="88" y2="16" stroke="#CBB59F" strokeWidth="0.9" />
      <line x1="152" y1="16" x2="232" y2="16" stroke="#CBB59F" strokeWidth="0.9" />
      {/* Left leaf */}
      <path
        d="M106 16C100 10 92 9 88 12C92 17 99 19 106 16Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.85"
      />
      <path
        d="M111 16C107 22 100 24 96 22C99 17 105 15 111 16Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.8"
      />
      {/* Center diamond */}
      <path
        d="M120 9L126 16L120 23L114 16L120 9Z"
        fill="#DFCCA7"
        stroke="#8B7E74"
        strokeWidth="0.9"
      />
      {/* Right leaf */}
      <path
        d="M134 16C140 10 148 9 152 12C148 17 141 19 134 16Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="0.85"
      />
      <path
        d="M129 16C133 22 140 24 144 22C141 17 135 15 129 16Z"
        fill="#FAF7F2"
        stroke="#8B7E74"
        strokeWidth="0.8"
      />
    </svg>
  )
}

export function ChurchIllustration({ className = 'w-full h-full' }) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Minimalist illustration of Grace Mennonite Church"
    >
      {/* Warm Ivory Sky Background */}
      <rect width="360" height="280" fill="#F5EFE6" />
      <circle cx="282" cy="64" r="28" fill="#E6D5B8" opacity="0.55" />

      {/* Subtle horizon & hills */}
      <path d="M0 228Q90 212 180 226T360 222V280H0V228Z" fill="#E6D5B8" opacity="0.45" />
      <line x1="36" y1="232" x2="324" y2="232" stroke="#8B7E74" strokeWidth="1.2" />

      {/* Left & Right cypress/botanical trees */}
      <path d="M68 232V172" stroke="#8B7E74" strokeWidth="1.1" />
      <path d="M68 156C58 172 56 196 68 214C80 196 78 172 68 156Z" fill="#D9C5B2" opacity="0.65" stroke="#8B7E74" strokeWidth="1" />
      <path d="M292 232V176" stroke="#8B7E74" strokeWidth="1.1" />
      <path d="M292 162C282 178 281 198 292 216C303 198 302 178 292 162Z" fill="#D9C5B2" opacity="0.65" stroke="#8B7E74" strokeWidth="1" />

      {/* Church Side Wings */}
      <rect x="94" y="156" width="172" height="76" fill="#FAF7F2" stroke="#6F635B" strokeWidth="1.4" />
      <path d="M88 156L180 112L272 156" fill="#FAF7F2" stroke="#6F635B" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Main Steeple / Bell Tower */}
      <rect x="150" y="96" width="60" height="136" fill="#FAF7F2" stroke="#6F635B" strokeWidth="1.5" />
      <path d="M144 96L180 42L216 96Z" fill="#E6D5B8" stroke="#6F635B" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Cross atop steeple */}
      <line x1="180" y1="18" x2="180" y2="42" stroke="#4A423B" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="172" y1="26" x2="188" y2="26" stroke="#4A423B" strokeWidth="1.6" strokeLinecap="round" />

      {/* Rose window */}
      <circle cx="180" cy="126" r="11" fill="#E6D5B8" stroke="#6F635B" strokeWidth="1.2" />
      <circle cx="180" cy="126" r="4.5" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.9" />

      {/* Arched Entrance Door */}
      <path
        d="M164 232V188C164 179.2 171.2 172 180 172C188.8 172 196 179.2 196 188V232Z"
        fill="#D9C5B2"
        stroke="#6F635B"
        strokeWidth="1.4"
      />
      <line x1="180" y1="172" x2="180" y2="232" stroke="#6F635B" strokeWidth="1.1" />

      {/* Side Arched Windows */}
      <path
        d="M114 210V182C114 176.5 118.5 172 124 172C129.5 172 134 176.5 134 182V210Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="1.1"
      />
      <path
        d="M226 210V182C226 176.5 230.5 172 236 172C241.5 172 246 176.5 246 182V210Z"
        fill="#E6D5B8"
        stroke="#8B7E74"
        strokeWidth="1.1"
      />

      {/* Caption */}
      <text
        x="180"
        y="258"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="13"
        fontStyle="italic"
        fill="#6F635B"
        letterSpacing="1.2"
      >
        Grace Mennonite Church · Regina, SK
      </text>
    </svg>
  )
}

export function FloatingPetals() {
  const petals = [
    { left: '8%', delay: '0s', duration: '20s', size: 16 },
    { left: '26%', delay: '5s', duration: '24s', size: 13 },
    { left: '54%', delay: '2s', duration: '22s', size: 15 },
    { left: '78%', delay: '8s', duration: '19s', size: 12 },
    { left: '91%', delay: '12s', duration: '25s', size: 14 },
  ]

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={petal.size}
          height={petal.size}
          className="floating-petal absolute -top-6 text-champagne-deep/70"
          style={{
            left: petal.left,
            '--petal-delay': petal.delay,
            '--petal-duration': petal.duration,
          }}
        >
          <path
            d="M12 2C7.5 6 5.5 11.5 8 17C10 21 14 21 16 17C18.5 11.5 16.5 6 12 2Z"
            fill="currentColor"
            opacity="0.65"
          />
          <path d="M12 4V19" stroke="#8B7E74" strokeWidth="0.6" opacity="0.45" />
        </svg>
      ))}
    </div>
  )
}
