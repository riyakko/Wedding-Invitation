import React, { useState } from 'react'
import { FloralDivider } from './BotanicalArt'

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

    // Fade out the overlay after flap opens and card glides up
    setTimeout(() => {
      setIsFadingOut(true)
    }, 1050)

    setTimeout(() => {
      if (onOpenComplete) onOpenComplete()
    }, 1650)
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-8 paper-grain transition-opacity duration-700 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Subtle arched editorial border frame */}
      <div className="pointer-events-none fixed inset-4 sm:inset-8 border border-champagne-deep/70 arch-frame opacity-60" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Save the Date header */}
        <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-taupe">
          Save the Date
        </p>
        <p className="mt-1.5 font-serif text-2xl sm:text-3xl tracking-[0.22em] text-ink">
          02.15.2027
        </p>

        <FloralDivider className="my-4 w-40 h-6" />

        <p className="font-serif text-lg sm:text-xl italic tracking-wide text-taupe-dark">
          You&apos;re Invited
        </p>
        <h1 className="mt-1 font-script text-5xl sm:text-6xl text-ink leading-tight">
          Joseph and Eloisa
        </h1>

        {/* 2D Flat Envelope with CSS perspective flap */}
        <div
          className={`envelope-scene relative mt-7 w-full max-w-[330px] sm:max-w-[360px] ${
            isOpening ? 'envelope-open' : ''
          }`}
        >
          <div className="relative mx-auto aspect-[4/2.7] w-full">
            {/* Envelope Back */}
            <div className="absolute inset-0 rounded-md bg-beige shadow-[0_18px_40px_-14px_rgba(74,66,59,0.28)] border border-beige-deep/80" />

            {/* Inner Invitation Card that glides upward when opened */}
            <div className="envelope-letter absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-sm bg-ivory-pure border border-champagne-deep/80 px-4 py-3 shadow-sm">
              <span className="text-[9px] uppercase tracking-[0.28em] text-taupe">
                Civil Wedding Ceremony
              </span>
              <span className="mt-1 font-serif text-2xl italic text-ink">
                J &amp; E
              </span>
              <span className="mt-1 text-[10px] tracking-[0.2em] text-taupe-dark">
                February 15, 2027
              </span>
            </div>

            {/* Envelope Left & Right Side Flaps (2D SVG) */}
            <svg
              viewBox="0 0 360 243"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-md"
              aria-hidden="true"
            >
              {/* Left side fold */}
              <polygon
                points="0,0 176,126 0,243"
                fill="#E6D5B8"
                stroke="#CBB59F"
                strokeWidth="1"
              />
              {/* Right side fold */}
              <polygon
                points="360,0 184,126 360,243"
                fill="#E6D5B8"
                stroke="#CBB59F"
                strokeWidth="1"
              />
              {/* Bottom fold */}
              <polygon
                points="0,243 180,114 360,243"
                fill="#EFE3CE"
                stroke="#CBB59F"
                strokeWidth="1"
              />
            </svg>

            {/* Top Flap (animates open on click) */}
            <div
              className={`envelope-flap absolute inset-x-0 top-0 h-[58%] ${
                isOpening ? 'z-0' : 'z-30'
              }`}
            >
              <svg
                viewBox="0 0 360 142"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_4px_6px_rgba(74,66,59,0.12)]"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 360,0 180,136"
                  fill="#FAF3E7"
                  stroke="#CBB59F"
                  strokeWidth="1.2"
                />
                {/* Delicate inner gold/taupe V-trim */}
                <polyline
                  points="14,6 180,124 346,6"
                  fill="none"
                  stroke="#DFCCA7"
                  strokeWidth="0.9"
                />
              </svg>
            </div>

            {/* Interactive Wax Seal Button with J.E Monogram */}
            <button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label="Click the seal to open the wedding invitation envelope"
              className="envelope-seal seal-pulse group absolute left-1/2 top-[54%] z-40 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-champagne-deep bg-gradient-to-br from-[#DFCCA7] via-[#D2B996] to-[#B79D7C] text-ink transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              {/* Inner embossed wax ring */}
              <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-ivory/65 bg-champagne/30 shadow-inner">
                <span className="font-serif text-2xl italic font-medium tracking-wider text-ink">
                  J.E
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Prompt below envelope */}
        <p className="mt-7 text-xs font-medium uppercase tracking-[0.24em] text-taupe-dark">
          Click the seal to open the envelope
        </p>
      </div>
    </div>
  )
}
