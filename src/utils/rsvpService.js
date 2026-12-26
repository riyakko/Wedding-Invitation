const STORAGE_KEY = 'je_wedding_rsvps_2027'
const RSVP_RECIPIENT_EMAIL = 'falloraneloisa@yahoo.ca'
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RSVP_RECIPIENT_EMAIL}`

/**
 * Retrieves previously submitted RSVPs from localStorage (local backup).
 */
export function getStoredRSVPs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/**
 * Sends RSVP submissions directly to falloraneloisa@yahoo.ca via FormSubmit AJAX
 * and keeps a local backup in localStorage.
 *
 * Note: On the very first submission from the live domain, FormSubmit sends a
 * one-time activation email to falloraneloisa@yahoo.ca. Once confirmed, all
 * subsequent RSVPs are delivered straight to her inbox.
 */
export async function submitRSVP(data) {
  const parsedJoiningCount =
    data.attending === 'accepts' &&
    (data.joiningGuestsCount === 1 ||
      data.joiningGuestsCount === 2 ||
      data.joiningGuestsCount === 3)
      ? data.joiningGuestsCount
      : null

  const record = {
    id: `rsvp_${Date.now()}`,
    fullName: data.fullName.trim(),
    contact: data.contact.trim(),
    attending: data.attending, // 'accepts' | 'declines'
    joiningGuestsCount: parsedJoiningCount, // 1 | 2 | 3 | null
    otherGuests: (data.otherGuests || '').trim() || 'N/A',
    submittedAt: new Date().toISOString(),
  }

  const attendanceLabel =
    record.attending === 'accepts'
      ? 'Joyfully Accepts'
      : 'Regretfully Declines'

  const emailPayload = {
    _subject: `Wedding RSVP — ${record.fullName} (${attendanceLabel})`,
    _template: 'table',
    _captcha: 'false',
    'Full Name': record.fullName,
    'Email or Phone': record.contact,
    Attendance: attendanceLabel,
    'Joining Guests': record.joiningGuestsCount
      ? String(record.joiningGuestsCount)
      : 'None',
    'Other Guest(s)': record.otherGuests,
    'Submitted At': new Date(record.submittedAt).toLocaleString('en-CA', {
      timeZone: 'America/Regina',
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
  }

  // If the guest entered an email address, enable direct Reply-To in Yahoo Mail
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.contact)) {
    emailPayload._replyto = record.contact
  }

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(emailPayload),
  })

  if (!response.ok) {
    throw new Error(
      'Unable to send your RSVP right now. Please try again or contact us directly.',
    )
  }

  const result = await response.json().catch(() => ({}))
  if (result.success === 'false' || result.success === false) {
    throw new Error(
      result.message ||
        'Unable to send your RSVP right now. Please try again or contact us directly.',
    )
  }

  try {
    const existing = getStoredRSVPs()
    const updated = [record, ...existing]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Graceful fallback if localStorage is unavailable (e.g., private mode)
  }

  return record
}
