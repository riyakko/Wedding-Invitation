# Joseph & Eloisa — 2D Interactive Wedding Website Invitation

A mobile-first, single-page 2D interactive wedding website invitation built with **React, Vite, and Tailwind CSS** for **Joseph & Eloisa** (February 15, 2027 · Grace Mennonite Church, Regina, Saskatchewan).

## Getting Started

```bash
npm install
npm run dev
```

## Optional Media & Asset Slots

Every media slot includes a built-in 2D SVG fallback so the site works out of the box with zero broken images or console errors:

1. **Background Music:** `public/audio/the-scientist.mp3` (*The Scientist (Cello and Piano) — Brooklyn Duo*)
2. **Custom Monogram:** `public/images/custom monogram.png` (transparent PNG, automatically tinted to warm Accent Ink across Title Page, Wax Seal, and Main Invitation Crest)
3. **Venue Photo:** `public/images/venue.jpg` (*Grace Mennonite Church*)
3. **Envelope Floral Clusters (transparent 2D PNGs):**
   - `public/images/envelope-florals-tr.png` (top-right cascading cluster)
   - `public/images/envelope-florals-bl.png` (lower-left cascading cluster)
4. **Gentle Reminder Illustrations (editorial couple line-art PNGs):**
   - `public/images/reminder-on-time.png` (*Be on time*)
   - `public/images/reminder-finish.png` (*Finish the event*)
   - `public/images/reminder-enjoy.png` (*Enjoy and have fun*)
5. **RSVP Backend:** Update `submitRSVP(data)` in `src/utils/rsvpService.js` to connect to FormSubmit, Web3Forms, Formspree, Supabase, Firebase, or Google Sheets API. Currently persists submissions in `localStorage`.

## Build for Production

```bash
npm run build
npm run preview
```
