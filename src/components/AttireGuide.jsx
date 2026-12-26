import React from 'react'
import { FloralDivider } from './BotanicalArt'

const MOTIF_COLORS = [
  { name: 'Mocha', hex: '#9C6F44', border: '#7E5632' },
  { name: 'Champagne', hex: '#E6D5B8', border: '#CBB59F' },
  { name: 'Beige', hex: '#D9C5B2', border: '#B9A38D' },
  { name: 'Taupe', hex: '#6F635B', border: '#574D46' },
]

function AttireIllustrations() {
  return (
    <svg
      viewBox="0 0 320 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto mt-6 w-full max-w-[300px]"
      role="img"
      aria-label="Minimalist 2D illustrations of semi-formal and formal attire in mocha, champagne, beige, and taupe"
    >
      {/* Subtle ground line */}
      <line x1="20" y1="142" x2="300" y2="142" stroke="#D9C5B2" strokeWidth="1" />

      {/* 1. Champagne Midi / Formal Gown */}
      <g transform="translate(26, 12)">
        <path d="M26 16C26 11 32 9 36 13" stroke="#8B7E74" strokeWidth="1.1" strokeLinecap="round" />
        <path
          d="M21 24L25 22L31 28L37 22L41 24L38 48H24L21 24Z"
          fill="#E6D5B8"
          stroke="#6F635B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M24 48H38L51 124C44 128 18 128 11 124L24 48Z"
          fill="#E6D5B8"
          stroke="#6F635B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line x1="23.5" y1="48" x2="38.5" y2="48" stroke="#8B7E74" strokeWidth="1.5" />
        <path d="M31 52L28 123M35 52L40 123" stroke="#CBB59F" strokeWidth="0.9" />
      </g>

      {/* 2. Beige Slip / Wrap Dress */}
      <g transform="translate(96, 18)">
        <path d="M24 14L28 24M42 14L38 24" stroke="#6F635B" strokeWidth="1.1" strokeLinecap="round" />
        <path
          d="M24 24L33 34L42 24L40 48H26L24 24Z"
          fill="#D9C5B2"
          stroke="#6F635B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M26 48H40L47 118C38 121 28 121 19 118L26 48Z"
          fill="#D9C5B2"
          stroke="#6F635B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M26 48C31 51 35 51 40 48" stroke="#8B7E74" strokeWidth="1.3" />
      </g>

      {/* 3. Taupe Tailored Suit */}
      <g transform="translate(166, 12)">
        <path d="M26 20H42L34 48L26 20Z" fill="#FAF7F2" stroke="#6F635B" strokeWidth="1" />
        <path d="M34 25L36 42L34 46L32 42L34 25Z" fill="#9C6F44" stroke="#6F635B" strokeWidth="0.8" />
        <path
          d="M16 26L26 20L34 48L42 20L52 26L56 76H47L46 46V82H22V46L21 76H12L16 26Z"
          fill="#6F635B"
          stroke="#4A423B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M23 82H45L47 128H37L34 94L31 128H21L23 82Z"
          fill="#6F635B"
          stroke="#4A423B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* 4. Mocha Blazer / Dress Shirt & Beige Trousers (Semi-Formal) */}
      <g transform="translate(234, 16)">
        <path
          d="M16 22L25 18L31 24L37 18L46 22L50 66H42L41 40V70H21V40L20 66H12L16 22Z"
          fill="#9C6F44"
          stroke="#6B4726"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line x1="31" y1="24" x2="31" y2="70" stroke="#E6D5B8" strokeWidth="0.9" opacity="0.7" />
        <path
          d="M21 70H41L43 124H34L31 86L28 124H19L21 70Z"
          fill="#D9C5B2"
          stroke="#6F635B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

export default function AttireGuide() {
  return (
    <div className="mx-auto w-full max-w-lg space-y-10">
      {/* Section Header */}
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
          Guest Information
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
          The Finer Details
        </h2>
        <FloralDivider className="mx-auto my-3.5 w-36 h-6" />
      </div>

      {/* Attire Guide Card */}
      <div className="rounded-3xl border border-champagne-deep bg-ivory-pure/95 px-6 py-9 sm:px-9 sm:py-10 text-center shadow-[0_16px_40px_-22px_rgba(74,66,59,0.18)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
          Attire Guide
        </p>
        <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl text-ink">
          Semi-Formal to Formal
        </h3>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-taupe-dark">
          We would love to see you in your semi-formal to formal attire that
          suits our color motif.
        </p>

        {/* Color Swatch Circles */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          {MOTIF_COLORS.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center gap-2">
              <span
                className="h-12 w-12 rounded-full shadow-xs ring-2 ring-ivory-pure ring-offset-2 ring-offset-champagne/40"
                style={{
                  backgroundColor: swatch.hex,
                  border: `1.5px solid ${swatch.border}`,
                }}
                aria-label={`${swatch.name} color swatch`}
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-taupe-dark">
                {swatch.name}
              </span>
            </div>
          ))}
        </div>

        {/* 2D Vector Attire Silhouettes */}
        <AttireIllustrations />

        {/* Kindly Refrain Note */}
        <p className="mt-5 inline-block rounded-full border border-champagne-deep/80 bg-ivory px-5 py-2 text-xs font-medium italic text-ink">
          Kindly refrain from wearing white or black.
        </p>
      </div>

      {/* Gift Guide Card */}
      <div className="rounded-3xl border border-champagne-deep/90 bg-ivory-pure/90 px-6 py-8 sm:px-9 text-center shadow-[0_14px_34px_-22px_rgba(74,66,59,0.16)]">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-champagne-deep bg-champagne/35 text-taupe-dark">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 12 20 22 4 22 4 12" />
            <rect x="2" y="7" width="20" height="5" />
            <line x1="12" y1="22" x2="12" y2="7" />
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
          </svg>
        </div>

        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
          Gift Guide
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-taupe-dark">
          Your presence and prayers are more than enough to make our day
          special. If you wish to bless us with a gift, anything from the heart
          small or big will be lovingly appreciated and treasured.
        </p>
      </div>
    </div>
  )
}
