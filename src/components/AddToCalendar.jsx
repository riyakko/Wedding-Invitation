import React, { useState } from 'react'

const EVENT_DETAILS = {
  title: 'Joseph & Eloisa — Civil Wedding Ceremony & Reception',
  startUtc: '20270215T213000Z', // 2027-02-15T21:30:00Z (3:30 PM CST)
  endUtc: '20270216T030000Z', // 2027-02-16T03:00:00Z (9:00 PM CST)
  location:
    'Grace Mennonite Church, 2935 Pasqua St. Regina, Saskatchewan, Canada, S4S 2H4',
  description:
    'Join Joseph and Eloisa to celebrate their Civil Wedding Ceremony & Reception. Please arrive by 3:30 PM (ceremony begins at 4:00 PM, reception at 5:00 PM). Same venue for both.',
  icsFilename: 'joseph-eloisa-wedding.ics',
}

function escapeIcsText(text) {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT_DETAILS.title,
    dates: `${EVENT_DETAILS.startUtc}/${EVENT_DETAILS.endUtc}`,
    details: EVENT_DETAILS.description,
    location: EVENT_DETAILS.location,
    ctz: 'America/Regina',
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function formatDtstampUtc(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
}

function downloadIcsFile() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Joseph and Eloisa Wedding//Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:joseph-eloisa-wedding-20270215@wedding-invitation',
    `DTSTAMP:${formatDtstampUtc()}`,
    `DTSTART:${EVENT_DETAILS.startUtc}`,
    `DTEND:${EVENT_DETAILS.endUtc}`,
    `SUMMARY:${escapeIcsText(EVENT_DETAILS.title)}`,
    `LOCATION:${escapeIcsText(EVENT_DETAILS.location)}`,
    `DESCRIPTION:${escapeIcsText(EVENT_DETAILS.description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([`${lines.join('\r\n')}\r\n`], {
    type: 'text/calendar;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = EVENT_DETAILS.icsFilename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function CalendarIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <line x1="16" y1="2.5" x2="16" y2="6.5" />
      <line x1="8" y1="2.5" x2="8" y2="6.5" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function DownloadIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

export default function AddToCalendar({ variant = 'subtle' }) {
  const [isOpen, setIsOpen] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const googleUrl = buildGoogleCalendarUrl()

  const handleDownloadIcs = () => {
    downloadIcsFile()
    setDownloaded(true)
    setTimeout(() => setDownloaded(false), 3000)
  }

  // Prominent box for the Thank-You Confirmation Card (Joyfully Accepts)
  if (variant === 'prominent') {
    return (
      <div className="mt-5 rounded-2xl border border-champagne-deep bg-ivory-pure/95 px-4 py-4 text-center shadow-xs">
        <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-taupe-dark">
          <CalendarIcon className="h-3.5 w-3.5 text-taupe" />
          <span>Add to Calendar</span>
        </div>
        <p className="mt-1 text-[11px] text-taupe">
          February 15, 2027 · 3:30 PM – 9:00 PM CST
        </p>

        <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-taupe-dark bg-taupe-dark px-4 py-2.5 text-[11px] font-medium tracking-wider text-ivory-pure transition-colors hover:bg-ink"
          >
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-champagne-deep bg-champagne/45 px-4 py-2.5 text-[11px] font-medium tracking-wider text-ink transition-colors hover:bg-champagne/80"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            <span>{downloaded ? 'Saved .ics File' : 'Apple / Outlook (.ics)'}</span>
          </button>
        </div>
      </div>
    )
  }

  // Subtle expandable secondary action inside the RSVP card
  return (
    <div className="mt-6 flex flex-col items-center text-center">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-champagne-deep/90 bg-ivory/85 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark transition-colors hover:bg-champagne/35 hover:text-ink"
      >
        <CalendarIcon className="h-3.5 w-3.5 text-taupe" />
        <span>Add to Calendar</span>
        <svg
          viewBox="0 0 20 20"
          className={`h-3.5 w-3.5 text-taupe transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="5 8 10 13 15 8" />
        </svg>
      </button>

      {isOpen && (
        <div className="mt-3 flex w-full max-w-sm flex-col gap-2 rounded-2xl border border-champagne/85 bg-ivory/90 p-3 sm:flex-row sm:justify-center">
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-champagne-deep bg-ivory-pure px-3.5 py-2 text-[11px] font-medium tracking-wide text-ink transition-colors hover:bg-champagne/45"
          >
            <CalendarIcon className="h-3.5 w-3.5 text-taupe-dark" />
            <span>Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-champagne-deep bg-champagne/40 px-3.5 py-2 text-[11px] font-medium tracking-wide text-ink transition-colors hover:bg-champagne/75"
          >
            <DownloadIcon className="h-3.5 w-3.5 text-taupe-dark" />
            <span>{downloaded ? 'Saved .ics' : 'Apple / Outlook (.ics)'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
