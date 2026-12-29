# Jeddah Lil Tabreed — website fixes (2026-12-29)

Static site fixes prepared from the 2026-12-29 audit. Design/branding kept; no pricing, reviews, brands, districts, street address, or certification claims were invented.

**Owner update (2026-12-29):** Muhammad confirmed both numbers are correct as shown on the storefront banner — **0567916694** and **0542350845** — and the warranty period is **2 months**. Both numbers are now shown prominently and tappably in the top bar, header, hero, contact section, and footer on both pages (WhatsApp for both numbers in the contact cards, labelled main/second; forms, service cards, and floating button keep the main WhatsApp number). The 2-month warranty ("2-Month Warranty" / "ضمان شهرين") is shown in the hero, services, about, forms/contact, and footer on both pages. Warranty scope (parts vs labour, exclusions) was not specified and is not claimed on the site — owner to confirm.

## What changed

### Critical — location
- Removed every dead `maps.app.goo.gl` short link from `index.html` and `ar.html`.
- All Maps buttons now open a working Google Maps search for the business name in Jeddah (`google.com/maps/search/?api=1&query=Jeddah+Lil+Tabreed+Jeddah+Saudi+Arabia`).
- Embedded map query changed from generic "Jeddah Saudi Arabia" to the business name.
- Removed all "Exact Pin" / "EXACT SHOP PIN" claims; buttons now say "Find Us on Google Maps" / "Workshop Location" (Arabic equivalents on `ar.html`).
- **Still needs owner info:** supply the exact Google Business Profile share link and full street/district address so buttons/embed can point to the exact shop and the address can be published.

### High — conversion
- Both numbers **0567916694** and **0542350845** (owner-confirmed correct, as on the storefront banner) shown prominently and tappably in the top bar, header, hero, contact section, and footer on both language pages; WhatsApp links for both numbers in the contact cards, labelled main/second.
- All call links changed to international format `tel:+966567916694`.
- The two WhatsApp forms are now consistent: same fields (name, mobile, appliance incl. "Multiple Appliances", service, details) and same service options (Repair, Maintenance / Cleaning, Installation, Refrigerant Refill, Uninstallation / Shifting). The hero form now asks for a phone number.
- Saudi mobile validation on both forms: `type=tel`, `inputmode=numeric`, `pattern`, inline error message, and the number is normalized to `+966…` in the WhatsApp message text.
- Every form input/select/textarea now has an associated `<label for="…">`.
- Floating WhatsApp button: smaller, moved to the corner with safe spacing, always-visible "WhatsApp Us" label, page bottom padding so it does not cover footer/form content, visible focus ring, respects `prefers-reduced-motion`.

### Medium — content, SEO, accessibility, technical
- `ar.html` expanded to full parity with English: all four services (split AC, window AC, washing machine, refrigerator/freezer), quick-request form + contact form with validation, contact/hours/both phone numbers, map, footer, floating WhatsApp, RTL layout.
- `hreflang` alternates (en / ar / x-default) and canonical URLs on both pages; also in `sitemap.xml`.
- Duplicate/mismatched images removed: blueprint image (was used 3×) and clothing-store split image (2×) and commercial-fridge image removed from service cards (cards now use a brand-gradient header); misleading gallery cards removed, keeping the one correctly-labelled split-AC indoor image. Each remaining image is used once per page and alt text matches the image. Image `onerror` fallbacks (a source of duplicates) removed.
- Grammar/claims: "Repairing" → "Repair", "Freon gas" → "refrigerant", "emergency midnight" → "late-evening" (hours end at midnight), removed unsubstantiated "certified technicians / all major brands / genuine spare parts" wording.
- Mobile menu button: `aria-expanded`, `aria-controls`, label toggles Open/Close menu.
- Decorative emoji icons marked `aria-hidden="true"`.
- Meta description refreshed; Open Graph + Twitter card tags added; `favicon.svg` (cooling/snowflake mark) created and linked.
- LocalBusiness structured data (`HVACBusiness` JSON-LD) added with verified facts only: name, URL, telephones +966567916694 and +966542350845, areaServed Jeddah, opening hours 10:00–24:00 daily. No address/geo/rating added (not verified).
- **2-month warranty** (owner-confirmed) published on both pages: hero badge, services intro, about trust points, near both forms/contact, and footer. No parts-vs-labour terms or exclusions claimed.
- `sitemap.xml`: added `ar.html`, `lastmod` 2026-12-29, hreflang alternates.
- `404.html` is now a real 404 page (no redirect) with links home, Arabic version, call, and WhatsApp.
- Fixed unclosed markup in the "Our Shop in Jeddah" section.
- `robots.txt` and `CNAME` unchanged in content.

## Still needs owner information (not invented)
1. Exact Google Business Profile share link + full street address/district (+ postal/short address) — to finalize Maps buttons, embed, published address, and schema `address`/`geo`.
2. Pricing: call-out/inspection fee, starting prices for cleaning, refrigerant refill, installation — and whether inspection is waived with repair.
3. Warranty scope: the 2-month period is published; confirm what it covers (parts vs labour, exclusions, how a claim works) so terms can be stated precisely.
4. Real Google reviews/rating link if you want reviews shown (never fabricate ratings/schema).
5. Brands/models serviced and districts served (for service-area content and future district/service pages).
6. Any certification details if "certified" wording is to return.
7. Real workshop/technician/job photos to replace remaining stock images and fill the imageless service cards.
8. Whether after-midnight emergency call-out exists (and its fee), or hours copy stays 10:00 AM–12:00 AM.

## Deploy steps (GitHub Pages)
1. Back up the current repo (or note the current commit) before replacing files.
2. Replace the repo root files with the contents of this folder: `index.html`, `ar.html`, `404.html`, `robots.txt`, `sitemap.xml`, `CNAME`, `favicon.svg`, `store-front-day-picture.jpg`, `storefrontnightversion.jpg` (`FIXES.md` is documentation; harmless to include or omit).
3. Commit and push to the branch GitHub Pages publishes from (usually `main`, root `/`).
4. In the repo: **Settings → Pages** — confirm the custom domain `jeddahliltabreed.com`, then tick **Enforce HTTPS**. This is required because `http://` did not redirect to HTTPS in the audit; Enforce HTTPS makes GitHub Pages redirect HTTP → HTTPS.
5. Wait for the Pages build to finish, then test live: homepage, `/ar.html`, a made-up URL (should show the 404 page, not redirect), Maps buttons, call/WhatsApp links, and both forms on a phone.
6. In Google Search Console: resubmit `https://jeddahliltabreed.com/sitemap.xml` and request indexing for `/` and `/ar.html`.
