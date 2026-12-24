import React, { useState } from 'react'
import { ChurchIllustration, FloralDivider } from './BotanicalArt'

const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Grace+Mennonite+Church+2935+Pasqua+St+Regina+Saskatchewan+Canada+S4S+2H4'

const TIMELINE_EVENTS = [
  {
    title: 'Civil Ceremony',
    detail: '4:00 PM · Exchange of Vows',
    icon: (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="15" r="5.5" />
        <circle cx="17.5" cy="15" r="5.5" />
        <path d="M17.5 6.5L19.5 8.8L17.5 10.2L15.5 8.8L17.5 6.5Z" />
      </svg>
    ),
  },
  {
    title: 'Photos',
    detail: 'Capturing Timeless Memories',
    icon: (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 10.5C5 9.4 5.9 8.5 7 8.5H9.5L11 6.5H17L18.5 8.5H21C22.1 8.5 23 9.4 23 10.5V19.5C23 20.6 22.1 21.5 21 21.5H7C5.9 21.5 5 20.6 5 19.5V10.5Z" />
        <circle cx="14" cy="15" r="3.5" />
      </svg>
    ),
  },
  {
    title: 'Meal',
    detail: '5:00 PM · Reception & Fellowship',
    icon: (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="6" />
        <path d="M5.5 7V13C5.5 14.1 6.4 15 7.5 15V21" />
        <path d="M4 7V11M7 7V11" />
        <path d="M22.5 7V21M22.5 7C21 7 20.5 9 20.5 11.5C20.5 13 21.3 14 22.5 14" />
      </svg>
    ),
  },
  {
    title: 'Program',
    detail: 'Toasts, Stories & Music',
    icon: (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 19.5V8.5L20 6.5V17.5" />
        <circle cx="7.5" cy="19.5" r="2.5" />
        <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Send Off',
    detail: 'Warm Wishes & Farewell',
    icon: (
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 5L15.6 10.4L21 12L15.6 13.6L14 19L12.4 13.6L7 12L12.4 10.4L14 5Z" />
        <path d="M20.5 17.5L21.3 19.7L23.5 20.5L21.3 21.3L20.5 23.5L19.7 21.3L17.5 20.5L19.7 19.7L20.5 17.5Z" />
      </svg>
    ),
  },
]

export default function EventTimeline() {
  const [venueImgFailed, setVenueImgFailed] = useState(false)

  return (
    <div className="mx-auto w-full max-w-lg space-y-12">
      {/* Venue Card */}
      <div className="rounded-3xl border border-champagne-deep bg-ivory-pure/95 px-6 py-10 sm:px-9 sm:py-12 text-center shadow-[0_18px_45px_-22px_rgba(74,66,59,0.2)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
          When &amp; Where
        </p>
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
          Ceremony &amp; Reception
        </h2>
        <FloralDivider className="mx-auto my-4 w-36 h-6" />

        {/* Arched Venue Photo Frame with Graceful SVG Fallback */}
        <div className="mx-auto mt-6 max-w-[290px]">
          <div className="arch-frame overflow-hidden border border-champagne-deep bg-ivory p-2 shadow-sm">
            <div className="arch-frame relative aspect-[4/3.2] w-full overflow-hidden bg-[#F5EFE6]">
              {!venueImgFailed ? (
                <img
                  src="/images/venue.jpg"
                  alt="Grace Mennonite Church in Regina, Saskatchewan"
                  onError={() => setVenueImgFailed(true)}
                  className="h-full w-full object-cover sepia-[0.22] contrast-[0.96] brightness-[1.03]"
                />
              ) : (
                <ChurchIllustration className="h-full w-full" />
              )}
              {/* Warm cream editorial glaze */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-champagne/25 via-transparent to-ivory/15" />
            </div>
          </div>
        </div>

        {/* Date & Ceremony Details */}
        <div className="mt-7 space-y-1.5">
          <p className="font-serif text-2xl sm:text-3xl text-ink">
            February 15, 2027 — Monday
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-taupe-dark">
            Ceremony · Begins at 4:00 PM
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-champagne/85 bg-ivory/80 px-5 py-4">
          <p className="font-serif text-xl sm:text-2xl font-medium text-ink">
            Grace Mennonite Church
          </p>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-taupe-dark">
            2935 Pasqua St. Regina, Saskatchewan, Canada, S4S 2H4
          </p>
        </div>

        {/* Arrival Note */}
        <p className="mx-auto mt-5 max-w-md text-xs sm:text-sm leading-relaxed italic text-taupe-dark">
          &ldquo;To ensure everything runs smoothly, please arrive 30 minutes
          before the ceremony. We kindly ask our guests to arrive at 3:30pm.
          This will give you enough time to find yourself a seat, take in the
          beautiful set up and be fully present for our special moment.&rdquo;
        </p>

        {/* Same Location Notice */}
        <p className="mx-auto mt-4 max-w-md text-xs sm:text-sm font-medium text-ink">
          Ceremony and Reception will be held at the same location.
        </p>

        {/* Reception Details */}
        <div className="mt-6 border-t border-champagne/80 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-taupe-dark">
            Reception · Begins at 5:00 PM
          </p>
          <p className="mt-1 text-xs italic text-taupe">
            Same venue address — Grace Mennonite Church
          </p>
        </div>

        {/* Google Maps Button */}
        <div className="mt-7">
          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-champagne-deep bg-champagne/45 px-6 py-3 text-xs font-medium tracking-wide text-ink shadow-xs transition-all hover:bg-champagne/80 hover:shadow-sm"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-taupe-dark"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Click the map to get the direction of the venue and reception</span>
          </a>
        </div>
      </div>

      {/* Vertical 2D Event Timeline */}
      <div className="rounded-3xl border border-champagne-deep/90 bg-ivory-pure/85 px-6 py-10 sm:px-10 sm:py-11 shadow-[0_14px_38px_-22px_rgba(74,66,59,0.18)]">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
            Order of Events
          </p>
          <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
            Event Timeline
          </h3>
          <FloralDivider className="mx-auto my-3.5 w-32 h-5" />
        </div>

        <ol className="relative mx-auto mt-8 max-w-xs space-y-6">
          {/* Vertical connecting spine */}
          <div
            className="pointer-events-none absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-champagne-deep via-beige-deep to-champagne-deep"
            aria-hidden="true"
          />

          {TIMELINE_EVENTS.map((item, idx) => (
            <li key={item.title} className="relative flex items-center gap-4">
              {/* Minimalist SVG Icon Circle */}
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-champagne-deep bg-ivory-pure text-taupe-dark shadow-xs">
                {item.icon}
              </div>

              {/* Event Label */}
              <div className="flex-1 rounded-2xl border border-champagne/75 bg-ivory/75 px-4 py-3 text-left">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-taupe">
                  0{idx + 1}
                </span>
                <p className="font-serif text-xl font-medium text-ink leading-snug">
                  {item.title}
                </p>
                <p className="text-[11px] text-taupe-dark">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
