import React, { useState } from 'react'
import { FloralDivider } from './BotanicalArt'
import EnvelopeFlorals from './EnvelopeFlorals'
import MonogramCrest from './MonogramCrest'

function VintageFrameCorners() {
  return (
    <svg
      viewBox="0 0 380 280"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Outer Champagne/Taupe vintage border */}
      <rect
        x="4"
        y="4"
        width="372"
        height="272"
        rx="14"
        fill="none"
        stroke="#CBB59F"
        strokeWidth="1.2"
      />
      {/* Inner fine lace-dot border */}
      <rect
        x="11"
        y="11"
        width="358"
        height="258"
        rx="10"
        fill="none"
        stroke="#DFCCA7"
        strokeWidth="0.9"
        strokeDasharray="3 3.5"
      />
      {/* Ornate vintage corner filigree brackets */}
      {/* Top-Left */}
      <path d="M16 36V18C16 17 17 16 18 16H36" stroke="#8B7E74" strokeWidth="1.3" fill="none" />
      <path d="M22 30C22 24 24 22 30 22" stroke="#8B7E74" strokeWidth="0.9" fill="none" />
      {/* Top-Right */}
      <path d="M344 16H362C363 16 364 17 364 18V36" stroke="#8B7E74" strokeWidth="1.3" fill="none" />
      <path d="M350 22C356 22 358 24 358 30" stroke="#8B7E74" strokeWidth="0.9" fill="none" />
      {/* Bottom-Left */}
      <path d="M16 244V262C16 263 17 264 18 264H36" stroke="#8B7E74" strokeWidth="1.3" fill="none" />
      <path d="M22 250C22 256 24 258 30 258" stroke="#8B7E74" strokeWidth="0.9" fill="none" />
      {/* Bottom-Right */}
      <path d="M344 264H362C363 264 364 263 364 262V244" stroke="#8B7E74" strokeWidth="1.3" fill="none" />
      <path d="M350 258C356 258 358 256 358 250" stroke="#8B7E74" strokeWidth="0.9" fill="none" />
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
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-5 py-7 paper-grain transition-opacity duration-700 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Subtle full-screen arched editorial border frame */}
      <div className="pointer-events-none fixed inset-3 sm:inset-7 border border-champagne-deep/70 arch-frame opacity-65" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Title Page Cohesive J.E Monogram */}
        <MonogramCrest variant="title" className="h-16 w-16 sm:h-18 sm:w-18" />

        {/* Save the Date header */}
        <p className="mt-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.34em] text-taupe">
          Save the Date
        </p>
        <p className="mt-1 font-serif text-2xl sm:text-3xl tracking-[0.22em] text-ink">
          02.15.2027
        </p>

        <FloralDivider className="my-2.5 w-36 h-5" />

        <p className="font-serif text-base sm:text-lg italic tracking-wide text-taupe-dark">
          You&apos;re Invited
        </p>
        <h1 className="mt-0.5 font-script text-4xl sm:text-5xl text-ink leading-tight">
          Joseph and Eloisa
        </h1>

        {/* Vintage Floral-Framed Envelope Container */}
        <div className="relative mt-6 w-full max-w-[348px] sm:max-w-[388px] px-4 py-5 sm:px-5 sm:py-6">
          {/* Ornate Vintage Champagne/Taupe Lace Frame */}
          <div className="vintage-lace-bg relative rounded-2xl border border-champagne-deep/90 bg-ivory-pure/80 p-4 sm:p-5 shadow-[0_22px_50px_-20px_rgba(74,66,59,0.26)]">
            <VintageFrameCorners />

            {/* Cascading Florals: Top-Right Cluster */}
            <EnvelopeFlorals
              position="top-right"
              className="absolute -top-9 -right-7 sm:-top-11 sm:-right-9 z-40 h-32 w-32 sm:h-38 sm:w-38"
            />

            {/* Cascading Florals: Lower-Left Cluster */}
            <EnvelopeFlorals
              position="bottom-left"
              className="absolute -bottom-9 -left-7 sm:-bottom-11 sm:-left-9 z-40 h-32 w-32 sm:h-38 sm:w-38"
            />

            {/* 2D Flat Envelope with CSS perspective flap */}
            <div
              className={`envelope-scene relative z-20 mx-auto w-full ${
                isOpening ? 'envelope-open' : ''
              }`}
            >
              <div className="relative mx-auto aspect-[4/2.7] w-full">
                {/* Envelope Back */}
                <div className="absolute inset-0 rounded-md bg-beige shadow-[0_14px_30px_-12px_rgba(74,66,59,0.28)] border border-beige-deep/85" />

                {/* Inner Invitation Card that glides upward when opened */}
                <div className="envelope-letter absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-sm bg-ivory-pure border border-champagne-deep/80 px-4 py-3 shadow-sm">
                  <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.28em] text-taupe">
                    Civil Wedding Ceremony
                  </span>
                  <span className="mt-1 font-serif text-xl sm:text-2xl italic text-ink">
                    J &amp; E
                  </span>
                  <span className="mt-0.5 text-[9px] sm:text-[10px] tracking-[0.2em] text-taupe-dark">
                    February 15, 2027
                  </span>
                </div>

                {/* Envelope Left, Right & Bottom Flaps (2D SVG) */}
                <svg
                  viewBox="0 0 360 243"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-md"
                  aria-hidden="true"
                >
                  <polygon
                    points="0,0 176,126 0,243"
                    fill="#E6D5B8"
                    stroke="#CBB59F"
                    strokeWidth="1"
                  />
                  <polygon
                    points="360,0 184,126 360,243"
                    fill="#E6D5B8"
                    stroke="#CBB59F"
                    strokeWidth="1"
                  />
                  <polygon
                    points="0,243 180,114 360,243"
                    fill="#EFE3CE"
                    stroke="#CBB59F"
                    strokeWidth="1"
                  />
                </svg>

                {/* Subtle Silk Ribbon Band across the envelope */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-[54%] z-25 h-4 -translate-y-1/2 border-y border-champagne-deep/80 bg-gradient-to-r from-champagne/40 via-ivory-pure/70 to-champagne/40 transition-opacity duration-500 ${
                    isOpening ? 'opacity-0' : 'opacity-90'
                  }`}
                  aria-hidden="true"
                />

                {/* Top Flap (animates open on click) */}
                <div
                  className={`envelope-flap absolute inset-x-0 top-0 h-[58%] ${
                    isOpening ? 'z-0' : 'z-30'
                  }`}
                >
                  <svg
                    viewBox="0 0 360 142"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_4px_6px_rgba(74,66,59,0.14)]"
                    aria-hidden="true"
                  >
                    <polygon
                      points="0,0 360,0 180,136"
                      fill="#FAF3E7"
                      stroke="#CBB59F"
                      strokeWidth="1.2"
                    />
                    <polyline
                      points="14,6 180,124 346,6"
                      fill="none"
                      stroke="#DFCCA7"
                      strokeWidth="0.95"
                    />
                  </svg>
                </div>

                {/* Interactive Hand-Drawn J.E Wax Seal Button */}
                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={isOpening}
                  aria-label="Click the seal to open the wedding invitation envelope"
                  className="envelope-seal seal-pulse group absolute left-1/2 top-[54%] z-40 flex h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-transparent p-0 transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  <MonogramCrest
                    variant="seal"
                    className="h-full w-full drop-shadow-[0_6px_12px_rgba(74,66,59,0.28)]"
                  />
                </button>
              </div>
            </div>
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
