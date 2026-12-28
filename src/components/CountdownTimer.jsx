import React, { useEffect, useRef, useState } from 'react'

// February 15, 2027 at 4:00 PM CST (America/Regina, SK — UTC-6 year-round, no DST)
// 16:00 CST = 22:00 UTC (using Date.UTC avoids any mobile Safari/WebView offset parsing quirks)
const TARGET_TIMESTAMP_UTC = Date.UTC(2027, 1, 15, 22, 0, 0)

function getTimeRemaining(nowMs = Date.now()) {
  const diff = TARGET_TIMESTAMP_UTC - nowMs

  if (diff <= 0) {
    return {
      isComplete: true,
      days: 0,
      hours: 0,
      mins: 0,
      secs: 0,
    }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const mins = Math.floor((diff / (1000 * 60)) % 60)
  const secs = Math.floor((diff / 1000) % 60)

  return {
    isComplete: false,
    days,
    hours,
    mins,
    secs,
  }
}

/**
 * Fetches accurate UTC network time so the countdown stays synced to CST (Regina, SK)
 * even if a viewer's local device clock is set to the wrong date or time.
 */
async function fetchNetworkTimeMs() {
  // 1. Try same-origin HTTP Date header first (instant & zero CORS on Vercel/production)
  try {
    const res = await fetch(window.location.href, {
      method: 'HEAD',
      cache: 'no-store',
    })
    const dateHeader = res.headers.get('date')
    if (dateHeader) {
      const parsed = Date.parse(dateHeader)
      if (!Number.isNaN(parsed)) {
        // On localhost, the dev server uses the local PC clock, so only trust
        // the same-origin Date header on real deployed hosts.
        const isLocalhost =
          window.location.hostname === 'localhost' ||
          window.location.hostname === '127.0.0.1'
        if (!isLocalhost) {
          return parsed
        }
      }
    }
  } catch {
    // Fall through to public time API
  }

  // 2. Fallback to public HTTPS time API (also works on localhost)
  try {
    const res = await fetch(
      'https://timeapi.io/api/time/current/zone?timeZone=UTC',
      { cache: 'no-store' },
    )
    if (res.ok) {
      const data = await res.json()
      if (data?.dateTime) {
        const isoUtc = data.dateTime.endsWith('Z')
          ? data.dateTime
          : `${data.dateTime}Z`
        const parsed = Date.parse(isoUtc)
        if (!Number.isNaN(parsed)) {
          return parsed
        }
      }
    }
  } catch {
    // Fall back to local Date.now()
  }

  return null
}

function padTwo(value) {
  return String(value).padStart(2, '0')
}

export default function CountdownTimer() {
  const clockOffsetRef = useRef(0)
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(Date.now()))

  useEffect(() => {
    let isMounted = true

    fetchNetworkTimeMs().then((networkMs) => {
      if (!isMounted || networkMs === null) return
      clockOffsetRef.current = networkMs - Date.now()
      setTimeLeft(getTimeRemaining(Date.now() + clockOffsetRef.current))
    })

    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining(Date.now() + clockOffsetRef.current))
    }, 1000)

    return () => {
      isMounted = false
      clearInterval(interval)
    }
  }, [])

  if (timeLeft.isComplete) {
    return (
      <div className="mt-10 rounded-2xl border border-champagne-deep bg-ivory-pure/80 px-6 py-8 text-center shadow-xs">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-taupe">
          The Day Has Arrived
        </p>
        <p className="mt-2 font-script text-4xl text-ink">
          Today We Say &ldquo;I Do&rdquo;!
        </p>
        <p className="mt-2 font-serif text-base italic text-taupe-dark">
          Celebrating Joseph &amp; Eloisa — February 15, 2027
        </p>
      </div>
    )
  }

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Mins', value: padTwo(timeLeft.mins) },
    { label: 'Secs', value: padTwo(timeLeft.secs) },
  ]

  return (
    <div className="mt-10 w-full">
      <p className="font-serif text-lg sm:text-xl italic text-taupe-dark">
        Counting the days until we say &lsquo;I Do&rsquo;
      </p>

      <div
        className="mt-5 grid grid-cols-4 gap-2 sm:gap-3.5"
        aria-live="off"
        aria-label="Countdown to wedding ceremony"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-xl border border-champagne-deep/85 bg-ivory-pure/90 px-2 py-3.5 sm:py-4 shadow-[0_6px_18px_-10px_rgba(74,66,59,0.2)]"
          >
            <span className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-ink tabular-nums">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-taupe">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-taupe">
        4:00 PM CST · Regina, SK
      </p>
    </div>
  )
}
