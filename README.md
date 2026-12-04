# Spendr

Spendr is a mobile-first personal finance web app. You log expenses, set a monthly budget with per-category limits, and track savings goals. Insights screens show where the money went over a chosen period. Live at https://spendr-finance.netlify.app.

## Stack

React 18, TypeScript, Vite, Tailwind CSS v4, Motion, Recharts, Supabase (auth and Postgres), deployed on Netlify.

## Setup

```
npm i
cp .env.example .env.local
npm run dev
```

Fill in `.env.local` with your Supabase URL and anon key. The OCR key is optional and only needed for receipt scanning.

## Scripts

- `npm run dev`: start the Vite dev server
- `npm run build`: production build into `dist/`
- `npm run typecheck`: run `tsc --noEmit`
- `npm test`: run the receipt text parser checks (`scripts/test-parse-receipt-text.mjs`)

## Source layout

`src/app`:

- `components/`: screens (`screens/`, with `auth/` and `onboarding/` flows), feature folders (budget, expenses, home, insights, settings, shared) and base UI in `ui/`
- `context/`: app data, onboarding/auth, appearance and notification providers
- `data/`: types, category and currency config, sample data, generated Supabase types
- `hooks/`: insight, motion, scroll-lock and device-shell hooks
- `services/`: Supabase data access, onboarding, data export/import, receipt OCR and parsing, showcase session
- `theme/`: colors, typography, motion, strokes and onboarding/auth theme tokens
- `utils/`: period math, formatting, storage, receipt parsing and category suggestion helpers

Routes are defined in `src/app/routes.tsx`; screens other than Home are lazy-loaded. The Supabase client is in `src/lib/supabase.ts`, global styles in `src/styles/`.

## Test user

The welcome screen has a "Test user" button. It opens a local-only demo session with sample data so the app can be shown without an account. That session is kept in the browser and is never synced to Supabase.

## More

- Database and auth setup: [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md)
- Security notes: [SECURITY.md](SECURITY.md)
