const STORAGE_KEY = 'je_wedding_rsvps_2027'

/**
 * Retrieves previously submitted RSVPs from localStorage (demo persistence).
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
 * Isolated RSVP submission handler.
 *
 * TODO: Connect this function to your preferred backend service when ready:
 *   - Supabase:  await supabase.from('rsvps').insert([record])
 *   - Firebase:  await addDoc(collection(db, 'rsvps'), record)
 *   - Formspree: await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record) })
 *   - Google Sheets API / Apps Script Web App: await fetch(APPS_SCRIPT_URL, { method: 'POST', body: JSON.stringify(record) })
 *
 * Currently persists responses to localStorage as a working demo.
 */
export async function submitRSVP(data) {
  // Brief simulated network delay for smooth loading feedback
  await new Promise((resolve) => setTimeout(resolve, 650))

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

  try {
    const existing = getStoredRSVPs()
    const updated = [record, ...existing]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Graceful fallback if localStorage is unavailable (e.g., private mode)
  }

  return record
}
