import React from 'react'
import { FloralDivider } from './BotanicalArt'

export default function CouplesMessage() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="relative overflow-hidden rounded-3xl border border-beige-deep bg-gradient-to-b from-ivory-pure via-ivory to-[#F4ECE0] px-7 py-11 sm:px-11 sm:py-14 text-center shadow-[0_18px_45px_-22px_rgba(74,66,59,0.22)]">
        {/* Delicate inner double border */}
        <div className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-champagne-deep/70" />

        <div className="relative z-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
            A Note From Us
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal italic text-ink">
            With Love &amp; Gratitude
          </h2>
          <FloralDivider className="mx-auto my-5 w-40 h-6" />

          <div className="space-y-4 font-serif text-lg sm:text-[1.22rem] leading-relaxed text-taupe-dark">
            <p>
              We are beyond thrilled to have you join us on our special day.
              Your presence means the world to us, and we can&apos;t wait to
              celebrate this joyous occasion with each and everyone of you.
            </p>
            <p>
              As we stand together to exchange our vows and begin this new
              chapter in our lives we are grateful to have such wonderful people
              like you to share in our happiness. Your love and support have
              meant everything to us, and we are so blessed to have you in our
              lives.
            </p>
            <p>
              Thank you for being a part of our journey and for being here to
              witness our love and commitment to each other. Let&apos;s make
              beautiful memories together and celebrate the love that brings us
              all together.
            </p>
          </div>

          <FloralDivider className="mx-auto mt-8 mb-5 w-44 h-6" />

          <p className="font-serif text-lg sm:text-xl font-semibold tracking-[0.26em] text-ink">
            &mdash; JOSEPH &amp; ELOISA &mdash;
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-taupe">
            February 15, 2027 · Regina, Saskatchewan
          </p>
        </div>
      </div>
    </div>
  )
}
