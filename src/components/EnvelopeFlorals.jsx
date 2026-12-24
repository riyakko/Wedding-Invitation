import React, { useState } from 'react'

/**
 * Rich 2D SVG botanical fallback cluster:
 * Ivory & Champagne roses, muted eucalyptus leaves, and trailing amaranthus/ivy.
 */
function TopRightFloralFallback() {
  return (
    <svg
      viewBox="0 0 210 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full drop-shadow-[0_6px_12px_rgba(74,66,59,0.16)]"
      aria-hidden="true"
    >
      {/* Trailing droopy ivy / amaranthus tendrils cascading downward */}
      <path
        d="M158 58C178 92 184 134 172 184"
        stroke="#8B7E74"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M144 64C158 104 156 146 142 192"
        stroke="#A49588"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Trailing amaranthus beads / leaflets */}
      {[
        [176, 118, 4.5],
        [179, 132, 4.2],
        [178, 146, 3.8],
        [175, 160, 3.3],
        [172, 173, 2.7],
        [152, 128, 3.8],
        [150, 143, 3.5],
        [147, 158, 3.1],
        [144, 173, 2.6],
      ].map(([cx, cy, r], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx={r}
          ry={r * 1.45}
          transform={`rotate(${idx % 2 === 0 ? 18 : -16} ${cx} ${cy})`}
          fill={idx % 2 === 0 ? '#DFCCA7' : '#D9C5B2'}
          stroke="#8B7E74"
          strokeWidth="0.7"
        />
      ))}

      {/* Eucalyptus branch extending left along top edge */}
      <path
        d="M142 46C106 32 68 30 28 42"
        stroke="#8B7E74"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Rounded eucalyptus leaves */}
      <ellipse cx="96" cy="27" rx="11" ry="7" transform="rotate(-14 96 27)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.9" />
      <ellipse cx="72" cy="40" rx="10" ry="6.5" transform="rotate(12 72 40)" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="0.9" />
      <ellipse cx="52" cy="28" rx="9" ry="5.8" transform="rotate(-18 52 28)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.85" />
      <ellipse cx="32" cy="41" rx="7.5" ry="5" transform="rotate(8 32 41)" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="0.8" />
      <ellipse cx="166" cy="88" rx="11" ry="6.8" transform="rotate(42 166 88)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.9" />
      <ellipse cx="184" cy="70" rx="9.5" ry="6" transform="rotate(24 184 70)" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="0.85" />

      {/* Secondary Champagne Rose (upper-left of cluster) */}
      <g transform="translate(106, 48)">
        <circle cx="0" cy="0" r="19" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="1" />
        <path d="M-12 -4C-10 -14 8 -15 12 -4C15 5 5 14 -6 11C-14 9 -14 -2 -4 -6C4 -9 9 -2 5 4C1 8 -5 6 -4 1" stroke="#6F635B" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>

      {/* Main Ivory Garden Rose (corner focal) */}
      <g transform="translate(148, 52)">
        <circle cx="0" cy="0" r="26" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="1.1" />
        <path
          d="M-19 -6C-15 -20 12 -22 19 -6C24 7 11 21 -6 19C-20 17 -22 -2 -10 -11C2 -19 16 -8 12 6C8 16 -7 15 -10 5C-12 -3 -3 -9 4 -5C8 -2 6 5 1 4"
          stroke="#8B7E74"
          strokeWidth="1.05"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="6" fill="#E6D5B8" opacity="0.55" />
      </g>

      {/* Lower Champagne Rosebud */}
      <g transform="translate(154, 96)">
        <circle cx="0" cy="0" r="15" fill="#EFE3CE" stroke="#8B7E74" strokeWidth="0.95" />
        <path d="M-9 -2C-7 -10 6 -11 9 -2C11 4 4 10 -4 8C-9 6 -8 -2 -2 -4C3 -6 6 0 2 3" stroke="#6F635B" strokeWidth="0.95" fill="none" strokeLinecap="round" />
      </g>

      {/* Delicate pearl / baby's breath dots */}
      <circle cx="118" cy="24" r="2.4" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
      <circle cx="182" cy="40" r="2.2" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
      <circle cx="128" cy="84" r="2.1" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
    </svg>
  )
}

function BottomLeftFloralFallback() {
  return (
    <svg
      viewBox="0 0 210 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full drop-shadow-[0_6px_12px_rgba(74,66,59,0.16)]"
      aria-hidden="true"
    >
      {/* Trailing greenery rising up-left & cascading along bottom-right */}
      <path
        d="M52 152C32 118 28 74 42 26"
        stroke="#8B7E74"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M66 158C104 176 146 180 186 168"
        stroke="#8B7E74"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M64 146C48 112 52 72 64 34"
        stroke="#A49588"
        strokeWidth="0.95"
        strokeLinecap="round"
      />

      {/* Eucalyptus & trailing leaflets */}
      {[
        [35, 92, 4.3],
        [32, 76, 4.0],
        [35, 60, 3.6],
        [39, 44, 3.0],
        [56, 86, 3.5],
        [59, 68, 3.1],
        [62, 50, 2.7],
      ].map(([cx, cy, r], idx) => (
        <ellipse
          key={idx}
          cx={cx}
          cy={cy}
          rx={r}
          ry={r * 1.45}
          transform={`rotate(${idx % 2 === 0 ? -18 : 16} ${cx} ${cy})`}
          fill={idx % 2 === 0 ? '#DFCCA7' : '#D9C5B2'}
          stroke="#8B7E74"
          strokeWidth="0.7"
        />
      ))}

      <ellipse cx="114" cy="181" rx="11" ry="6.8" transform="rotate(14 114 181)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.9" />
      <ellipse cx="138" cy="168" rx="10" ry="6.2" transform="rotate(-10 138 168)" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="0.9" />
      <ellipse cx="160" cy="179" rx="9" ry="5.6" transform="rotate(16 160 179)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.85" />
      <ellipse cx="180" cy="168" rx="7.5" ry="4.8" transform="rotate(-12 180 168)" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="0.8" />
      <ellipse cx="42" cy="122" rx="10.5" ry="6.5" transform="rotate(-40 42 122)" fill="#D9C5B2" stroke="#8B7E74" strokeWidth="0.9" />

      {/* Main Ivory Rose (lower-left focal) */}
      <g transform="translate(62, 156)">
        <circle cx="0" cy="0" r="25" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="1.1" />
        <path
          d="M-18 -5C-14 -19 12 -21 18 -5C23 7 10 20 -6 18C-19 16 -21 -2 -9 -10C2 -18 15 -7 11 6C7 15 -7 14 -9 5C-11 -3 -3 -8 4 -4C8 -2 5 5 1 4"
          stroke="#8B7E74"
          strokeWidth="1.05"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="5.5" fill="#E6D5B8" opacity="0.55" />
      </g>

      {/* Secondary Champagne Rose */}
      <g transform="translate(102, 162)">
        <circle cx="0" cy="0" r="18" fill="#E6D5B8" stroke="#8B7E74" strokeWidth="1" />
        <path d="M-11 -3C-9 -13 8 -14 11 -3C14 5 5 13 -5 10C-13 8 -13 -2 -4 -5C4 -8 8 -2 4 4C1 7 -5 5 -3 1" stroke="#6F635B" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>

      {/* Upper Rosebud */}
      <g transform="translate(56, 114)">
        <circle cx="0" cy="0" r="14.5" fill="#EFE3CE" stroke="#8B7E74" strokeWidth="0.95" />
        <path d="M-8 -2C-6 -9 6 -10 8 -2C10 4 4 9 -4 7C-8 6 -7 -2 -2 -4C3 -5 5 0 2 3" stroke="#6F635B" strokeWidth="0.95" fill="none" strokeLinecap="round" />
      </g>

      {/* Baby's breath pearls */}
      <circle cx="84" cy="126" r="2.2" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
      <circle cx="28" cy="166" r="2.2" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
      <circle cx="94" cy="188" r="2.1" fill="#FAF7F2" stroke="#8B7E74" strokeWidth="0.7" />
    </svg>
  )
}

export default function EnvelopeFlorals({ position = 'top-right', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false)

  const isTopRight = position === 'top-right'
  const src = isTopRight
    ? '/images/envelope-florals-tr.png'
    : '/images/envelope-florals-bl.png'

  return (
    <div
      className={`pointer-events-none select-none ${
        isTopRight ? 'floral-sway-tr' : 'floral-sway-bl'
      } ${className}`}
      aria-hidden="true"
    >
      {!imgFailed ? (
        <img
          src={src}
          alt=""
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain drop-shadow-[0_10px_18px_rgba(74,66,59,0.2)]"
        />
      ) : isTopRight ? (
        <TopRightFloralFallback />
      ) : (
        <BottomLeftFloralFallback />
      )}
    </div>
  )
}
