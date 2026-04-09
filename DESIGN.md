# Design Brief

## Direction

Premium search-first price comparison dashboard — fast, transparent product discovery with emerald lowest-price callouts, warm amber savings badges with gradient depth, and elevated card treatments creating visual hierarchy. Refined SaaS aesthetic with selective gradient accents and sophisticated hover states.

## Tone

Bold, premium minimalist — inspired by Stripe and Linear's visual craftsmanship. Sharp typographic hierarchy, intentional micro-interactions, selective gradients (not overload), refined shadows for depth. Every element earns its visual weight.

## Differentiation

Elevated product cards with refined shadows and hover scale effects; gradient accents on price badges and CTAs (emerald-to-amber) create visual sophistication; hero search section features subtle gradient backdrop (primary-to-accent); savings badges sport gradient borders for premium feel; retailer comparison rows lift on hover with left accent stripe; all micro-interactions orchestrated via smooth transitions — polish over motion overload.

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

Refined shadow hierarchy: `shadow-elevated` (0 8px 24px) on hover states, `shadow-accent` (primary-tinted) on price badges; product cards lift via `shadow-elevated` on hover with soft border-primary tint; gradient accents (subtle: `from-primary/5 to-accent/5`) on hero search section and filter backgrounds; 1–2px borders with intentional transparency for layered visual depth.

## Structural Zones

| Zone      | Background           | Border              | Treatment |
|-----------|----------------------|---------------------|----|
| Header    | bg-background        | border-b            | Crisp divider, auth gradient-button |
| Hero      | gradient-primary-subtle | border-primary/10  | Gradient-tinted backdrop, large search input |
| Content   | bg-background        | —                   | Alternating bg-card / bg-muted/10 with layered depth |
| Product Card | bg-card + shadow-elevated | border-l-4 border-primary | Hover lifts, border-primary/30 blend on hover |
| Savings Badge | gradient bg-accent/20 | border-accent/30   | Gradient fill, border, premium feel |
| Comparison | bg-secondary/5 hover-primary | border-t          | Retailer rows gain left-accent-stripe on hover |
| Filter Pills | bg-muted hover-primary | border-primary/30 | Active state: gradient-to-r from-primary |
| Wishlist Icon | accent color         | —                   | Smooth color transition on state change |

## Spacing & Rhythm

Section gaps 3rem–4rem; card grouping 1.5rem–2rem (grid gap-4); micro-spacing 0.5rem–0.75rem (label-value pairs); Tailwind spacing scale 4–8 for hierarchy; mobile padding 1rem, desktop 2rem.

## Component Patterns

- **Search bar (hero)**: Large rounded-lg on gradient backdrop, emerald ring on focus, gradient-to-r CTAs, placeholder "Search product names...", "Search" button gradient-from-primary
- **Product card**: Hover `shadow-elevated`, left-bordered emerald (4px), thumbnail + name + rating (stars) + price range (mono, bold) + retailer count badge in gradient amber
- **Price badges**: Emerald bold text on gradient fill `from-primary/20 to-primary/10` with `border-accent/30`; savings % in warm amber gradient
- **Retailer comparison**: Minimal bordered rows with `hover:border-l-2 border-l-primary/50` and `bg-secondary/20` on hover
- **Filter pills**: Rounded-full, hover `border-primary/30`, active state gradient `from-primary to-primary/80`
- **Auth**: Gradient button `from-primary to-primary/90` with `hover:shadow-elevated hover:scale-105`
- **Wishlist**: Heart icon with smooth color transition, count badge in accent red

## Motion

- Entrance: Results cards fade-in with 150ms stagger; hero search fades in on load
- Hover: Product cards lift via `shadow-elevated` on hover; auth buttons scale `hover:scale-105` for tactile feedback; comparison rows gain left-accent-stripe smoothly
- Search: Instant re-render with fade-in animation (no delay)
- Interactive: Wishlist heart morphs smoothly between empty/filled states; filter pills gradient-transition on active
- Decorative: Floating animation on accent highlights (optional, subtle) — `animate-float` 3s infinite on price highlights

## Constraints

- Gradient accents on emerald-to-amber axis only — no purple, pink, or rainbow blends
- Emerald primary reserved for lowest price, primary actions, left card accents, filter active states
- Warm amber accent for savings %, badges, highlights — never for primary CTAs
- Card left border exactly 4px emerald, non-negotiable signature detail
- Shadow hierarchy strict: `shadow-elevated` for hover lifts, `shadow-accent` for price emphasis; no glow effects
- Gradients on CTAs, badges, and backgrounds only — never on text (except `.price-highlight-accent` utility)
- Filter pills active state gradient `from-primary to-primary/80` for depth
- Hero search backdrop subtle gradient `from-primary/5 via-background to-accent/5` — premium but not aggressive
- Auth button hover: `scale-105` + `shadow-elevated` for microinteraction feedback
- Light theme default; dark mode inherits gradient logic via CSS variable swaps

## Signature Detail

Elevated product cards with `shadow-elevated` on hover; gradient-backed savings badges (`from-accent/20 to-accent/10 border-accent/30`) signal value with refinement; hero search on subtle gradient backdrop (`from-primary/5 to-accent/5`) anchors the search-first experience; auth button scales on hover for micro-interaction delight. Emerald-to-amber gradient accents throughout create a cohesive premium aesthetic — India-market-optimized price comparison that feels luxury SaaS.


