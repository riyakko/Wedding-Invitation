import React from 'react'

export default function MusicPlayer({
  isPlaying,
  hasAudioError,
  onToggle,
}) {
  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2">
      {/* Graceful fallback notice when /audio/the-scientist.mp3 hasn't been added yet */}
      {hasAudioError && (
        <div
          role="status"
          className="max-w-[240px] rounded-xl border border-champagne-deep bg-ivory-pure/95 px-3.5 py-2.5 text-right text-[11px] leading-relaxed text-taupe-dark shadow-md backdrop-blur-sm"
        >
          <p className="font-medium text-ink">
            The Scientist (Cello &amp; Piano) — Brooklyn Duo
          </p>
          <p className="mt-0.5 text-[10px] text-taupe">
            Add <code className="rounded bg-champagne/40 px-1 py-0.5 text-ink">public/audio/the-scientist.mp3</code> to enable playback.
          </p>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {/* Compact label pill */}
        <button
          type="button"
          onClick={onToggle}
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-champagne-deep/90 bg-ivory-pure/95 px-3.5 py-1.5 text-[11px] font-medium tracking-wider text-taupe-dark shadow-sm backdrop-blur-sm transition-colors hover:bg-champagne/30 hover:text-ink cursor-pointer"
        >
          {isPlaying ? (
            <>
              <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
                <span className="eq-bar w-[2px] h-full bg-taupe-dark" style={{ animationDelay: '0s' }} />
                <span className="eq-bar w-[2px] h-2/3 bg-taupe-dark" style={{ animationDelay: '0.25s' }} />
                <span className="eq-bar w-[2px] h-4/5 bg-taupe-dark" style={{ animationDelay: '0.5s' }} />
              </span>
              <span>The Scientist · Mute</span>
            </>
          ) : (
            <span>Click to play music</span>
          )}
        </button>

        {/* Circular floating button (always visible, mobile-friendly) */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Mute background music' : 'Click to play music'}
          title={
            isPlaying
              ? 'Playing: The Scientist (Cello and Piano) — Brooklyn Duo (Click to mute)'
              : 'Click to play music: The Scientist (Cello and Piano) — Brooklyn Duo'
          }
          className="group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-champagne-deep bg-ivory-pure/95 text-ink shadow-[0_8px_22px_-6px_rgba(74,66,59,0.28)] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-champagne/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
        >
          {isPlaying ? (
            /* Pause / Sound On Icon */
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#E6D5B8" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            /* Music Note / Play Icon */
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill="#E6D5B8" />
              <circle cx="18" cy="16" r="3" fill="#E6D5B8" />
            </svg>
          )}
        </button>
      </div>

      {/* Subtle mobile label underneath */}
      <span className="sm:hidden rounded-full bg-ivory-pure/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-taupe-dark border border-champagne/80 shadow-xs">
        {isPlaying ? 'Mute music' : 'Click to play music'}
      </span>
    </div>
  )
}
