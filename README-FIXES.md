# Jeddah Lil Tabreed — Redesigned Website (2026-12-29)

Complete redesign from scratch: **HTML + CSS + JavaScript** (no Java, no libraries, no CDN, no external fonts — fast on mobile). Owner Muhammad approved adding JavaScript and asked for an attractive design (2026-12-29). Everything important (content, call/WhatsApp links, service pages) also works with JavaScript off.

## Pages (10 SEO pages + 404)
- `index.html` — English home
- `ar.html` — Arabic home (RTL, full parity)
- English service pages: `split-ac-repair-jeddah.html`, `window-ac-repair-jeddah.html`, `washing-machine-repair-jeddah.html`, `refrigerator-repair-jeddah.html`
- Arabic service pages: same names with `-ar.html` (targeting صيانة مكيفات سبليت جدة / مكيف شباك / غسالات / ثلاجات)
- `404.html` — real 404 page (no redirect), both languages, call/WhatsApp
- `style.css` — single shared stylesheet · `script.js` — single shared script (defer)
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `CNAME`, `store-front-day-picture.jpg`, `storefrontnightversion.jpg`

## Design
Deep navy/teal with ice accents and gradient hero using the real storefront night photo; sticky header with both numbers; trust bar (15+ years · 2-month warranty · Sat–Thu 9:30 AM–11:30 PM, Fri 4:00–11:00 PM · same-day subject to availability); clean service cards with inline SVG icons (no emoji); hover lift, scroll-reveal animations (respect `prefers-reduced-motion`); floating WhatsApp pill with page bottom padding so it never covers content; large tap targets; visible focus states; AA contrast.

## JavaScript (progressive enhancement, `script.js`)
- WhatsApp booking form on every content page: name, Saudi mobile validation (normalizes to 05…/+966), appliance + service selects (pre-selected on service pages), district/problem → opens prefilled `wa.me/966567916694`. `<noscript>` WhatsApp fallback included.
- Mobile menu toggle with `aria-expanded`, closes on link tap / Escape (CSS checkbox fallback works without JS).
- Scroll-reveal animations, sticky-header shadow state, copy-number buttons in contact cards, current year, and an "Open now / Closed" badge based on Asia/Riyadh time (Sat–Thu 09:30–23:30, Fri 16:00–23:00, including Friday hours and next-opening label).

## Bugs / duplicates fixed
- Dead Google Maps short links removed everywhere; Maps buttons now use the owner's verified exact shop link (see Exact location below), so "Exact Shop Location — Get Directions" is accurate.
- No duplicate sections, forms, or images; each photo used once per page with matching alt text; stock/mismatched images gone.
- Both numbers — **0567916694** and **0542350845** (owner-confirmed, as on storefront banner) — tappable in top bar, header, hero, form, contact and footer on every page, `tel:+966…` format.
- **2-month warranty** shown in trust bar, services, form and footer (EN + AR). Scope (parts/labour) not invented.
- Grammar: "Repairing" → "Repair", "Freon" → "refrigerant"; unsubstantiated certified/genuine-parts claims removed.

## SEO fixes
- Unique title, meta description and H1 per page; canonical + reciprocal `hreflang` EN↔AR (+ x-default) on every page and in `sitemap.xml`.
- Dedicated service landing pages in English and Arabic with internal linking and breadcrumbs.
- Semantic HTML5 (header/nav/main/section/footer), descriptive alt text, lazy loading below the fold, width/height + aspect-ratio to avoid layout shift.
- Open Graph + Twitter cards; theme-color; SVG favicon.
- Structured data via microdata (no extra scripts): `HVACBusiness` (both telephones, openingHours + openingHoursSpecification (Sa–Th 09:30–23:30, Fr 16:00–23:00), areaServed Jeddah, PostalAddress, geo 21.5492615/39.2387401, hasMap exact link — no rating), `Service` + `BreadcrumbList` on service pages.
- `sitemap.xml` lists all 10 pages with hreflang alternates, lastmod 2026-12-29. `robots.txt` allows all and points to the sitemap.

## Upload steps (GitHub Pages)
1. Unzip `jeddahliltabreed-redesign.zip`.
2. In repo `Abdullahabid1820/jeddah-lil-tabreed`: **Add file → Upload files**, select **all files inside the zip** (not the zip, not a folder), commit. Existing files will be replaced; new service pages/`style.css`/`script.js` will be added.
3. **Settings → Pages**: confirm custom domain `jeddahliltabreed.com`, tick **Enforce HTTPS**.
4. Wait 1–2 minutes, test jeddahliltabreed.com + `/ar.html` + a service page + a made-up URL (404) on a phone; test the WhatsApp form.
5. Google Search Console: resubmit `https://jeddahliltabreed.com/sitemap.xml`, request indexing for home, Arabic home and service pages.

## Exact location (added 2026-12-29, owner-provided and verified live)
- Exact Google Maps link used on every page: https://maps.app.goo.gl/Est2ESs5hunzc8uF9 (clean form, tracking parameter removed).
- Listing verified as جدة للتبريد (AC repair service), listing phone 0567916694, second number 0542350845 visible on the sign photo.
- Address as shown on the listing: albassam, Muhammad bin Suleman, Al Waha district (الواحة), Jeddah 23325; plus code G6XQ+PF Al Waha, Jeddah; coordinates 21.5492615, 39.2387401.
- Site displays: "Muhammad Bin Suleman Al Bassam St, Al Waha District, Jeddah 23325" + plus code (EN) / "شارع محمد بن سليمان البسام، حي الواحة، جدة 23325" + plus code (AR), in contact + footer on all pages; homepage map embeds use the exact coordinates at zoom 16; schema PostalAddress/geo/hasMap added. Listing rating/reviews deliberately NOT added to the site or schema.
- **Hours confirmed by owner (2026-12-29):** Google listing hours are correct — Saturday–Thursday 9:30 AM–11:30 PM, Friday 4:00–11:00 PM (Asia/Riyadh). Site hours updated everywhere to match (pages, meta, schema, open-now JS).

## Still needs owner information (not invented)
1. Pricing: inspection/call-out fee, starting prices (cleaning, refrigerant, installation).
2. Warranty scope: parts vs labour, exclusions, claim process for the 2-month warranty.
3. Real Google reviews link if reviews are to be shown (rating not added).
4. Brands/models serviced and districts served (enables district pages).
5. Real workshop/technician/job photos to enrich service pages.
6. Whether after-hours emergency call-out exists.

Note: FAQ section omitted per owner request (2026-12-29).
