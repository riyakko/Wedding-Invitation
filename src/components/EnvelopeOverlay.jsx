import React, { useState } from 'react'
import EnvelopeFlorals from './EnvelopeFlorals'
import MonogramCrest from './MonogramCrest'

function VintageCardFrame() {
  return (
    <svg
      viewBox="0 0 360 440"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    >
      {/* Clean hairline Champagne/Gold editorial border */}
      <rect
        x="9"
        y="9"
        width="342"
        height="422"
        rx="4"
        fill="none"
        stroke="#CBB18D"
        strokeWidth="1.2"
      />
      <rect
        x="13.5"
        y="13.5"
        width="333"
        height="413"
        rx="2"
        fill="none"
        stroke="#E6D5B8"
        strokeWidth="0.7"
      />
      {/* Subtle scattered champagne-gold foil flecks */}
      <circle cx="28" cy="48" r="1.4" fill="#C9A875" opacity="0.55" />
      <circle cx="38" cy="62" r="0.9" fill="#C9A875" opacity="0.45" />
      <circle cx="24" cy="76" r="1.1" fill="#D5B98C" opacity="0.5" />
      <circle cx="332" cy="42" r="1.3" fill="#C9A875" opacity="0.55" />
      <circle cx="322" cy="58" r="0.9" fill="#D5B98C" opacity="0.45" />
      <circle cx="338" cy="69" r="1.1" fill="#C9A875" opacity="0.5" />
      <circle cx="34" cy="390" r="1.3" fill="#C9A875" opacity="0.5" />
      <circle cx="48" cy="404" r="0.9" fill="#D5B98C" opacity="0.45" />
    </svg>
  )
}

/**
 * Pinched vertical Champagne silk-satin ribbon strap (wide at top & bottom,
 * tapering gracefully into the center knot with realistic double-pleat sheen)
 */
function VerticalSatinRibbonStrap() {
  return (
    <svg
      viewBox="0 0 110 460"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full drop-shadow-[0_4px_10px_rgba(74,66,59,0.18)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="strapLeftTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C9B093" />
          <stop offset="32%" stopColor="#EADBC8" />
          <stop offset="72%" stopColor="#D7C0A5" />
          <stop offset="100%" stopColor="#B69B7E" />
        </linearGradient>
        <linearGradient id="strapRightTop" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#AD9275" />
          <stop offset="28%" stopColor="#DFCCB6" />
          <stop offset="68%" stopColor="#EFE3D3" />
          <stop offset="100%" stopColor="#C4AA8D" />
        </linearGradient>
        <linearGradient id="strapLeftBot" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C5AB8E" />
          <stop offset="35%" stopColor="#E6D5C1" />
          <stop offset="75%" stopColor="#D4BCA0" />
          <stop offset="100%" stopColor="#B09578" />
        </linearGradient>
        <linearGradient id="strapRightBot" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#AA8F72" />
          <stop offset="30%" stopColor="#DCC8B1" />
          <stop offset="72%" stopColor="#ECE0D0" />
          <stop offset="100%" stopColor="#C0A688" />
        </linearGradient>
      </defs>

      {/* Upper Pinched Satin Panels (wide at top edge, cinching into knot at y=178) */}
      <path
        d="M12 0 L55 0 L53 178 L36 178 C31 124 22 62 12 0 Z"
        fill="url(#strapLeftTop)"
      />
      <path
        d="M55 0 L98 0 C88 62 79 124 74 178 L53 178 L55 0 Z"
        fill="url(#strapRightTop)"
      />
      {/* Crisp center pleat shadow line */}
      <line x1="55" y1="0" x2="53" y2="178" stroke="#9C8064" strokeWidth="1.1" opacity="0.55" />
      {/* Subtle satin edge borders */}
      <path d="M12 0 C22 62 31 124 36 178" stroke="#F6EFE5" strokeWidth="0.9" opacity="0.7" />
      <path d="M98 0 C88 62 79 124 74 178" stroke="#F6EFE5" strokeWidth="0.9" opacity="0.7" />

      {/* Lower Pinched Satin Panels (flaring gracefully from knot at y=195 down to bottom edge) */}
      <path
        d="M36 195 L53 195 L56 460 L10 460 C21 372 30 282 36 195 Z"
        fill="url(#strapLeftBot)"
      />
      <path
        d="M53 195 L74 195 C80 282 89 372 100 460 L56 460 L53 195 Z"
        fill="url(#strapRightBot)"
      />
      {/* Crisp center pleat shadow line */}
      <line x1="53" y1="195" x2="56" y2="460" stroke="#9C8064" strokeWidth="1.1" opacity="0.55" />
      {/* Subtle satin edge highlights */}
      <path d="M36 195 C30 282 21 372 10 460" stroke="#F6EFE5" strokeWidth="0.9" opacity="0.7" />
      <path d="M74 195 C80 282 89 372 100 460" stroke="#F6EFE5" strokeWidth="0.9" opacity="0.7" />
    </svg>
  )
}

/**
 * Sculpted Champagne Silk-Satin Bow with inner loop cavities, soft pinched knot,
 * and crisp diagonal-cut flaring tails (matching the editorial reference)
 */
function ChampagneSatinBow() {
  return (
    <svg
      viewBox="0 0 240 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id="bowShadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#5B4A3A" floodOpacity="0.24" />
        </filter>

        {/* Left & Right Tail Gradients */}
        <linearGradient id="satinTailL" x1="100%" y1="0%" x2="15%" y2="100%">
          <stop offset="0%" stopColor="#B89E81" />
          <stop offset="42%" stopColor="#E6D6C2" />
          <stop offset="78%" stopColor="#D4BEA4" />
          <stop offset="100%" stopColor="#C1A88B" />
        </linearGradient>
        <linearGradient id="satinTailR" x1="0%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#B89E81" />
          <stop offset="42%" stopColor="#E8D9C7" />
          <stop offset="78%" stopColor="#D5BFA5" />
          <stop offset="100%" stopColor="#C0A78A" />
        </linearGradient>

        {/* Outer Bow Loop Silk Sheen Gradients */}
        <linearGradient id="satinLoopL" x1="10%" y1="15%" x2="95%" y2="85%">
          <stop offset="0%" stopColor="#F5ECE0" />
          <stop offset="35%" stopColor="#E2D0BA" />
          <stop offset="72%" stopColor="#C8AE90" />
          <stop offset="100%" stopColor="#AE9375" />
        </linearGradient>
        <linearGradient id="satinLoopR" x1="90%" y1="15%" x2="5%" y2="85%">
          <stop offset="0%" stopColor="#F5ECE0" />
          <stop offset="35%" stopColor="#E3D1BB" />
          <stop offset="72%" stopColor="#C9AF91" />
          <stop offset="100%" stopColor="#AE9375" />
        </linearGradient>

        {/* Inner Loop Depth Cavity */}
        <linearGradient id="loopCavityL" x1="0%" y1="40%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="#8E7458" />
          <stop offset="60%" stopColor="#B2977A" />
          <stop offset="100%" stopColor="#CBB397" />
        </linearGradient>
        <linearGradient id="loopCavityR" x1="100%" y1="40%" x2="0%" y2="60%">
          <stop offset="0%" stopColor="#8E7458" />
          <stop offset="60%" stopColor="#B2977A" />
          <stop offset="100%" stopColor="#CBB397" />
        </linearGradient>

        {/* Center Satin Knot */}
        <linearGradient id="satinKnot" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F4E9DB" />
          <stop offset="48%" stopColor="#DFCBB3" />
          <stop offset="100%" stopColor="#B59B7E" />
        </linearGradient>
      </defs>

      <g filter="url(#bowShadow)">
        {/* Crisp Diagonal-Cut Left Tail */}
        <path
          d="M104 92 L120 96 L52 190 L26 164 L96 86 Z"
          fill="url(#satinTailL)"
          stroke="#B3987B"
          strokeWidth="0.7"
        />
        <path d="M98 94 L42 174" stroke="#F8F1E7" strokeWidth="1" opacity="0.5" />

        {/* Crisp Diagonal-Cut Right Tail */}
        <path
          d="M136 92 L120 96 L188 190 L214 164 L144 86 Z"
          fill="url(#satinTailR)"
          stroke="#B3987B"
          strokeWidth="0.7"
        />
        <path d="M142 94 L198 174" stroke="#F8F1E7" strokeWidth="1" opacity="0.5" />

        {/* Left Sculpted Satin Bow Loop */}
        <path
          d="M112 72 C84 34 38 14 26 30 C16 44 12 76 22 92 C32 106 76 102 110 88 Z"
          fill="url(#satinLoopL)"
          stroke="#B59B7E"
          strokeWidth="0.8"
        />
        {/* Left Inner Loop Fold Cavity */}
        <path
          d="M106 82 C76 92 38 94 28 84 C23 79 27 67 44 68 C64 70 86 76 106 82 Z"
          fill="url(#loopCavityL)"
          opacity="0.75"
        />
        {/* Left Satin Crease Highlight */}
        <path
          d="M32 38 C52 38 82 54 106 74"
          stroke="#FBF6EE"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Right Sculpted Satin Bow Loop */}
        <path
          d="M128 72 C156 34 202 14 214 30 C224 44 228 76 218 92 C208 106 164 102 130 88 Z"
          fill="url(#satinLoopR)"
          stroke="#B59B7E"
          strokeWidth="0.8"
        />
        {/* Right Inner Loop Fold Cavity */}
        <path
          d="M134 82 C164 92 202 94 212 84 C217 79 213 67 196 68 C176 70 154 76 134 82 Z"
          fill="url(#loopCavityR)"
          opacity="0.75"
        />
        {/* Right Satin Crease Highlight */}
        <path
          d="M208 38 C188 38 158 54 134 74"
          stroke="#FBF6EE"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Soft Pinched Center Satin Knot */}
        <path
          d="M106 66 C113 61 127 61 134 66 L132 95 C125 99 115 99 108 95 Z"
          fill="url(#satinKnot)"
          stroke="#AE9375"
          strokeWidth="0.85"
        />
        <path d="M111 72 C116 69 124 69 129 72" stroke="#FBF6EE" strokeWidth="1.1" strokeLinecap="round" opacity="0.75" />
      </g>
    </svg>
  )
}

export default function EnvelopeOverlay({ onOpenComplete, onRequestPlayMusic }) {
  const [isOpening, setIsOpening] = useState(false)
  const [isFadingOut, setIsFadingOut] = useState(false)

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)

    // Attempt to start background music directly inside the user-gesture handler
    if (onRequestPlayMusic) {
      onRequestPlayMusic()
    }

    // Fade out the overlay after ribbon unties and cover swings open
    setTimeout(() => {
      setIsFadingOut(true)
    }, 950)

    setTimeout(() => {
      if (onOpenComplete) onOpenComplete()
    }, 1550)
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-5 py-8 paper-grain transition-opacity duration-700 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Subtle full-screen arched editorial border frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-7 border border-champagne-deep/75 arch-frame opacity-65" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Envelope / Folio Card with Pinched Champagne Satin Ribbon & Wax Seal */}
        <div
          className={`envelope-scene relative w-full max-w-[356px] sm:max-w-[404px] ${
            isOpening ? 'envelope-open' : ''
          }`}
        >
          {/* Soft corner floral clusters framing the outer edges */}
          <EnvelopeFlorals
            position="top-right"
            className="absolute -top-8 -right-6 sm:-top-10 sm:-right-8 z-50 h-24 w-24 sm:h-30 sm:w-30"
          />
          <EnvelopeFlorals
            position="bottom-left"
            className="absolute -bottom-8 -left-6 sm:-bottom-10 sm:-left-8 z-50 h-24 w-24 sm:h-30 sm:w-30"
          />

          {/* Outer Envelope Card Shell */}
          <div className="relative min-h-[410px] sm:min-h-[450px] w-full overflow-hidden rounded-xl border border-champagne-deep bg-[#FAF6F0] shadow-[0_24px_55px_-22px_rgba(74,66,59,0.28)]">
            {/* Hidden inner welcome surface — ONLY visible once the user clicks the seal */}
            {isOpening && (
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-[#FAF6F0] px-8 text-center">
                <MonogramCrest variant="title" className="h-18 w-18" />
                <p className="mt-3 font-serif text-xl italic text-taupe-dark">
                  Welcome to Our Wedding
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-mocha">
                  February 15, 2027
                </p>
              </div>
            )}

            {/* Front Solid Opaque 2D Envelope Folio Cover */}
            <div className="cover-card-door relative z-10 flex min-h-[410px] sm:min-h-[450px] w-full flex-col justify-center bg-gradient-to-br from-[#FCF9F4] via-[#FAF5EE] to-[#F3ECE2] py-10 pl-[39%] pr-5 sm:pl-[40%] sm:pr-7 text-center">
              {/* Hairline editorial border & gold flecks sit at z-10 (below ribbon z-20) */}
              <VintageCardFrame />

              {/* Pinched Vertical Champagne Satin Ribbon Strap (z-20: cleanly ABOVE border) */}
              <div
                className="ribbon-band pointer-events-none absolute inset-y-0 left-[22%] sm:left-[23%] z-20 w-[78px] sm:w-[90px] -translate-x-1/2"
                aria-hidden="true"
              >
                <VerticalSatinRibbonStrap />
              </div>

              {/* Sculpted Champagne Satin Bow + Diagonal-Cut Tails (z-30) */}
              <div
                className="ribbon-bow pointer-events-none absolute left-[22%] sm:left-[23%] top-[41%] z-30 h-[168px] w-[190px] sm:h-[186px] sm:w-[214px] -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <ChampagneSatinBow />
              </div>

              {/* Interactive J.E Wax Seal Button resting right over the tied knot (z-40) */}
              <button
                type="button"
                onClick={handleOpen}
                disabled={isOpening}
                aria-label="Click the seal to open the wedding invitation envelope"
                className="envelope-seal seal-pulse group absolute left-[22%] sm:left-[23%] top-[44%] z-40 flex h-[74px] w-[74px] sm:h-[82px] sm:w-[82px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-transparent p-0 transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <MonogramCrest
                  variant="seal"
                  className="h-full w-full drop-shadow-[0_8px_14px_rgba(74,66,59,0.32)]"
                />
              </button>

              {/* Clean Single Vertical Text Stack (Right Side of Ribbon) */}
              <div className="relative z-10 flex w-full flex-col items-center justify-center gap-2.5 sm:gap-3">
                {/* 1. Single J.E Monogram Crest */}
                <MonogramCrest
                  variant="title"
                  className="h-11 w-11 sm:h-13 sm:w-13"
                />

                {/* 2. SAVE THE DATE */}
                <p className="mt-0.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.3em] text-mocha">
                  Save the Date
                </p>

                {/* 3. 02.15.2027 */}
                <p className="font-serif text-[1.55rem] sm:text-[1.85rem] leading-none tracking-[0.18em] text-ink">
                  02.15.2027
                </p>

                {/* 4. Thin Champagne Divider with Centered Diamond */}
                <div
                  className="my-1 flex w-28 items-center justify-center gap-2"
                  aria-hidden="true"
                >
                  <span className="h-px flex-1 bg-champagne-deep" />
                  <span className="h-2 w-2 rotate-45 border border-mocha/70 bg-champagne" />
                  <span className="h-px flex-1 bg-champagne-deep" />
                </div>

                {/* 5. You're Invited */}
                <p className="font-serif text-base sm:text-lg italic tracking-wide text-taupe-dark">
                  You&apos;re Invited
                </p>

                {/* 6. Joseph & Eloisa */}
                <h1 className="font-script text-[2.15rem] sm:text-[2.65rem] leading-[1.18] text-ink">
                  Joseph &amp; Eloisa
                </h1>

                {/* 7. REGINA, SASKATCHEWAN */}
                <p className="mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-taupe">
                  Regina, Saskatchewan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Prompt cleanly centered below the card */}
        <p className="mt-7 text-xs font-medium uppercase tracking-[0.24em] text-taupe-dark">
          Click the seal to open the envelope
        </p>
      </div>
    </div>
  )
}
