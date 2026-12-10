# Supergiant Power Corporation — Site Audit Report

**Audit Date:** 10 December 2026  
**Branch:** `client-updates`  
**Standard:** SPC Brand Standard v1.0 & Website Content Diary (`supergiantpower.com`)  
**Build Verification:** `npm run build` passed (`0` errors)

---

## 1. Navbar & Footer Audit

### Global Header (`src/components/Header.jsx`)
- **DOM Order (Left-to-Right):**
  1. `<BrandLogo variant="light" />` linking to `/` (or `/hi`)
  2. `About` (`/about` or `/hi/about`)
  3. `Solutions ▾` dropdown (`Solar Distribution` → `/solar-distribution`, `O&M & Asset Management` → `/solar-asset-management`, `Battery Energy Storage` → `/battery-energy-storage`, `Solar EPC & Turnkey` → `/solar-epc`)
  4. `Contact` (`/contact` or `/hi/contact`)
  5. `EN | हिन्दी` single language switcher (preserves current path, query parameters such as `?service=...`, and hash)
  6. `Send an enquiry` (`पूछताछ भेजें`) CTA button (`#202020` fill, `#FFFFFF` text) linking to `/contact`
- **Background / Text Hex:** `#F6F4EF` (`--bg-paper`) with `1px solid #DEDCD6` bottom border; `#202020` (`--text-ink`) text.
- **Logo Variant:** Inline `<BrandLogo variant="light" />` SVG (`viewBox="0 0 506 477"`, `#202020` upper bolt + `#8D7243` lower bolt) ready to swap for `SPC_Primary_Color_Transparent.png` once supplied.
- **Accessibility & Mobile (`< 768px`):** `1200px` max-width container, `44px` minimum tap targets, `180ms` hover close delay + `:focus` / `Escape` / outside-click handling, and full-width collapsible mobile drawer positioned below the `72px` header bar.

### Global Footer (`src/components/Footer.jsx`)
- **Background / Text Hex:** `#202020` (`--text-ink`) with `1px solid #DEDCD6` top divider; `#FFFFFF` text.
- **Logo Variant:** `<BrandLogo variant="dark" />` (`#FFFFFF` upper bolt + `#8D7243` lower bolt), ready to swap for `SPC_Primary_White_Transparent.png`.
- **Brand Attribution:** `Supergiant Power Corporation Private Limited` and `Part of Supergiant Group`.
- **Navigation Links (Exact Order):**
  1. Solar Distribution (`/solar-distribution`)
  2. O&M & Asset Management (`/solar-asset-management`)
  3. Battery Energy Storage (`/battery-energy-storage`)
  4. Solar EPC & Turnkey (`/solar-epc`)
  5. About (`/about`)
  6. Contact (`/contact`)
  7. Privacy Policy (`/privacy`)
- **Enquiries & Direct Contact:** Clean `Send an enquiry →` link to `/contact` (zero fabricated phone numbers, emails, or office addresses).

---

## 2. Global Color & Typography Inventory (`index.html` & `src/styles.css`)

- **Color Tokens (`:root`):**
  - `--bg-paper`: `#F6F4EF` (Warm Paper — main page background)
  - `--text-ink`: `#202020` (Core Ink — headlines, body copy, primary buttons, dark footer)
  - `--accent-gold`: `#8D7243` (Signature Gold — emblem accent, `1px–2px` rules, index numbers; never used for body text)
  - `--text-secondary`: `#626262` (Secondary Grey — captions, metadata)
  - `--border-line`: `#DEDCD6` (Line Grey — dividers, sharp `0px` card borders)
  - `--white`: `#FFFFFF`
  - **Card Surface & Recessed Inputs:** `#F2EFE9` card surface, `#EAE7DF` hover & recessed input/badge fill, `#EFECE6` form inputs & scope index.
  - **Gradients:** Only the hero photo dark overlay (`linear-gradient(105deg, rgba(32,32,32,0.9) 0%, rgba(32,32,32,0.72) 55%, rgba(32,32,32,0.56) 100%)`). Zero metallic gold gradients.
- **Typography:**
  - **Headings:** `Sora` (`600, 700`), sentence case (`H1: 36–42px`, `H2: 24–28px`, `H3: 18–22px`).
  - **Body & UI:** `Inter` (`400, 500, 600`) (`16/25px` body, `12/18px` captions).
  - **Hindi (`lang="hi"`):** `Noto Sans Devanagari` (`400, 500, 600, 700`, `line-height: 1.6`), with dynamic `<title>`, `<meta name="description">`, and reciprocal `hreflang="en"` / `hreflang="hi"` tags in `src/main.jsx`.

---

## 3. Page-by-Page Breakdown (All 8 Routes + `/hi/*`)

| Route | Layout & Sections | Card Style & CTA | Images & Captions |
|---|---|---|---|
| `/` (`/hi`) | 1. Hero (`Powering what’s next.`)<br>2. Our solutions (`#solutions`, 2×2 grid)<br>3. Support across the life of your solar asset (scroll-linked 3-node timeline)<br>4. Power trading (`#power-trading`, compact band)<br>5. Let’s discuss your requirement | `#F2EFE9` surface, `1px solid #DEDCD6`, `0px` corners, `48px×48px` `#EAE7DF` square icon badges, arrow-free `scaleX(0→1)` `#8D7243` underline CTA | `/execution/panels.jpg` (static hero background with `#202020` overlay) |
| `/about` (`/hi/about`) | 2-column intro (60/40) + `How we work` 3-step grid (`01–03`) + `Contact SPC →` | `#EAE7DF` image frame, `1px solid #DEDCD6` | `/execution/substation.jpg` (`loading="lazy"`, caption: *"Representative solar infrastructure context."*) |
| `/solar-distribution` (`/hi/solar-distribution`) | Breadcrumb + 2-col hero w/ Scope overview + 2×2 category grid + `Tell us what you need` | `#F2EFE9` non-clickable cards, `#EAE7DF` `Include:` strip, button-only `Request quote` CTA (`/contact?service=Solar%20Distribution&category=...`) | None |
| `/solar-asset-management` (`/hi/solar-asset-management`) | Breadcrumb + 2-col hero w/ Scope overview + 3×2 grid (6 services incl. `Module cleaning`) + closing band | `#F2EFE9` non-clickable cards, button-only `Enquire about service` CTA (`/contact?service=O%26M%20%26%20Asset%20Management&category=...`) | None |
| `/battery-energy-storage` (`/hi/battery-energy-storage`) | Breadcrumb + 2-col hero + 2×2 `Where storage can help` + `What we can discuss` + closing band | `#F2EFE9` non-clickable cards, button-only `Discuss application` CTA (`/contact?service=BESS&category=...`) | None |
| `/solar-epc` (`/hi/solar-epc`) | Breadcrumb + 2-col hero + 2 application panels (`Rooftop solar`, `Ground-mounted solar`) + 6-stage EPC sequence + closing band | `#F2EFE9` panels, button-only `Discuss project` CTA (`/contact?service=Solar%20EPC&category=...`), cross-links to Distribution & Asset Services | `/execution/panels.jpg` & `/execution/substation.jpg` (`loading="lazy"`, labeled *"Representative imagery"*) |
| `/contact` (`/hi/contact`) | 2-column architectural enquiry desk (40/60) on `#F6F4EF` | `01–06` border-connected requirement grid, `#EFECE6` inputs, conditional `MW`/`MWh` fields for BESS, dynamic prompt, `10 MB` attachment dropzone, Privacy Policy link | None |
| `/privacy` (`/hi/privacy`) | Header + policy summary | Clean editorial layout | None |
| `*` (404) | Centered `.spc-page` 404 view | `Return to home →` (`.spc-cta-btn`) | None |

---

## 4. Discrepancies Fixed vs. Items Requiring Client Assets

### Fixed in Codebase (`client-updates`)
- Replaced all unapproved numbers, stats, and third-party names from the initial draft with exact Content Diary copy.
- Replaced slanted parallelogram icon badges with straight `48px × 48px` `#EAE7DF` squares.
- Replaced all card CTAs with arrow-free `scaleX(0→1)` `#8D7243` underline micro-interactions.
- Unified all cards to `#F2EFE9` / `#EAE7DF` with `1px solid #DEDCD6` borders and `0px` corners.
- Added `ScrollManager`, dynamic SEO `<title>` / `<meta name="description">`, reciprocal `hreflang`, `404` route, and `loading="lazy"` on below-the-fold images.

### Items Waiting on Client Assets / Approvals
- **Official Logo PNGs:** Drop `SPC_Primary_Color_Transparent.png` and `SPC_Primary_White_Transparent.png` into `public/brand/` to swap in place of `<BrandLogo />` SVG.
- **Commercial Contact Details:** Official business phone, email, office address, and social URLs for the Footer and Contact page.
- **OEM & Project Proof:** Cleared SOFAR / INA Solar wording, territory permissions, and real SPC project photography to replace representative imagery.
- **Enquiry Endpoint:** Set `VITE_ENQUIRY_ENDPOINT` in production environment variables for live form submission.
