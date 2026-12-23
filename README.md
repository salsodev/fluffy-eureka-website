# DukaOps website

The public website, separate from the app. TanStack Start; every page is
prerendered to plain HTML at build time.

- `npm run dev`: development server on http://localhost:3100
- `npm run build`: prerendered files in `dist/client` (host them as static files)
- Settings: copy `.env.example` to `.env`; `VITE_APP_URL` is where the app lives.

**Before launch:** replace every value marked `placeholder` in `src/site.config.ts`
(WhatsApp number, email, business name and address, reply time, legal date), and
have a lawyer review the Terms, Privacy and Cookies pages.
