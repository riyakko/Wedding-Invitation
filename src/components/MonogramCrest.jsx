import React, { useEffect, useState } from 'react'

const CUSTOM_MONOGRAM_URL = '/images/custom%20monogram.png'

/**
 * Fallback hand-drawn style intertwined J.E monogram paths
 * (only shown if public/images/custom monogram.png is missing)
 */
function FallbackJEPaths({ strokeColor = '#4A423B', flourishColor = '#8B7E74' }) {
  return (
    <g>
      <path
        d="M52 128C66 116 82 92 108 88C134 84 150 96 164 82"
        stroke={flourishColor}
        strokeWidth="1.15"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M72 72C82 69 96 69 104 71"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M93 71C91 92 89 112 85 129C82 141 74 148 64 147C56 146 53 139 58 134C62 130 68 133 67 138"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="106" cy="127" r="2.2" fill={strokeColor} />
      <path
        d="M154 78C145 71 131 70 123 79C116 86 116 97 124 103C130 107 139 106 144 104"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M132 105C120 108 114 119 116 130C119 142 132 146 146 141C153 138 158 133 161 128"
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </g>
  )
}

/**
 * Renders the user's transparent PNG monogram tinted cleanly in our warm Taupe/Ink palette
 * using CSS mask-image so white transparent PNG strokes stay razor-sharp on Ivory/Champagne.
 */
function CustomMonogramImage({
  color = '#4A423B',
  className = '',
  embossed = false,
}) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        backgroundColor: color,
        WebkitMaskImage: `url("${CUSTOM_MONOGRAM_URL}")`,
        maskImage: `url("${CUSTOM_MONOGRAM_URL}")`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        filter: embossed
          ? 'drop-shadow(0 1px 0 rgba(250, 247, 242, 0.55))'
          : undefined,
      }}
    />
  )
}

export default function MonogramCrest({
  variant = 'crest',
  showDate = true,
  className = '',
}) {
  const [hasCustomMonogram, setHasCustomMonogram] = useState(true)

  useEffect(() => {
    let active = true
    const probe = new Image()
    probe.onload = () => {
      if (active) setHasCustomMonogram(true)
    }
    probe.onerror = () => {
      if (active) setHasCustomMonogram(false)
    }
    probe.src = CUSTOM_MONOGRAM_URL
    return () => {
      active = false
    }
  }, [])

  // Wax Seal variant for the interactive envelope seal button
  if (variant === 'seal') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className || 'w-20 h-20'}`}>
        <svg
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="waxBase" cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#EADBC0" />
              <stop offset="55%" stopColor="#D5BC98" />
              <stop offset="100%" stopColor="#B39876" />
            </radialGradient>
            <radialGradient id="waxInner" cx="42%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#E6D5B8" />
              <stop offset="75%" stopColor="#CCB18C" />
              <stop offset="100%" stopColor="#AD9270" />
            </radialGradient>
          </defs>

          {/* Organic hand-pressed scalloped wax perimeter */}
          <path
            d="M110 10C132 9 152 17 169 29C186 41 199 58 205 78C211 98 209 121 203 141C197 161 183 179 165 191C147 203 126 209 105 208C84 207 62 200 45 187C28 174 16 156 12 135C8 114 11 91 19 72C27 53 41 36 59 24C77 12 88 11 110 10Z"
            fill="url(#waxBase)"
            stroke="#9F8567"
            strokeWidth="2.5"
          />
          <circle
            cx="110"
            cy="110"
            r="78"
            fill="url(#waxInner)"
            stroke="#FAF3E7"
            strokeWidth="1.6"
            opacity="0.92"
          />
          <circle
            cx="110"
            cy="110"
            r="71"
            stroke="#8B7E74"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            opacity="0.7"
          />

          {!hasCustomMonogram && (
            <g transform="translate(0, -2)">
              <FallbackJEPaths strokeColor="#4A423B" flourishColor="#6F635B" />
            </g>
          )}
        </svg>

        {hasCustomMonogram && (
          <CustomMonogramImage
            color="#4A423B"
            embossed
            className="pointer-events-none absolute inset-[21%]"
          />
        )}
      </div>
    )
  }

  // Compact Title variant (Title Page above Save the Date)
  if (variant === 'title') {
    return (
      <div
        className={`relative inline-flex items-center justify-center ${className || 'w-20 h-20'}`}
        role="img"
        aria-label="J.E Monogram"
      >
        <svg
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="92" stroke="#CBB59F" strokeWidth="1.3" />
          <circle cx="110" cy="110" r="85" stroke="#DFCCA7" strokeWidth="0.9" />
          <path d="M110 11L114 18L110 25L106 18L110 11Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.8" />
          <path d="M110 195L114 202L110 209L106 202L110 195Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.8" />

          {!hasCustomMonogram && (
            <FallbackJEPaths strokeColor="#4A423B" flourishColor="#8B7E74" />
          )}
        </svg>

        {hasCustomMonogram && (
          <CustomMonogramImage
            color="#4A423B"
            className="pointer-events-none absolute inset-[18%]"
          />
        )}
      </div>
    )
  }

  // Full Ornate Crest variant (Main Invitation Header)
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className || 'w-44 h-44 sm:w-48 sm:h-48'}`}
      role="img"
      aria-label="J.E Monogram Crest"
    >
      <svg
        viewBox="0 0 240 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Thin Double-Ring Frame */}
        <circle cx="120" cy="120" r="96" stroke="#CBB59F" strokeWidth="1.15" />
        <circle cx="120" cy="120" r="89" stroke="#DFCCA7" strokeWidth="0.95" />
        <circle
          cx="120"
          cy="120"
          r="83"
          stroke="#CBB59F"
          strokeWidth="0.7"
          strokeDasharray="2.5 4.5"
        />

        {/* Left delicate botanical wreath arc */}
        <path
          d="M46 168C28 142 26 102 44 70"
          stroke="#8B7E74"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M36 148C23 145 17 136 20 129C28 130 35 138 36 148Z"
          fill="#E6D5B8"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M30 122C18 115 16 105 21 98C29 102 33 112 30 122Z"
          fill="#FAF7F2"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M36 94C26 85 27 75 33 69C40 76 41 86 36 94Z"
          fill="#E6D5B8"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M46 134C55 128 58 118 53 111C46 115 43 125 46 134Z"
          fill="#FAF7F2"
          stroke="#8B7E74"
          strokeWidth="0.85"
        />
        <circle cx="43" cy="69" r="3.2" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.8" />

        {/* Right delicate botanical wreath arc (mirrored) */}
        <path
          d="M194 168C212 142 214 102 196 70"
          stroke="#8B7E74"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M204 148C217 145 223 136 220 129C212 130 205 138 204 148Z"
          fill="#E6D5B8"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M210 122C222 115 224 105 219 98C211 102 207 112 210 122Z"
          fill="#FAF7F2"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M204 94C214 85 213 75 207 69C200 76 199 86 204 94Z"
          fill="#E6D5B8"
          stroke="#8B7E74"
          strokeWidth="0.9"
        />
        <path
          d="M194 134C185 128 182 118 187 111C194 115 197 125 194 134Z"
          fill="#FAF7F2"
          stroke="#8B7E74"
          strokeWidth="0.85"
        />
        <circle cx="197" cy="69" r="3.2" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.8" />

        {/* Top crown flourish */}
        <path d="M120 15L125 23L120 31L115 23L120 15Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.9" />
        <path d="M104 26C110 23 114 23 116 24M136 26C130 23 126 23 124 24" stroke="#8B7E74" strokeWidth="0.85" strokeLinecap="round" />

        {/* Bottom ribbon knot */}
        <path d="M102 214C111 209 129 209 138 214" stroke="#8B7E74" strokeWidth="1" strokeLinecap="round" />
        <circle cx="120" cy="212" r="2.3" fill="#8B7E74" />

        {!hasCustomMonogram && (
          <g transform="translate(10, 4)">
            <FallbackJEPaths strokeColor="#4A423B" flourishColor="#8B7E74" />
          </g>
        )}

        {showDate && (
          <text
            x="120"
            y="184"
            textAnchor="middle"
            fontFamily="'Montserrat', sans-serif"
            fontSize="8.5"
            fontWeight="500"
            fill="#8B7E74"
            letterSpacing="3.8"
          >
            02 · 15 · 2027
          </text>
        )}
      </svg>

      {hasCustomMonogram && (
        <CustomMonogramImage
          color="#4A423B"
          className="pointer-events-none absolute left-[24%] right-[24%] top-[20%] bottom-[27%]"
        />
      )}
    </div>
  )
}
