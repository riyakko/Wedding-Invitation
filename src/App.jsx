import React, { useCallback, useEffect, useRef, useState } from 'react'
import AttireGuide from './components/AttireGuide'
import {
  FloatingPetals,
  FloralDivider,
  InterlockingRings,
} from './components/BotanicalArt'
import MonogramCrest from './components/MonogramCrest'
import CountdownTimer from './components/CountdownTimer'
import CouplesMessage from './components/CouplesMessage'
import EnvelopeOverlay from './components/EnvelopeOverlay'
import EventTimeline from './components/EventTimeline'
import GentleReminders from './components/GentleReminders'
import MusicPlayer from './components/MusicPlayer'
import RevealSection from './components/RevealSection'
import RsvpForm from './components/RsvpForm'

const NAV_LINKS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#venue', label: 'Venue' },
  { href: '#details', label: 'Details' },
  { href: '#message', label: 'Message' },
]

export default function App() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasAudioError, setHasAudioError] = useState(false)
  const audioRef = useRef(null)

  // Lock background scroll while the envelope overlay is covering the screen
  useEffect(() => {
    if (!isEnvelopeOpened) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isEnvelopeOpened])

  // Attempt to start background music gracefully (used on seal click)
  const tryStartMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.45
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
          setHasAudioError(false)
        })
        .catch(() => {
          // Audio file may not be added yet or browser blocked playback
          setIsPlaying(false)
        })
    }
  }, [])

  // Manual toggle from floating MusicPlayer button
  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    audio.volume = 0.45
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
          setHasAudioError(false)
        })
        .catch(() => {
          setIsPlaying(false)
          setHasAudioError(true)
        })
    }
  }, [isPlaying])

  return (
    <div className="paper-grain relative min-h-screen text-ink">
      {/* Background Music Element: The Scientist (Cello and Piano) — Brooklyn Duo */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        src="/audio/the-scientist.mp3"
        onError={() => {
          setIsPlaying(false)
          setHasAudioError(false) // Only surface fallback notice if user clicks Play
        }}
      />

      {/* Section 1 & 2: Full-screen Interactive 2D Envelope Overlay */}
      {!isEnvelopeOpened && (
        <EnvelopeOverlay
          onRequestPlayMusic={tryStartMusic}
          onOpenComplete={() => setIsEnvelopeOpened(true)}
        />
      )}

      {/* Gentle 2D CSS floating botanical petals */}
      <FloatingPetals />

      {/* Main Scrollable Invitation */}
      <div
        className={`relative z-10 transition-opacity duration-700 ${
          isEnvelopeOpened ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Minimal Sticky Navigation Bar */}
        <header className="sticky top-0 z-30 border-b border-champagne/70 bg-ivory/88 backdrop-blur-md">
          <nav
            aria-label="Invitation sections"
            className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3 sm:px-6"
          >
            <a
              href="#invitation"
              className="font-serif text-lg italic tracking-wider text-ink"
            >
              J.E
            </a>
            <ul className="flex items-center gap-3.5 sm:gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-taupe-dark transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main className="mx-auto max-w-2xl space-y-20 px-4 pt-10 pb-28 sm:space-y-24 sm:px-6 sm:pt-14">
          {/* Section 3: Main Invitation & Live Countdown Timer */}
          <RevealSection id="invitation">
            <div className="mx-auto w-full max-w-lg">
              <div className="arch-card relative overflow-hidden border border-champagne-deep bg-ivory-pure/95 px-6 pt-14 pb-12 sm:px-10 sm:pt-16 sm:pb-14 text-center shadow-[0_22px_55px_-24px_rgba(74,66,59,0.22)]">
                {/* Inner thin arched editorial frame */}
                <div className="pointer-events-none absolute inset-3 arch-card border border-champagne/80" />

                <div className="relative z-10 flex flex-col items-center">
                  <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-taupe">
                    Save the Date · 02.15.2027
                  </p>

                  <p className="mt-6 max-w-xs font-serif text-lg sm:text-xl italic leading-relaxed text-taupe-dark">
                    Together with our families and by the grace of God, We
                  </p>

                  {/* Stylized J.E Monogram SVG Crest */}
                  <div className="my-5">
                    <MonogramCrest className="h-44 w-44 sm:h-48 sm:w-48" />
                  </div>

                  <h1 className="font-script text-5xl sm:text-6xl text-ink leading-tight">
                    Joseph &amp; Eloisa
                  </h1>

                  <FloralDivider className="my-5 w-44 h-6" />

                  <p className="mx-auto max-w-sm text-sm sm:text-[15px] leading-relaxed text-taupe-dark">
                    Invite you to witness and celebrate our{' '}
                    <span className="font-medium text-ink">
                      Civil Wedding Ceremony
                    </span>{' '}
                    as we begin our beautiful journey together as husband and
                    wife.
                  </p>

                  {/* Minimalist 2D Interlocking Rings SVG */}
                  <div className="mt-7">
                    <InterlockingRings className="h-20 w-36" />
                  </div>

                  {/* Live Countdown Timer */}
                  <CountdownTimer />

                  {/* Scripture Quote */}
                  <div className="mt-7 w-full">
                    <FloralDivider className="mx-auto mb-5 w-32 h-5" />
                    <blockquote className="mx-auto max-w-sm">
                      <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-ink">
                        &ldquo;When the time is right, I, the Lord will make it
                        happen&rdquo;
                      </p>
                      <footer className="mt-2 text-[11px] font-medium uppercase tracking-[0.26em] text-taupe">
                        &mdash; Isaiah 60:22
                      </footer>
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Section 4: Built-In RSVP Section */}
          <RevealSection id="rsvp">
            <RsvpForm />
          </RevealSection>

          {/* Section 5: Civil Ceremony, Reception & Event Timeline */}
          <RevealSection id="venue">
            <EventTimeline />
          </RevealSection>

          {/* Gentle Reminders (immediately after Order of Events) */}
          <RevealSection id="reminders">
            <GentleReminders />
          </RevealSection>

          {/* Section 6: The Finer Details (Attire Guide & Gift Guide) */}
          <RevealSection id="details">
            <AttireGuide />
          </RevealSection>

          {/* Section 7: Couple's Message */}
          <RevealSection id="message">
            <CouplesMessage />
          </RevealSection>
        </main>

        {/* Minimal Editorial Footer */}
        <footer className="border-t border-champagne/70 bg-ivory/80 py-8 text-center">
          <p className="font-serif text-base italic text-taupe-dark">
            Joseph &amp; Eloisa · 02.15.2027
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-taupe">
            Grace Mennonite Church · Regina, Saskatchewan
          </p>
        </footer>
      </div>

      {/* Persistent Floating Music Control */}
      {isEnvelopeOpened && (
        <MusicPlayer
          isPlaying={isPlaying}
          hasAudioError={hasAudioError}
          onToggle={handleToggleMusic}
        />
      )}
    </div>
  )
}
