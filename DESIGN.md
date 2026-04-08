# Design Brief

## Direction

Search-first price comparison dashboard — fast, transparent product discovery with emerald lowest-price callouts, warm amber savings badges, and direct retailer comparison in a clean SaaS interface. Mobile-first responsive design optimized for quick browsing and informed purchasing.

## Tone

Bold minimalist with sharp typographic hierarchy, inspired by financial dashboards and SaaS tools (Linear, Vercel aesthetic) but purpose-built for instant price clarity and value discovery across Indian e-commerce platforms.

## Differentiation

Large hero search bar dominates homepage; lowest price highlighted with emerald primary and bold typography; savings percentage warm accent badges communicate value instantly; product cards left-bordered in emerald; direct "Buy on [Retailer]" links eliminate friction; login-only wishlist preserves open browsing.

## Color Palette

| Token         | OKLCH       | Role                              |
|---------------|-------------|-----------------------------------|
| background    | 0.99 0.005 260 | Crisp white, highest contrast     |
| foreground    | 0.16 0.015 260 | Deep charcoal text               |
| card          | 0.985 0.005 260 | Minimal lift from background     |
| primary       | 0.52 0.18 152 | Emerald—lowest price, primary CTA |
| accent        | 0.68 0.16 55 | Warm amber—savings, highlights   |
| muted         | 0.92 0.01 260 | Filter pills, subtle backgrounds |
| border        | 0.88 0.01 260 | Visible dividers, section clarity |

## Typography

- Display: Space Grotesk — tech-forward, modern search interface headers
- Body: DM Sans — clean legibility for product names, prices, retailer details
- Mono: JetBrains Mono — price values and comparison data
- Hero title: `text-5xl md:text-6xl font-bold tracking-tight` (homepage search)
- Section: `text-2xl md:text-3xl font-bold` (category, results header)
- Card label: `text-xs font-semibold uppercase tracking-wider`
- Body: `text-base` (product names, descriptions)

## Elevation & Depth

Minimal shadows (sm/md only); clarity via layered backgrounds (card > muted sections) and sharp 1px borders; product cards have crisp `border-l-4 border-primary` left accent for visual price rank.

## Structural Zones

| Zone      | Background           | Border              | Notes                           |
|-----------|----------------------|---------------------|---------------------------------|
| Header    | bg-background        | border-b            | Logo, search, auth button, wishlist icon |
| Hero      | bg-background        | —                   | Large centered search input, category pills below |
| Content   | bg-background        | —                   | Alternating bg-card / bg-muted/10 for rhythm |
| Product Card | bg-card            | border-l-4 border-primary | Left emerald stripe, image + name + price + "compare" CTA |
| Comparison | bg-secondary/5      | border-t            | Retailer rows with logo, price, availability, "Buy on X" link |
| Sidebar   | bg-background        | border-r            | Filter categories, price range, rating (optional MVP v2) |
| Footer    | bg-muted/30          | border-t            | Minimal trust badges, links |

## Spacing & Rhythm

Section gaps 3rem–4rem; card grouping 1.5rem–2rem (grid gap-4); micro-spacing 0.5rem–0.75rem (label-value pairs); Tailwind spacing scale 4–8 for hierarchy; mobile padding 1rem, desktop 2rem.

## Component Patterns

- **Search bar (hero)**: Large rounded-lg, emerald ring on focus, placeholder "Search product names...", button "Search" or icon-based
- **Product card**: Compact, left-bordered emerald stripe, thumbnail image + name + rating (stars) + price range (mono font) + retailer count badge in amber
- **Price badges**: Emerald for lowest, warm amber for savings %, grey for alternatives
- **Retailer comparison**: Minimal bordered rows, retailer logo (square 6px) + name + price (mono) + availability + "Buy on [X]" button in primary
- **Filter pills**: Rounded-full, hover highlight, toggle via accent color, category/rating/price range options
- **Auth**: "Login" button in header, rounded-lg primary color, links to Internet Identity
- **Wishlist**: Heart icon in header with count badge in red/accent, accessible only after login

## Motion

- Entrance: Results cards fade-in with 150ms stagger; fade-in and slide-up animations on load
- Hover: Product cards lift via `shadow-sm`; comparison rows lighten `bg-secondary/20 transition-smooth`; buttons darken via opacity
- Search: Instant re-render, no transition delay
- Decorative: None; motion serves UX clarity only

## Constraints

- No gradients on CTA buttons—solid emerald or warm amber, high contrast
- Emerald primary reserved for lowest price, primary actions, and left card accents only
- Card borders max 1px; left accent stripe on product cards exactly 4px emerald, non-negotiable
- Font scale strict: display/body/mono categories only; no intermediate weights
- Light theme default; dark mode toggle available but secondary
- Search bar must be most prominent element on homepage (hero scale)
- Login required for wishlist; browsing/comparing open to all users

## Signature Detail

Bold emerald left stripe on price-leading product cards creates instant visual hierarchy; warm amber savings badges signal value without shouting; together they make price comparison feel premium, trustworthy, and India-market-optimized. Large hero search bar removes friction and emphasizes search-first discovery.


