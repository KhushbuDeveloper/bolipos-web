# BoliPOS — Landing Page

A fully responsive React + Vite + Tailwind CSS landing page for BoliPOS
(voice-enabled POS for Indian neighbourhood stores).

## Tech Stack

- React 19 + Vite
- Tailwind CSS v3
- lucide-react + react-icons (icons)
- No backend, no database, no TypeScript — "Book a Demo" and "Start Free
  Trial" simply open WhatsApp with a pre-filled message

## Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Before going live

1. Update `WHATSAPP_NUMBER` in `src/lib/whatsapp.js` with your real number.
2. Add your real Google Play Store link in `FinalCTA.jsx` (currently `#`).
3. Add real legal pages and link them from `Footer.jsx` (currently `#`).
4. Replace the placeholder Open Graph URL in `index.html` (search for
   `your-domain.com`) with your real domain once it's live.
5. Set up hosting (Vercel, Netlify, or similar) and a domain.
