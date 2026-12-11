# Chowdhary Trading Company: Demo Website + Admin Panel

A demo website for **Chowdhary Trading Company** (Chowdhary Automobiles), a pre-owned car dealer in Pune Camp. It includes a public site (browse cars, car details, sell your car, contact) and a simple admin panel to manage cars and enquiries.

The visual design follows `DESIGN.md` (bmw.com corporate-automotive system: white canvas, dark navy hero bands, one blue action colour, square 0px corners, no shadows, Inter 700/300 as the font).

---

## ⚠️ Demo mode

**All data is saved in the visitor's browser (localStorage) only.** Nothing is sent to a server.
- The first visit loads 12 sample cars and 3 sample enquiries from `src/data/seed-cars.json`.
- Changes made in the admin panel show up on the public site **in the same browser** straight away.
- **Reset demo data** in the admin banner restores the original 12 cars.

The production version will connect `src/lib/store.ts` (the only file that reads or writes data) to a real database such as **Supabase**, with proper authentication and image storage. No UI changes will be needed.

---

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new and import the repository.
3. Keep the defaults (Framework: Next.js, Build: `npm run build`) and click **Deploy**.

No environment variables or API keys are needed.

---

## Admin panel

- URL: `/admin/login` (there is also a small "Admin" link in the footer)
- **Demo password: `admin123`** (set in `src/config/business.ts` → `ADMIN_PASSWORD`)

| Page | What it does |
|---|---|
| Dashboard | Stats, recent enquiries, recently added cars |
| Cars | Search, filter by status, edit, delete, change status, toggle Featured |
| Add / Edit car | Full form with photo upload (compressed in the browser), features and visibility |
| Enquiries | All website enquiries: call, WhatsApp, change status, delete |
| Settings | Business name, phone, WhatsApp, address, hours, Maps and OLX links |

---

## Project structure

```
src/
  app/(site)/        Public pages: home, cars, cars/[slug], sell, about, contact
  app/admin/         Admin pages (auth guard in admin/layout.tsx)
  components/        layout/, home/, cars/, forms/, admin/, ui/
  config/business.ts Business details, budgets, feature list, admin password
  data/seed-cars.json Sample cars + enquiries
  lib/store.ts       Data layer (localStorage now, database later)
  lib/format.ts      ₹ Lakh/Crore, km, slugs, EMI
  lib/whatsapp.ts    wa.me and tel: link builders
  lib/validation.ts  zod schemas (10-digit Indian mobile validation)
  lib/filters.ts     Inventory filters ⇄ URL query string
```

---

## ✅ Before going live checklist

- [ ] Replace the **placeholder testimonials** (`src/components/home/Sections.tsx`, marked `// PLACEHOLDER`) with real customer reviews
- [ ] Replace the **placeholder About text and showroom photo** (`src/app/(site)/about/page.tsx`, marked `PLACEHOLDER`)
- [ ] Replace the **stock Unsplash photos** with real photos of the cars
- [ ] Set up a **real admin login** (e.g. Supabase Auth). The demo password is not secure.
- [ ] **Connect a database** by swapping the functions in `src/lib/store.ts`, and move photo uploads to cloud storage
- [ ] Add a **real logo** (`src/components/layout/Logo.tsx`)
- [ ] **Confirm the opening hours** (currently "Mon–Sat 10 AM – 8 PM, Sun by appointment")
- [ ] Set the real domain in `SITE_URL` (`src/config/business.ts`)
