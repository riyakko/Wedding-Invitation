# Joseph & Eloisa — 2D Interactive Wedding Website Invitation

A mobile-first, single-page 2D interactive wedding website invitation built with **React, Vite, and Tailwind CSS** for **Joseph & Eloisa** (February 15, 2027 · Grace Mennonite Church, Regina, Saskatchewan).

## Getting Started

```bash
npm install
npm run dev
```

## Adding Optional Assets

The site works out of the box with zero broken images or console errors thanks to built-in SVG fallbacks. When ready, you can drop in your media files:

1. **Background Music:** Place *The Scientist (Cello and Piano) — Brooklyn Duo* at:
   `public/audio/the-scientist.mp3`
2. **Venue Photo:** Place your photo of Grace Mennonite Church at:
   `public/images/venue.jpg`
3. **RSVP Backend:** Update `submitRSVP(data)` in `src/utils/rsvpService.js` to connect to Supabase, Firebase, Formspree, or Google Sheets API. Currently persists submissions in `localStorage`.

## Build for Production

```bash
npm run build
npm run preview
```
