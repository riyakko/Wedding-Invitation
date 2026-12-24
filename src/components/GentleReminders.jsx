import React, { useState } from 'react'
import { FloralDivider } from './BotanicalArt'

/**
 * Editorial 2D Couple Line-Art Fallbacks (warm Taupe/Champagne tones, zero blue)
 */
function OnTimeCoupleArt() {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Editorial couple line-art checking a pocket watch to arrive on time"
    >
      <path
        d="M32 132V76C32 43.9 58 18 90 18C122 18 148 43.9 148 76V132H32Z"
        fill="#EFE3CE"
        opacity="0.52"
      />
      <line x1="24" y1="132" x2="156" y2="132" stroke="#CBB59F" strokeWidth="1" />
      <circle cx="90" cy="40" r="13" fill="#FAF7F2" stroke="#6F635B" strokeWidth="1.25" />
      <path d="M90 27V23M86 23H94" stroke="#6F635B" strokeWidth="1.1" strokeLinecap="round" />
      <polyline points="90 33 90 40 95 42.5" stroke="#4A423B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="67" cy="68" r="8.5" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <path d="M61 64C64 59 71 59 75 63" stroke="#4A423B" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M54 90C55 81 61 78 67 78C74 78 79 82 81 91L83 132H52L54 90Z"
        fill="#D9C5B2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M62 79L67 92L72 79" stroke="#4A423B" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M77 86L87 95L80 100" stroke="#4A423B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="111" cy="71" r="8" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <circle cx="120" cy="70" r="3.5" fill="#E6D5B8" stroke="#4A423B" strokeWidth="1.1" />
      <path
        d="M101 89C103 82 107 80 111 80C116 80 120 83 122 90L132 132H92L101 89Z"
        fill="#FAF7F2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M101 98C107 100 115 100 121 98" stroke="#8B7E74" strokeWidth="1.1" />
      <path d="M98 91L90 99" stroke="#4A423B" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="96" cy="100" r="4.5" fill="#E6D5B8" stroke="#6F635B" strokeWidth="1" />
    </svg>
  )
}

function FinishEventCoupleArt() {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Editorial couple line-art toasting champagne flutes together"
    >
      <path
        d="M32 132V76C32 43.9 58 18 90 18C122 18 148 43.9 148 76V132H32Z"
        fill="#EFE3CE"
        opacity="0.52"
      />
      <line x1="24" y1="132" x2="156" y2="132" stroke="#CBB59F" strokeWidth="1" />
      <path d="M90 36V42M83 41L86 44M97 41L94 44" stroke="#8B7E74" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="63" cy="68" r="8.5" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <path d="M57 64C60 59 67 59 71 63" stroke="#4A423B" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M50 90C51 81 57 78 63 78C70 78 75 82 77 90L79 132H48L50 90Z"
        fill="#D9C5B2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M74 86L84 74" stroke="#4A423B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M84 74L87 60L83 51L89 51L87 60" stroke="#6F635B" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="117" cy="70" r="8" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <circle cx="126" cy="69" r="3.5" fill="#E6D5B8" stroke="#4A423B" strokeWidth="1.1" />
      <path
        d="M107 89C109 82 113 80 117 80C122 80 126 83 128 90L138 132H98L107 89Z"
        fill="#FAF7F2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M105 87L96 74" stroke="#4A423B" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M96 74L93 60L97 51L91 51L93 60" stroke="#6F635B" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M82 118C87 115 93 115 98 118" stroke="#8B7E74" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

function EnjoyCoupleArt() {
  return (
    <svg
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Editorial couple line-art joyfully dancing together"
    >
      <path
        d="M32 132V76C32 43.9 58 18 90 18C122 18 148 43.9 148 76V132H32Z"
        fill="#EFE3CE"
        opacity="0.52"
      />
      <line x1="24" y1="132" x2="156" y2="132" stroke="#CBB59F" strokeWidth="1" />
      <path
        d="M90 42C90 42 83 37.5 83 33.2C83 31 84.7 29.5 86.7 29.5C88 29.5 89.2 30.2 90 31.3C90.8 30.2 92 29.5 93.3 29.5C95.3 29.5 97 31 97 33.2C97 37.5 90 42 90 42Z"
        fill="#E6D5B8"
        stroke="#6F635B"
        strokeWidth="1.1"
      />
      <path d="M54 44L55.2 47.2L58.4 48.4L55.2 49.6L54 52.8L52.8 49.6L49.6 48.4L52.8 47.2L54 44Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.7" />
      <path d="M128 46L129 48.6L131.6 49.6L129 50.6L128 53.2L127 50.6L124.4 49.6L127 48.6L128 46Z" fill="#DFCCA7" stroke="#8B7E74" strokeWidth="0.7" />
      <circle cx="70" cy="67" r="8.5" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <path d="M64 63C67 58 74 58 78 62" stroke="#4A423B" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M57 89C58 80 64 77 70 77C76 77 81 81 83 89L84 132H55L57 89Z"
        fill="#D9C5B2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M79 83L92 64L102 74" stroke="#4A423B" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="109" cy="70" r="8" fill="#FAF7F2" stroke="#4A423B" strokeWidth="1.3" />
      <circle cx="118" cy="69" r="3.4" fill="#E6D5B8" stroke="#4A423B" strokeWidth="1.1" />
      <path
        d="M100 88C102 81 105 79 110 79C115 79 119 82 121 89L138 128C124 133 102 133 88 128L100 88Z"
        fill="#FAF7F2"
        stroke="#4A423B"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M104 102C109 111 112 120 114 130M115 100C121 109 126 118 130 127" stroke="#CBB59F" strokeWidth="0.95" strokeLinecap="round" />
    </svg>
  )
}

const REMINDERS = [
  {
    title: 'Be on time',
    subtitle: 'Arrive 30 minutes early so you don’t miss our vows',
    imageSrc: '/images/reminder-on-time.png',
    imageAlt: 'Couple checking the time to arrive early',
    fallback: <OnTimeCoupleArt />,
  },
  {
    title: 'Finish the event',
    subtitle: 'Stay with us through the meal, program, and send off',
    imageSrc: '/images/reminder-finish.png',
    imageAlt: 'Couple toasting and enjoying the reception together',
    fallback: <FinishEventCoupleArt />,
  },
  {
    title: 'Enjoy and have fun',
    subtitle: 'Celebrate, laugh, and make wonderful memories with us',
    imageSrc: '/images/reminder-enjoy.png',
    imageAlt: 'Couple joyfully dancing and celebrating together',
    fallback: <EnjoyCoupleArt />,
  },
]

function ReminderIllustrationCard({ item }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="flex flex-col items-center rounded-2xl border border-champagne-deep/90 bg-gradient-to-b from-ivory-pure to-[#F6EFE4] px-4 pt-4 pb-5 text-center shadow-[0_10px_26px_-18px_rgba(74,66,59,0.22)]">
      <div className="arch-frame flex h-32 w-full max-w-[165px] items-center justify-center overflow-hidden border border-champagne/80 bg-ivory/75 p-1.5">
        {!imgFailed ? (
          <img
            src={item.imageSrc}
            alt={item.imageAlt}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain sepia-[0.35] saturate-[0.75] contrast-[0.95] mix-blend-multiply"
          />
        ) : (
          item.fallback
        )}
      </div>

      <h4 className="mt-3.5 font-serif text-xl font-medium text-ink leading-snug">
        {item.title}
      </h4>
      <p className="mt-1 text-[11px] leading-relaxed text-taupe-dark">
        {item.subtitle}
      </p>
    </div>
  )
}

export default function GentleReminders() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
          For Our Guests
        </p>
        <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-ink">
          Gentle Reminders
        </h3>
        <FloralDivider className="mx-auto my-3.5 w-32 h-5" />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {REMINDERS.map((item) => (
          <ReminderIllustrationCard key={item.title} item={item} />
        ))}
      </div>
    </div>
  )
}
