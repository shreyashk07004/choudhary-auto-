# Build Prompt: Demo Website + Admin Panel for Chowdhary Trading Company (Used Car Dealer, Pune)

You are building a **demo website** for a used-car dealership. It will be shown to the business owner as a sales pitch, so it must look complete, feel real, and work smoothly on mobile. It does **not** need a real backend yet. All data should persist in the browser so the owner can try the admin panel live.

**Design:** follow the attached `DESIGN.md` file for all colors, typography, spacing, components, and visual style. This prompt only covers structure, content, features, and behavior. Where this prompt and DESIGN.md conflict on visuals, DESIGN.md wins.

---

## 1. Business Details (use these exactly)

| Field | Value |
|---|---|
| Business name | Chowdhary Trading Company |
| Also known as | Chowdhary Automobiles |
| Business type | Pre-owned / used car dealer |
| Address | Pune Camp, Near Lashkar Police Station, Next to Tim Luck Luck Cafe, Pune, Maharashtra |
| Phone / WhatsApp | +91 84120 88327 |
| Map coordinates | 18.51219940185547, 73.8812255859375 |
| Google Maps link | https://maps.google.com/maps?q=18.51219940185547,73.8812255859375&z=17 |
| OLX profile | https://www.olx.in/profile/469049647 |

Put all of these in one config file (`src/config/business.ts`) so nothing is hard-coded across components. The admin Settings page edits these values (see §6.6).

---

## 2. Tech Stack

- **Framework:** Next.js 14+ (App Router) with **TypeScript**
- **Styling:** Tailwind CSS
- **UI components:** shadcn/ui (Button, Input, Select, Dialog, Sheet, Table, Badge, Tabs, Toast/Sonner, Card, Slider)
- **Icons:** lucide-react
- **Forms & validation:** react-hook-form + zod
- **State/data:** a small data layer using **localStorage**, seeded from a JSON file on first load (details in §3)
- **Image carousel:** embla-carousel-react (shadcn Carousel)
- **Image handling in admin:** compress uploads in the browser with a canvas (max width 1200px, JPEG ~0.7 quality) before saving as base64, so localStorage doesn't fill up. Also allow pasting an image URL.
- **Deployment target:** Vercel (must build with `npm run build` with zero errors and zero TypeScript errors)
- **No paid services, no API keys, no database setup needed** for this demo.

---

## 3. Data Layer (important)

Create `src/lib/store.ts` as the **only** place that reads/writes data. Every page and component must go through it. This makes it easy to swap localStorage for Supabase later without touching the UI.

Functions needed:
- `getCars()`, `getCarById(id)`, `getCarBySlug(slug)`, `addCar(car)`, `updateCar(id, data)`, `deleteCar(id)`
- `getEnquiries()`, `addEnquiry(enquiry)`, `updateEnquiryStatus(id, status)`, `deleteEnquiry(id)`
- `getSettings()`, `updateSettings(data)`
- `resetDemoData()`: restores the original seed data (used by a button in admin)

On first load, if localStorage is empty, load seed data from `src/data/seed-cars.json`. Handle SSR safely: localStorage only exists in the browser, so read it inside client components or `useEffect`, and show loading skeletons meanwhile.

### Car data model
```ts
type Car = {
  id: string;
  slug: string;              // e.g. "2019-hyundai-creta-sx-diesel"
  brand: string;             // Maruti Suzuki, Hyundai, Honda, Tata, Mahindra, Toyota, Kia, etc.
  model: string;             // Creta
  variant: string;           // SX 1.6 Diesel
  year: number;
  price: number;             // in rupees, e.g. 1150000
  kmDriven: number;
  fuel: "Petrol" | "Diesel" | "CNG" | "Electric" | "Hybrid";
  transmission: "Manual" | "Automatic";
  bodyType: "Hatchback" | "Sedan" | "SUV" | "MUV" | "Luxury";
  owners: number;            // 1st, 2nd, 3rd owner
  color: string;
  registration: string;      // e.g. "MH-12"
  insurance: string;         // e.g. "Comprehensive, valid till Mar 2027"
  images: string[];          // first image is the cover
  features: string[];        // e.g. ["Sunroof", "Reverse Camera", "Touchscreen"]
  description: string;
  status: "Available" | "Booked" | "Sold";
  featured: boolean;
  createdAt: string;
};
```

### Enquiry data model
```ts
type Enquiry = {
  id: string;
  type: "Car Enquiry" | "Sell My Car" | "General Contact" | "Test Drive";
  name: string;
  phone: string;
  message?: string;
  carId?: string;            // for car enquiries / test drives
  sellCarDetails?: { brand: string; model: string; year: number; kmDriven: number; expectedPrice?: number };
  preferredDate?: string;    // for test drives
  status: "New" | "Contacted" | "Closed";
  createdAt: string;
};
```

### Seed data
Create **12 realistic used cars** that are common in Pune's used market, with realistic prices for 2026, for example: Maruti Swift, Maruti Baleno, Hyundai i20, Hyundai Creta, Honda City, Kia Seltos, Tata Nexon, Mahindra XUV700, Mahindra Scorpio-N, Toyota Innova Crysta, Toyota Fortuner, plus one luxury car (e.g. Mercedes-Benz C-Class or BMW 3 Series). Mix fuel types, transmissions, years (2016–2023), and owners. Mark 4 cars as `featured`, 1 as `Booked`, 1 as `Sold`. Use 3–4 good-quality royalty-free car photos per car (Unsplash image URLs are fine). Add 3 sample enquiries so the admin dashboard isn't empty.

---

## 4. Utilities

- **Indian price formatting:** `formatPrice(1150000)` → `₹11.50 Lakh`; under 1 lakh show `₹85,000`; 1 crore and above show `₹1.25 Crore`.
- **KM formatting:** `45,000 km` (Indian comma grouping).
- **WhatsApp link builder:** `https://wa.me/918412088327?text=...` with a pre-filled, URL-encoded message.
- **Call link:** `tel:+918412088327`.
- **Slug generator** from year + brand + model + variant.

---

## 5. Public Website: Pages & Sections

Keep it **simple and user-friendly**. The typical visitor is on a phone, browsing cars, and wants to call or WhatsApp quickly. Every car card and car page must have a one-tap way to contact the dealer.

### 5.1 Global elements (on every public page)

**Header / Navbar (sticky)**
- Logo / business name on the left (text logo is fine for the demo)
- Nav links: Home, Buy Cars, Sell Your Car, About, Contact
- Right side: "Call Now" button (tel link)
- Mobile: hamburger menu opening a side sheet with the same links plus Call and WhatsApp buttons

**Floating WhatsApp button** (bottom-right, all public pages): opens WhatsApp with "Hi, I found you on your website and want to know about your cars."

**Mobile sticky bottom bar** on the car detail page only: two equal buttons, "Call" and "WhatsApp".

**Footer**
- Business name + one-line description
- Quick links (same as nav)
- Popular brands links (each opens Buy Cars pre-filtered by that brand)
- Contact block: address, phone, "Get Directions" link
- Small OLX link: "Also find us on OLX"
- Copyright line + a small "Admin" link to `/admin/login`

---

### 5.2 Home Page (`/`)

Build these sections in this order:

1. **Hero**
   - Headline, for example: "Quality Pre-Owned Cars in Pune Camp"
   - Sub-headline: "Inspected cars, honest prices, and hassle-free paperwork. Visit our showroom or browse from home."
   - **Quick search box** with 3 fields: Brand (dropdown), Budget (dropdown: Under ₹3L, ₹3–5L, ₹5–8L, ₹8–12L, ₹12–20L, ₹20L+), Body Type (dropdown), plus a "Search Cars" button that goes to `/cars` with those filters applied in the URL query.
   - Two secondary buttons: "Browse All Cars" and "WhatsApp Us"
   - Hero car image on the side/background

2. **Trust strip** (4 small stat/badge items in a row, 2×2 on mobile)
   - e.g. "Quality Checked Cars", "Easy Loan Assistance", "RC Transfer Support", "Fair Price Valuation"
   - Use generic claims only. Do not invent numbers like "5000+ happy customers".

3. **Featured Cars**
   - Title: "Featured Cars"
   - Grid of cars where `featured === true` and status is not Sold (horizontal scroll carousel on mobile)
   - "View All Cars" button

4. **Browse by Budget**
   - 5 clickable tiles (Under ₹3L … ₹20L+), each linking to `/cars?budget=...`

5. **Browse by Body Type**
   - Tiles with icon/image: Hatchback, Sedan, SUV, MUV, Luxury → link to filtered `/cars`

6. **Browse by Brand**
   - Row of brand tiles (brand name, logo optional) for brands that exist in inventory → filtered `/cars`

7. **Why Choose Us** (4–6 cards with icon + title + 1 sentence)
   - Inspected cars, transparent pricing, loan/finance help, paperwork & RC transfer help, exchange your old car, located in the heart of Pune Camp

8. **How It Works** (3 numbered steps)
   - 1. Browse cars online → 2. Visit & test drive → 3. Drive home with complete paperwork

9. **Sell Your Car banner**
   - Short pitch: "Want to sell your car? Get a fair price quickly." → button to `/sell`

10. **Testimonials**
    - 3 short testimonial cards. **These are placeholders:** add a code comment `// PLACEHOLDER — replace with real customer reviews before launch` and list this in the README. Keep names generic (first name + area).

11. **Visit Our Showroom**
    - Left: address, phone, opening hours (placeholder: "Mon–Sat 10 AM – 8 PM, Sun by appointment", editable in Settings), "Get Directions" button (Google Maps link), "Call" and "WhatsApp" buttons
    - Right: embedded Google Map iframe using the coordinates (`https://maps.google.com/maps?q=18.51219940185547,73.8812255859375&z=17&output=embed`)

12. **Final CTA strip**
    - "Found a car you like? Talk to us now." + Call + WhatsApp buttons

---

### 5.3 Buy Cars / Inventory Page (`/cars`)

- **Page title** + count: "Showing 10 cars"
- **Filters** (left sidebar on desktop, "Filters" button opening a bottom sheet on mobile):
  - Search by text (brand/model)
  - Brand (multi-select checkboxes)
  - Budget (price range slider, min–max)
  - Body type
  - Fuel type
  - Transmission
  - Year (min year)
  - KM driven (max)
  - Owners (1st owner only toggle)
  - "Show sold cars" toggle (off by default)
  - "Clear all filters" button
- **Sort dropdown:** Newest listed, Price low→high, Price high→low, KM low→high, Year newest
- Filters and sort must **sync to the URL query string** so filtered links can be shared and the home page quick search works.
- **Active filter chips** above the grid, each removable with an ✕.
- **Car grid:** 1 column mobile, 2 tablet, 3 desktop.
- **Empty state:** "No cars match your filters" + "Clear filters" button + "Tell us what you're looking for" WhatsApp button.

#### Car Card (reusable component)
- Cover image (16:10), with a status badge if Booked/Sold (Sold cards look greyed out)
- "Featured" badge if featured
- Title: `2019 Hyundai Creta`
- Variant line: `SX 1.6 Diesel`
- Spec chips row: Year • KM • Fuel • Transmission • Owner (e.g. "1st Owner")
- Price prominent: `₹11.50 Lakh`
- Two buttons: "View Details" (to detail page) and a WhatsApp icon button (pre-filled: "Hi, I'm interested in the 2019 Hyundai Creta SX 1.6 Diesel listed at ₹11.50 Lakh. Is it available?")
- Whole card clickable to the detail page

---

### 5.4 Car Detail Page (`/cars/[slug]`)

1. **Breadcrumb:** Home > Buy Cars > 2019 Hyundai Creta
2. **Image gallery:** large main image with swipe on mobile, thumbnails below, click to open a fullscreen lightbox. Show image counter "1/4".
3. **Title block:** Year + Brand + Model, variant, status badge, price (large), and a note "Price negotiable at showroom"
4. **Primary actions (right column on desktop):**
   - "Call Now"
   - "WhatsApp Enquiry" (pre-filled with this car's details)
   - "Book a Test Drive" → opens a dialog form (name, phone, preferred date) → saves as a "Test Drive" enquiry → success toast
   - "Get Directions"
5. **Key specs grid** (icon + label + value): Year, KM Driven, Fuel, Transmission, Body Type, Owners, Color, Registration (RTO), Insurance
6. **Features list:** checkmark list from `features`
7. **Description** paragraph
8. **EMI Calculator** (simple, client-side): loan amount (default 80% of price), interest rate (default 10%), tenure (1–7 years slider) → shows monthly EMI. Add a small note: "Indicative only. Final EMI depends on the lender."
9. **Enquiry form:** name, phone (10-digit Indian validation), message (pre-filled "I'm interested in this car") → saves as "Car Enquiry" with `carId` → success toast "Thanks! We'll call you shortly."
10. **Similar cars:** up to 4 cars with the same body type or a price within ±25%, excluding this one and sold cars
11. If the car is **Sold**, show a clear banner at the top: "This car has been sold" + "View similar cars" button
12. Mobile sticky bottom bar with Call + WhatsApp
13. If the slug isn't found → a friendly 404 with a "Browse cars" button

---

### 5.5 Sell Your Car Page (`/sell`)

- Short hero: "Sell Your Car at the Right Price"
- 3 benefit points: quick valuation, instant payment, free RC transfer help
- **Form:** name, phone, brand, model, year, KM driven, expected price (optional), city/area, message (optional), and a note "Our team will call you to inspect the car"
- On submit → saves as a "Sell My Car" enquiry → success screen with a WhatsApp button "Send car photos on WhatsApp"

---

### 5.6 About Page (`/about`)

- Short story about the dealership (2 short placeholder paragraphs, marked with a `// PLACEHOLDER` comment)
- What we offer (buy, sell, exchange, finance help, paperwork)
- Showroom photo placeholder
- Reuse the "Visit Our Showroom" section

---

### 5.7 Contact Page (`/contact`)

- Contact cards: Phone, WhatsApp, Address, Opening Hours
- General contact form (name, phone, message) → saves as "General Contact" enquiry
- Large embedded Google Map
- "Get Directions" button

---

## 6. Admin Panel (`/admin`)

Simple, clean, and usable by a non-technical shop owner on a phone. Large buttons, clear labels, no jargon.

### 6.1 Login (`/admin/login`)
- Single password field (demo password: `admin123`, stored in a constant and shown in the README)
- Store the session in localStorage; redirect to `/admin` on success
- All `/admin/*` routes redirect to login if not logged in
- Show a small note on the login page: "Demo login — password: admin123" (so the client can try it during the pitch)

### 6.2 Admin layout
- Sidebar on desktop / bottom tab bar or hamburger on mobile with: Dashboard, Cars, Enquiries, Settings, "View Website" (opens the public site in a new tab), Logout
- A thin banner at the top: "Demo Mode — changes are saved in this browser only" with a "Reset demo data" button (confirm dialog first)

### 6.3 Dashboard (`/admin`)
- Stat cards: Total cars, Available, Booked, Sold, New enquiries
- "Add New Car" big button
- Recent enquiries (last 5) with status badges and a "View all" link
- Recently added cars (last 5)

### 6.4 Cars management (`/admin/cars`)
- Search box + status filter tabs (All / Available / Booked / Sold)
- **Desktop:** table with thumbnail, title, year, price, KM, status, featured toggle, actions
- **Mobile:** stacked cards instead of a table
- Actions per car: **Edit**, **Delete** (confirm dialog: "Delete 2019 Hyundai Creta? This cannot be undone."), quick **status change** dropdown (Available/Booked/Sold), **Featured** on/off switch, "View on site" link
- "Add New Car" button

### 6.5 Add / Edit Car form (`/admin/cars/new` and `/admin/cars/[id]/edit`)
Same form for both, grouped into clear sections:
1. **Basic info:** brand (select with an "Other" free-text option), model, variant, year, body type
2. **Price & usage:** price (₹, with a live preview like "₹11.50 Lakh" under the field), KM driven, owners
3. **Specs:** fuel, transmission, color, registration (RTO), insurance
4. **Photos:** upload multiple images (compressed in browser) and/or paste image URLs; show thumbnails; reorder with up/down buttons; delete a photo; the first photo is marked "Cover"
5. **Features:** checkbox list of common features (AC, Power Steering, Power Windows, ABS, Airbags, Touchscreen, Android Auto/Apple CarPlay, Reverse Camera, Parking Sensors, Sunroof, Alloy Wheels, Cruise Control, Keyless Entry, Push Start, Automatic Climate Control) + "add custom feature" input
6. **Description:** textarea
7. **Visibility:** status select + featured switch

- Validation with zod: required fields marked with *, friendly error messages, price/km/year must be sensible numbers
- Auto-generate the slug on save
- Buttons: "Save Car" and "Cancel"; on save → toast "Car saved" → back to the cars list
- Warn if leaving with unsaved changes

### 6.6 Enquiries (`/admin/enquiries`)
- Filter tabs by type (All / Car Enquiry / Test Drive / Sell My Car / General Contact) and status
- Each row/card: name, phone, type, linked car title (clickable), message, date, status
- Actions: **Call** (tel link), **WhatsApp** (opens chat with that customer's number), change status (New → Contacted → Closed), Delete (with confirm)
- New enquiries highlighted

### 6.7 Settings (`/admin/settings`)
- Edit business name, phone, WhatsApp number, address, opening hours, Google Maps link, OLX link
- Changes reflect immediately on the public site (because everything reads from the store)

---

## 7. General Requirements

- **Mobile-first and fully responsive** (test at 360px, 768px, 1280px widths)
- **Fast:** use `next/image` where possible (configure `remotePatterns` for Unsplash), lazy-load images, show skeleton loaders while localStorage data loads
- **Accessibility:** proper labels on all form fields, alt text on images, keyboard-usable dialogs, good contrast (per DESIGN.md)
- **SEO basics:** page titles and meta descriptions per page (e.g. "Used Cars in Pune Camp | Chowdhary Trading Company"), Open Graph tags, and `AutoDealer` JSON-LD schema with the address and phone on the home page
- **Toasts** for every save, delete, and form submission
- **Confirm dialogs** before every delete or reset
- **Phone validation:** 10-digit Indian mobile numbers (allow an optional +91)
- **No lorem ipsum anywhere.** Write realistic, short, simple English copy for a Pune used-car dealer.
- **Clean code:** reusable components (CarCard, CarGrid, FilterPanel, ContactButtons, SectionHeading, EnquiryForm, CarForm), no duplicated logic, everything typed

---

## 8. Suggested Folder Structure

```
src/
  app/
    page.tsx                     # Home
    cars/page.tsx                # Inventory
    cars/[slug]/page.tsx         # Car detail
    sell/page.tsx
    about/page.tsx
    contact/page.tsx
    admin/login/page.tsx
    admin/layout.tsx             # auth guard + admin shell
    admin/page.tsx               # Dashboard
    admin/cars/page.tsx
    admin/cars/new/page.tsx
    admin/cars/[id]/edit/page.tsx
    admin/enquiries/page.tsx
    admin/settings/page.tsx
    not-found.tsx
  components/
    layout/  (Header, Footer, MobileNav, FloatingWhatsApp, StickyContactBar)
    home/    (Hero, QuickSearch, TrustStrip, FeaturedCars, BrowseByBudget, BrowseByBodyType, BrowseByBrand, WhyChooseUs, HowItWorks, SellBanner, Testimonials, ShowroomSection, FinalCTA)
    cars/    (CarCard, CarGrid, FilterPanel, SortSelect, ActiveFilterChips, CarGallery, SpecsGrid, EmiCalculator, SimilarCars)
    forms/   (EnquiryForm, TestDriveDialog, SellCarForm, ContactForm)
    admin/   (AdminShell, StatCard, CarsTable, CarForm, ImageUploader, EnquiriesList, ConfirmDialog)
    ui/      (shadcn components)
  config/business.ts
  data/seed-cars.json
  lib/store.ts
  lib/format.ts
  lib/whatsapp.ts
  lib/validation.ts
  types/index.ts
```

---

## 9. Build Order

1. Set up the project, Tailwind, shadcn/ui, and apply DESIGN.md tokens
2. Types, config, seed data, store, and utilities
3. Global layout (header, footer, floating WhatsApp)
4. Home page sections
5. Inventory page with filters/sort/URL sync
6. Car detail page
7. Sell, About, and Contact pages
8. Admin login + layout + dashboard
9. Admin cars list + add/edit form + image uploader
10. Admin enquiries + settings
11. Responsive pass, SEO, final `npm run build` check

---

## 10. README.md

Include:
- How to run locally (`npm install`, `npm run dev`)
- How to deploy to Vercel
- The demo admin password
- A clear note that this is **demo mode** (data saved in the browser only) and that the production version will connect `src/lib/store.ts` to a real database (e.g. Supabase) with proper authentication and image storage
- A **"Before going live" checklist:** replace placeholder testimonials and About text with real content, replace stock photos with real car photos, set up real admin login, connect a database, add a real logo, confirm opening hours

---

## 11. Definition of Done

- `npm run build` passes with no errors or warnings that break the build
- Every page works on mobile and desktop
- Adding, editing, deleting, featuring, and changing the status of a car in admin instantly reflects on the public site
- All forms save enquiries that appear in the admin Enquiries page
- Every Call/WhatsApp button opens the correct number with the correct pre-filled message
- "Reset demo data" restores the original 12 cars
