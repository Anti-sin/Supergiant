# Application Routes — Supergiant Power Corporation

- **Router:** `react-router-dom` (`BrowserRouter` in `src/main.jsx`)
- **Localization:** English (`/`) is the default; Hindi (`/hi`) mirrors every route with a `/hi` prefix.

## Route Table

| English Route | Hindi Route | Component | `pageKey` Prop | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `/hi` | `HomePage` | — | Main landing page |
| `/about` | `/hi/about` | `InnerPage` | `about` | About Supergiant Power Corporation & workflow |
| `/solar-distribution` | `/hi/solar-distribution` | `InnerPage` | `solar-distribution` | Solar panels, inverters, mounting structures & rooftop kits |
| `/solar-asset-management` | `/hi/solar-asset-management` | `InnerPage` | `solar-asset-management` | O&M, monitoring, preventive maintenance & fault response |
| `/battery-energy-storage` | `/hi/battery-energy-storage` | `InnerPage` | `battery-energy-storage` | Battery Energy Storage Systems (BESS) |
| `/solar-epc` | `/hi/solar-epc` | `InnerPage` | `solar-epc` | Turnkey rooftop & ground-mounted solar EPC |
| `/contact` | `/hi/contact` | `InnerPage` | `contact` | Enquiry form (shared `formData` / `isSent` state across `en`/`hi`) |
| `/privacy` | `/hi/privacy` | `InnerPage` | `privacy` | Privacy policy |
| `*` | `*` | `InnerPage` | `not-found` | 404 Not Found fallback |

## Query Parameters & Hash Anchors

- **Contact Pre-fill (`/contact` & `/hi/contact`):**
  - `?service=<value>` — Pre-selects the requirement category (`Solar Distribution`, `O&M & Asset Management`, `BESS`, `Solar EPC`, `Power Trading`, `General enquiry`).
  - `?category=<value>` — Captures the specific product/service sub-category from solution subpage CTAs.
- **Home Page Hash Anchors:**
  - `/#solutions` (and `/hi#solutions`) — Scrolls to the Our Solutions section.
  - `/#power-trading` (and `/hi#power-trading`) — Scrolls to the Power Trading section.
- **Subpage Scope Index Anchors:**
  - `#item-01` through `#item-06` — Jumps to numbered items on solution subpages.
