import React, { useState } from 'react'
import { submitRSVP } from '../utils/rsvpService'
import AddToCalendar from './AddToCalendar'
import { FloralDivider } from './BotanicalArt'

const INITIAL_FORM = {
  fullName: '',
  contact: '',
  attending: '',
  guests: '1',
  message: '',
}

export default function RsvpForm() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedRecord, setSubmittedRecord] = useState(null)

  const validate = () => {
    const nextErrors = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.'
    }

    if (!formData.contact.trim()) {
      nextErrors.contact = 'Please enter your email address or phone number.'
    } else {
      const value = formData.contact.trim()
      const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      const looksLikePhone = /^[+\d][\d\s().-]{6,}$/.test(value)
      if (!looksLikeEmail && !looksLikePhone) {
        nextErrors.contact = 'Please enter a valid email address or phone number.'
      }
    }

    if (!formData.attending) {
      nextErrors.attending = 'Please let us know if you will be attending.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      const record = await submitRSVP(formData)
      setSubmittedRecord(record)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM)
    setErrors({})
    setSubmittedRecord(null)
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      {/* Ivory / Champagne Arched Card */}
      <div className="arch-card relative overflow-hidden border border-champagne-deep bg-ivory-pure/95 px-6 pt-14 pb-10 sm:px-10 sm:pt-16 sm:pb-12 shadow-[0_18px_45px_-22px_rgba(74,66,59,0.22)]">
        {/* Inner thin arched outline */}
        <div className="pointer-events-none absolute inset-3 arch-card border border-champagne/75" />

        <div className="relative z-10 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-taupe">
            Kindly Respond
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-normal tracking-wide text-ink">
            RSVP
          </h2>
          <FloralDivider className="mx-auto my-3.5 w-36 h-6" />
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-taupe-dark">
            We kindly ask our guest to give their answer on or before{' '}
            <span className="font-medium text-ink">January 30, 2027</span>.
          </p>
        </div>

        {/* Confirmation Summary View */}
        {submittedRecord ? (
          <div className="relative z-10 mt-8 rounded-2xl border border-champagne-deep bg-ivory/90 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-champagne-deep bg-champagne/40 text-ink">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h3 className="mt-4 font-serif text-2xl sm:text-3xl text-ink">
              Thank You, {submittedRecord.fullName}!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-taupe-dark">
              {submittedRecord.attending === 'accepts'
                ? 'We have received your RSVP and cannot wait to celebrate with you on February 15, 2027.'
                : 'Thank you for letting us know. You will be warmly missed and remembered in our hearts.'}
            </p>

            {/* Submission Summary */}
            <dl className="mt-5 space-y-2 rounded-xl border border-champagne/80 bg-ivory-pure px-4 py-3.5 text-left text-xs text-taupe-dark">
              <div className="flex justify-between gap-3">
                <dt className="uppercase tracking-wider text-taupe">Response</dt>
                <dd className="font-medium text-ink">
                  {submittedRecord.attending === 'accepts'
                    ? 'Joyfully Accepts'
                    : 'Regretfully Declines'}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="uppercase tracking-wider text-taupe">Contact</dt>
                <dd className="font-medium text-ink break-all">
                  {submittedRecord.contact}
                </dd>
              </div>
              {submittedRecord.attending === 'accepts' && (
                <div className="flex justify-between gap-3">
                  <dt className="uppercase tracking-wider text-taupe">Guests</dt>
                  <dd className="font-medium text-ink">
                    {submittedRecord.guests}{' '}
                    {submittedRecord.guests === 1 ? 'Guest' : 'Guests'}
                  </dd>
                </div>
              )}
              {submittedRecord.message && (
                <div className="border-t border-champagne/60 pt-2">
                  <dt className="uppercase tracking-wider text-taupe">Note</dt>
                  <dd className="mt-1 italic text-ink">
                    &ldquo;{submittedRecord.message}&rdquo;
                  </dd>
                </div>
              )}
            </dl>

            {/* Prominent Add to Calendar CTA when guest Joyfully Accepts */}
            {submittedRecord.attending === 'accepts' && (
              <AddToCalendar variant="prominent" />
            )}

            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full border border-champagne-deep px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-taupe-dark transition-colors hover:bg-champagne/40 hover:text-ink"
            >
              Submit Another Response
            </button>
          </div>
        ) : (
          /* Built-In RSVP Form */
          <form onSubmit={handleSubmit} noValidate className="relative z-10 mt-8 space-y-5 text-left">
            {/* Full Name */}
            <div>
              <label
                htmlFor="rsvp-full-name"
                className="block text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark"
              >
                Full Name <span className="text-taupe">*</span>
              </label>
              <input
                id="rsvp-full-name"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g., Maria Clara Santos"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                className={`mt-1.5 w-full rounded-xl border bg-ivory/70 px-4 py-3 text-sm text-ink placeholder:text-taupe/60 transition-colors focus:border-taupe-dark focus:bg-ivory-pure focus:outline-none ${
                  errors.fullName ? 'border-amber-700/70' : 'border-champagne-deep/90'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-amber-800">{errors.fullName}</p>
              )}
            </div>

            {/* Email or Phone */}
            <div>
              <label
                htmlFor="rsvp-contact"
                className="block text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark"
              >
                Email Address or Phone Number <span className="text-taupe">*</span>
              </label>
              <input
                id="rsvp-contact"
                type="text"
                required
                placeholder="email@example.com or 306-555-0199"
                value={formData.contact}
                onChange={(e) => handleChange('contact', e.target.value)}
                className={`mt-1.5 w-full rounded-xl border bg-ivory/70 px-4 py-3 text-sm text-ink placeholder:text-taupe/60 transition-colors focus:border-taupe-dark focus:bg-ivory-pure focus:outline-none ${
                  errors.contact ? 'border-amber-700/70' : 'border-champagne-deep/90'
                }`}
              />
              {errors.contact && (
                <p className="mt-1 text-xs text-amber-800">{errors.contact}</p>
              )}
            </div>

            {/* Attendance Radio Cards */}
            <fieldset>
              <legend className="block text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark">
                Will you be attending? <span className="text-taupe">*</span>
              </legend>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  {
                    value: 'accepts',
                    title: 'Joyfully Accepts',
                    subtitle: 'Will be there to celebrate',
                  },
                  {
                    value: 'declines',
                    title: 'Regretfully Declines',
                    subtitle: 'Celebrating from afar',
                  },
                ].map((option) => {
                  const selected = formData.attending === option.value
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border px-4 py-3.5 text-center transition-all ${
                        selected
                          ? 'border-taupe-dark bg-champagne/45 shadow-xs'
                          : 'border-champagne-deep/85 bg-ivory/60 hover:bg-champagne/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value={option.value}
                        checked={selected}
                        onChange={(e) => handleChange('attending', e.target.value)}
                        className="sr-only"
                      />
                      <span className="font-serif text-lg font-medium text-ink">
                        {option.title}
                      </span>
                      <span className="mt-0.5 text-[11px] text-taupe">
                        {option.subtitle}
                      </span>
                    </label>
                  )
                })}
              </div>
              {errors.attending && (
                <p className="mt-1 text-xs text-amber-800">{errors.attending}</p>
              )}
            </fieldset>

            {/* Conditional Number of Guests */}
            {formData.attending === 'accepts' && (
              <div>
                <label
                  htmlFor="rsvp-guests"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark"
                >
                  Number of Guests
                </label>
                <select
                  id="rsvp-guests"
                  value={formData.guests}
                  onChange={(e) => handleChange('guests', e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-champagne-deep/90 bg-ivory/70 px-4 py-3 text-sm text-ink transition-colors focus:border-taupe-dark focus:bg-ivory-pure focus:outline-none"
                >
                  {[1, 2, 3, 4, 5].map((count) => (
                    <option key={count} value={String(count)}>
                      {count} {count === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Dietary Restrictions / Song Request / Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="block text-[11px] font-medium uppercase tracking-[0.2em] text-taupe-dark"
              >
                Dietary Restrictions / Song Request / Message for the Couple{' '}
                <span className="normal-case tracking-normal text-taupe">(Optional)</span>
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                placeholder="Share any dietary needs, a song you'd love to hear, or a warm note for Joseph & Eloisa..."
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className="mt-1.5 w-full resize-none rounded-xl border border-champagne-deep/90 bg-ivory/70 px-4 py-3 text-sm text-ink placeholder:text-taupe/60 transition-colors focus:border-taupe-dark focus:bg-ivory-pure focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-taupe-dark bg-taupe-dark px-6 py-3.5 text-xs font-medium uppercase tracking-[0.26em] text-ivory-pure shadow-sm transition-all hover:bg-ink disabled:cursor-not-allowed disabled:opacity-65"
            >
              {isSubmitting ? (
                <>
                  <span
                    className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory"
                    aria-hidden="true"
                  />
                  Sending RSVP...
                </>
              ) : (
                'Send RSVP'
              )}
            </button>
          </form>
        )}

        {/* Subtle Secondary Add to Calendar Action inside RSVP Card */}
        {!submittedRecord && (
          <div className="relative z-10">
            <AddToCalendar variant="subtle" />
          </div>
        )}

        {/* Alternative Contact */}
        <div className="relative z-10 mt-8 border-t border-champagne/80 pt-6 text-center">
          <p className="text-xs leading-relaxed text-taupe-dark">
            or Contact us at{' '}
            <a
              href="tel:3062169901"
              className="font-semibold text-ink underline decoration-champagne-deep underline-offset-4 transition-colors hover:text-taupe-dark"
            >
              306-216-9901
            </a>{' '}
            or via Messenger (
            <span className="font-semibold text-ink">Elle Mauve Falloran</span>)
          </p>
        </div>
      </div>
    </div>
  )
}
