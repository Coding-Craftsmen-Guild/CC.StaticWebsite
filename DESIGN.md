# DESIGN.md — CC.StaticWebsite

Describes the visual system **as it exists in code**. Every value here is taken from source files.
The intent docs live in `guidelines/`; where they and this file disagree, this file describes what ships.

**Sources of truth**

| What | File |
|---|---|
| Tokens (`@theme`) and theme overrides | `apps/web/styles/theme.css` |
| Element typography (h1–h5, p, span, label, button, inputs) | `apps/web/styles/typography.css` |
| Tailwind entry, `@source` globs | `apps/web/styles/globals.css` |
| Fonts, `data-theme` on `<html>`, skip link, `viewport.themeColor` | `apps/web/app/layout.tsx` |
| Component library (`@repo/ui`) | `packages/ui/src/` (barrel: `index.ts`) |
| App-level section components | `apps/web/app/components/sections/` |

**Reference templates** (visual reference for all new UI):

1. **Home**: `apps/web/app/page.tsx`
2. **Guild content page**: `apps/web/app/guild/page.tsx` (same pattern: `guild/philosophy/page.tsx`, `guild/how-it-works/page.tsx`)

Stack: Next.js 16.5 (App Router), React 19.3, Tailwind CSS **4.3.5** via `@tailwindcss/postcss`, no `tailwind.config`.
`@import "tailwindcss"` is kept, so Tailwind's default palette, numeric spacing scale and breakpoints are also available. The project tokens below are what the templates use.

---

## 1. Themes

| Theme | How it is applied | Where |
|---|---|---|
| **Light** | Values in the `@theme {}` block; active when `data-theme` is anything other than `dark`. `:root { color-scheme: light }` | `theme.css` |
| **Dark** (default) | `[data-theme="dark"]` on `<html>` overrides the color variables and the two shadows, and sets `color-scheme: dark` | `theme.css` |
| **Media zone** (forced dark) | `[data-has-background]` shares the dark block (including `color-scheme: dark`) on any `GridRowContainer` that has a `media` prop, in **both** themes | `theme.css`, `grid-row-container.tsx` |

- Initial value: `layout.tsx` renders `<html data-theme="dark">` and `viewport.themeColor` `#120E20`. An inline script in `<head>` switches to light before first paint when `localStorage.theme` is `"light"`, and sets the `theme-color` meta to match.
- Switching: `HeaderThemeToggle` (`packages/ui/src/components/header/header-theme-toggle.tsx`) sets `data-theme` on `document.documentElement`, stores the choice in `localStorage.theme` and updates the `theme-color` meta from `--color-background`. The page does not follow `prefers-color-scheme`.
- Color tokens and the two shadow tokens change per theme. Spacing, radius, type and layout are shared.
- `body` has `bg-background`, so short pages and overscroll show the page color.
- Brand roles **swap** between themes: purple is `brand-primary` in light, gold is `brand-primary` in dark.

### Media-zone image treatment (`.background-filter`, `theme.css`)

| Theme | Filter on media | Overlay |
|---|---|---|
| Light | `brightness(0.7)` | `::after` gradient, `media-scrim` (40%) → `media-scrim-strong` (100%), top → bottom |
| Dark | `grayscale(1) opacity(0.3)` | same `::after` gradient |

Video backgrounds (`BackgroundVideo`) play muted, looped and inline. Under `prefers-reduced-motion: reduce` they show the thumbnail instead (or a paused first frame when there is none).

---

## 2. Tokens

### 2.1 Colors (per theme)

Use as `bg-*`, `text-*`, `border-*`, with optional opacity `/NN`.

**Surfaces and text**

| Token | Role | Light | Dark (and media zones) |
|---|---|---|---|
| `background` | page surface, media rows | `#f0edf8` | `#120E20` |
| `background-elevated` | alternate sections, header | `#ffffff` | `#1C1634` |
| `surface-raised` | menus, mobile nav panel, skip link | `#ffffff` | `#2A2249` |
| `foreground` | headings, strong text, input text | `#0D0A1A` | `#FFFFFF` |
| `foreground-light` | body text, labels | `#44414e` | `#c7c4e1` |
| `muted` | hints, placeholders, copyright, separators (AA on every surface) | `#615d70` | `#a29fc0` |

**Brand**

| Token | Role | Light | Dark |
|---|---|---|---|
| `brand-primary` | accent text: Tag labels, outlined buttons, card icons, link hover | `#4A2D9C` (purple) | `#D8B564` (text gold) |
| `brand-primary-light` | hover of primary | `#6B47C4` | `#EBD292` |
| `brand-secondary` | secondary button fill | `#e8b527` (gold) | `#4A2D9C` (purple) |
| `foil-deep` / `foil` / `foil-bright` | stops of the `bg-foil` gradient | `#3d2487` / `#4A2D9C` / `#6B47C4` | `#B38D3C` / `#D9B45A` / `#F5E4AC` |
| `brand-secondary-light` | hover of secondary | `#E0C068` | `#6B47C4` |
| `on-brand-primary` | text on a `brand-primary` or foil fill | `#FFF` | `#120E20` |
| `on-brand-secondary` | text on a `brand-secondary` fill | `#0D0A1A` | `#FFF` |

**Controls and states**

| Token | Role | Light | Dark |
|---|---|---|---|
| `border` | control and interactive-card borders (3:1 non-text contrast) | `#837d9a` | `#7a6eb0` |
| `border-strong` | hover / focus border | `#4A2D9C` | `#D8B564` |
| `hairline` | decorative edge: avatar ring, divider inside a card | `#dcd7ec` | `rgb(255 255 255 / .09)` |
| `focus` | global `:focus-visible` outline | `#4A2D9C` | `#D8B564` |
| `field` | input / select / textarea fill | `#f7f5fc` | `#2E2652` |
| `error` | invalid border, error text, required `*` | `#b42318` | `#f97066` |
| `success` | success state | `#067647` | `#47cd89` |
| `disabled` | disabled fill | `#e4e1ee` | `#2a2348` |
| `on-disabled` | disabled text | `#6f6a80` | `#8f8aad` |

**Media** (not themed): `media-scrim` `rgb(0 0 0 / .6)`, `media-scrim-strong` `rgb(0 0 0 / .85)`. Used by `.background-filter::after`; `media-scrim-strong` is also the `Lightbox` scrim.

The legacy `main` and `side` tokens were removed.

**Accent and edge conventions in use**

The accent is rare on purpose. Dark surfaces are matte and separate by their own color steps; gold marks only what matters.

| Use | Classes |
|---|---|
| Foil (the three `foil` stops, bright in the middle) | Only: the emblem stroke, the Tag rule (`bg-foil`, 135°), the main-action button's outline and label (`edge-foil`, `bg-foil bg-clip-text`) and the line between page rows (`rule-foil`, left to right). At most one foil button per screen |
| Accent text | `text-brand-primary`: Tag label, outlined-primary button, card icons, check icons |
| Row divider (`GridRowContainer border`) | `border-t` / `border-b` + `rule-foil` |
| Decorative edge (Avatar, inner divider) | `border-hairline` |
| Interactive border (form controls) | `border-border`, hover/focus `border-border-strong` |
| Card edge | `border-brand-primary/30`; interactive cards go to `/80` on hover and while their link has focus |
| Card link | `text-foreground-light` → `hover:text-brand-primary` |
| Roles and meta text | `text-muted` |
| Outlined button | no fill; `border-brand-primary/40` → hover `bg-brand-primary/10 border-brand-primary` |
| Hover wash (nav items, toggle, menu button) | `hover:bg-foreground/10` |
| Faint fill (ghost button) | `bg-*/5`, hover `/15` |
| Glass | Header `bg-background-elevated/80 backdrop-blur-sm`; cards `bg-background/80 backdrop-blur-sm`; main-action button `bg-background/60 backdrop-blur-sm`. Tags, menus and form controls are solid |

No Tailwind palette colors (`white`, `gray-*`) are used in components.

### 2.2 Typography

Families (set in `typography.css` per element, never in components):

| Token | Font | Used for |
|---|---|---|
| `font-sans` | Inter (`--font-inter`, `next/font/google`) | body, p, span, label, button, inputs |
| `font-serif` | Sora (`--font-sora`) | h1–h5 |

Weights: `font-light` 300, `font-normal` 400, `font-medium` 500, `font-semibold` 600, `font-bold` 700. Display headings are light; hierarchy comes from size and tracking, not weight.

Tracking: `tracking-display` -0.02em (h1, h2), `tracking-label` 0.2em (uppercase labels: Tag, wordmark).

Size scale (overrides Tailwind defaults):

| Token | Size / line-height |
|---|---|
| `text-2xs` | 11 / 14 (Tag small, scroll cue) |
| `text-xs` | 12 / 16 |
| `text-sm` | 14 / 20 |
| `text-base` | 16 / 24 |
| `text-lg` | 18 / 26 |
| `text-xl` | 22 / 30 |
| `text-2xl` | 28 / 34 |
| `text-3xl` | 32 / 40 |
| `text-4xl` | 40 / 46 |
| `text-5xl` | 48 / 54 |
| `text-6xl` | 72 / 78 |
| `text-7xl` | 96 / 100 (defined, unused) |

Element defaults (`typography.css`, `@layer base`):

| Element | Mobile | ≥ md (768px) | Weight | Color | Extra |
|---|---|---|---|---|---|
| `h1` | 4xl (40) | 6xl (72) | light | foreground | serif, `tracking-display`, `text-wrap: balance` |
| `h2` | 2xl (28) | 4xl (40) | normal | foreground | serif, `tracking-display`, balance |
| `h3` | xl (22) | 3xl (32) | normal | foreground | serif, balance |
| `h4` | xl (22) | xl | medium | foreground | serif, balance |
| `h5` | lg (18) | lg | medium | foreground | serif, balance |
| `p` | lg (18) | lg | normal | foreground-light | `text-wrap: pretty` |
| `body` | base (16) | base | normal | foreground-light | |
| `span` | sm (14) | sm | normal | foreground-light | |
| `label` | sm (14) | sm | normal | foreground-light | `letter-spacing: 0.4px` |
| `button` | base (16) | base | medium | foreground | `letter-spacing: 0.2px` |
| `input, textarea, select` | base (16) | base | normal | foreground | |

Notes: paragraphs are 18px by default; body copy inside cards is `text-sm`. Card titles are `h3` set to `text-xl` (see §4.5). Long-form paragraphs use `max-w-measure`.

### 2.3 Spacing

Named tokens (use as `p-*`, `m-*`, `gap-*`, `top-*`, `translate-*`, etc.):

| Token | Value |
|---|---|
| `2xs` | 4px |
| `xs` | 8px |
| `sm` | 16px |
| `md` | 24px |
| `lg` | 40px |
| `xl` | 64px |
| `2xl` | 96px |
| `3xl` | 128px |
| `header` | 64px (`h-header`, `pt-header`, `-mt-header`) |

Control heights (use as `h-control-*` / `min-h-control-*`):

| Token | Value | Used by |
|---|---|---|
| `control-xs` | 28px | Button xs |
| `control-sm` | 36px | Button sm, Input/Select sm |
| `control-md` | 44px | Button md, Input/Select md (minimum touch target) |
| `control-lg` | 52px | Button lg, Input/Select lg |
| `control-xl` | 60px | Button xl |

Tailwind's numeric scale (4px base) still appears for small fixed sizes: `size-1` / `size-1.5` (tag dots), `h-8` / `h-10` (logos), `size-14` / `size-20` (avatars), `h-48` (card image), `w-px`.

### 2.4 Radius

One corner for every box. Tailwind's own radius scale is cleared (`--radius-*: initial`), so `rounded-md`, `rounded-lg` and the rest do not exist.

| Token | Value | Use |
|---|---|---|
| `rounded-none` | 0 | |
| `rounded-sm` | 2px | Every box: cards, buttons, fields, images, nav items, menus, skip link, small Tag plate |
| `rounded-full` | 999px | Circles only: Avatar |

### 2.5 Shadows and elevation

| Token | Light | Dark | Used by |
|---|---|---|---|
| `shadow-raised` | `0 1px 2px rgb(13 10 26/.06), 0 4px 12px rgb(13 10 26/.08)` | `inset 0 1px 0 rgb(255 255 255/.05), 0 1px 2px rgb(0 0 0/.3), 0 12px 32px rgb(0 0 0/.28)` | not used at the moment (cards are glass) |
| `shadow-overlay` | `0 8px 24px rgb(13 10 26/.16), 0 2px 6px rgb(13 10 26/.08)` | `inset 0 1px 0 rgb(255 255 255/.06), 0 16px 40px rgb(0 0 0/.5), 0 2px 8px rgb(0 0 0/.3)` | nav dropdown, mobile nav panel, skip link |

Elevation comes first from surface color (`background` → `background-elevated` → `surface-raised`, each clearly lighter in dark), then the shadow (in dark: a faint top edge plus a deep soft drop). Cards are glass with a thin accent edge and no shadow. Swiper slide shadows are disabled. Do not use Tailwind's default `shadow-*` scale.

### 2.6 Layout tokens

| Token | Value |
|---|---|
| `max-w-container` | 1360px, page content |
| `max-w-video-frame` | `min(1360px, (100dvh - 12rem) × 16/9)`: the widest 16:9 frame that fits the viewport height (video popup) |
| `max-w-measure` | 60ch, long-form paragraphs (~75–80 characters of Inter) |
| `min-w-menu` | 180px, nav dropdown and `MultiSelect` panel |
| `max-h-listbox` | 320px, tallest `MultiSelect` option list before it scrolls |
| `h-dock` | `min(480px, 50dvh)`, open `PreviewDock` height; `globals.css` sets `scroll-padding-bottom` to it while a dock is open (`control-lg` while minimized) so focused rows are not hidden behind it |
| `h-header` | 64px |

### 2.7 Breakpoints

No custom breakpoints; Tailwind defaults apply: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
In use: `sm` (footer columns), `md` (heading sizes, container padding, header nav, card grids, text/image rows, carousel), `lg` (card grids, banner and contact columns, carousel).

### 2.8 Motion

- **Defaults:** `theme.css` sets `--default-transition-timing-function: cubic-bezier(0.25, 1, 0.5, 1)` (ease-out quart, also `ease-out-quart`) and `--default-transition-duration: 250ms`, so every `transition-*` utility eases out the same way as `Reveal`. The Motion components share `EASE_OUT`, `ENTRANCE_SECONDS` (1.2) and `STEP_SECONDS` (0.15) from `packages/ui/src/lib/motion.ts`.
- `transition-colors duration-200` (Button, interactive Card, CardCtaLink, links, nav, inputs, toggle); `transition-transform` (skip link, nav chevron).
- Button press: `active:translate-y-px`.
- `Carousel3D` autoplay is **off by default**. When a consumer turns it on (People 3000ms, Reviews 5000ms), a Pause/Play button is shown, hovering or focusing the carousel pauses it, and `prefers-reduced-motion` turns it off.
- **Continuous carousel:** `Carousel3D continuous` glides at a linear speed with no stop between slides (`delay 0`, `speed` = `autoplaySpeed` ms per slide). Every autoplaying carousel uses it: `LogoCarousel` (certifications, partners, clients; 6s per cell), `PeopleCarousel` (10s per card), `TestimonialCarousel` and the home reviews (12s per card). Hovering or focusing pauses it.
- **Numbers and bars:** `CountUp` counts the first number in a value up from 0 when it scrolls into view (1.8s, ease out, `step` stagger), keeping prefix, suffix, decimals and thousands separators; screen readers get the final value. `StatList` and `MeterList` values use it, and `MeterList` bars grow from the left (`scaleX` 0 → 1, staggered).
- **Clouds:** each `TechCloud` term floats a few pixels up and down on its own slow loop (Motion, `easeInOut`, varied duration and delay).
- **Background drift:** the media in every media row (`.background-filter > img, video`) moves against the scroll while the row crosses the viewport: `translate` from -10% to +10% on a CSS scroll-driven animation (`animation-timeline: view()`), with `scale: 1.2` so its edges never show. CSS only (`theme.css`). Browsers without `animation-timeline` show the still image. The row uses `overflow-clip`, not `overflow-hidden`, so the timeline follows the page scroll.
- **Scroll-in reveal:** `Reveal` (`@repo/ui`) is a `motion.div` from the Motion library (`motion/react`): it starts at `opacity 0, y 24` and animates to `opacity 1, y 0` once when it scrolls into view (`whileInView`, `viewport={{ once: true }}`, 1.2s, ease `[0.25, 1, 0.5, 1]`). `step` 0–5 delays it in 150ms steps to stagger siblings; `as` renders `li` or `h2` instead of `div`. Used today: `TextSection` (Tag, h2, paragraphs, button in sequence), each card `li` in `CardListingSection` and `PortfolioSection` (staggered by column) and their button, both carousels as a block, the image of `TextImageSection` and of the home history row, and in `ContactSection` the profile card, the trust list and the form card. Not used on the hero or the page banner (first paint).
- **Stacked sections:** on every page except the member profile each row is a `StackedSection` (`stacked` on `GridRowContainer`): it stays in place while the next row slides up over it and darkens as it is covered, like cards laid on a pile. Rows taller than the screen scroll to their end first, and the last row of a page scrolls into the footer as usual. From `md` up only; below `md` and under reduced motion the rows scroll as usual.
- **Smooth scrolling:** the page scrolls through Lenis (`SmoothScroll` in `layout.tsx`): each wheel notch moves the page 0.8 of the browser distance and eases there (`lerp` 0.09) instead of jumping. Native scroll position, so sticky rows and scroll-driven effects follow it. Off under reduced motion; touch, keyboard, nested scroll areas and the page behind an open dialog are not smoothed.
- **Surface lines:** a `GridRowContainer` with a `bgColor` and no `media` shows a line texture over its own surface colour through the `surface-lines` utility (`theme.css`). The images are transparent overlays cut from the artwork at full resolution (lossless WebP, 1254px, repeated at 320px): `/imagery/surface-lines.webp` for dark (black and white at the alpha that reproduces the artwork) and `/imagery/surface-lines-light.webp` for light (the lines in brand purple at 20%). `--surface-lines-image` picks the file per theme. `texture={false}` turns it off for a row; the footer has none.
- Reduced motion: `CountUp` shows the final value, `MeterBar` and the cloud float are still, and the continuous carousel stops. `usePrefersReducedMotion()` (`packages/ui/src/lib/use-reduced-motion.ts`) drives the carousel and background video; the skip link uses `motion-reduce:transition-none`. The drift sits inside `prefers-reduced-motion: no-preference`. `Reveal` sets Motion's `reducedMotion="user"`, which drops the movement and keeps the fade. Without JavaScript a `<noscript>` style in `layout.tsx` shows every `[data-reveal]` element.

### 2.9 Icons

`lucide-react`, always `aria-hidden="true"`. Sizes in use: 14 (nav chevron), 15 (CTA arrow), 16 (select chevron, carousel pause, contact checklist, button icons `size-4`), 18 (theme toggle), 20 (card icons, menu button), 52 (success state).

---

## 3. Component inventory

### 3.1 `@repo/ui` (`packages/ui/src/components/`)

Import everything from `@repo/ui`. All accept `className` (merged last via `cn()`).

| Component | Folder | Variants (CVA) | Key props | Notes |
|---|---|---|---|---|
| `Button` | `button/` | `variant`: filled · outlined · ghost; `color`: primary · secondary · neutral; `size`: xs · sm · md · lg · xl; `glass`: bool. Defaults: outlined / primary / md / false | all `<button>` attrs (`color` omitted), `type` defaults to `button`, `asChild?`, `ref` (a prop, React 19) | Not a client component, so `asChild` works from server sections. `asChild` clones its single child (e.g. `next/link`) with the button classes, so links are never nested in buttons. All sizes `rounded-sm font-medium`. Filled primary is the main action (the variant name is historical; it is not filled): glass fill `bg-background/60 backdrop-blur-sm`, a 1px foil outline (`edge-foil`) and a foil label (the children are wrapped in a `<span>` with `bg-foil bg-clip-text`, classes from `buttonLabelVariants`; icons in it take `text-brand-primary`). Hover lightens the fill and brightens the button. Use it for the one main action on a screen. Outlined has no fill (primary: `text-brand-primary border-brand-primary/40`; neutral: `text-foreground border-foreground/30`). Other filled text uses `on-brand-*`. Ghost secondary uses `text-foreground` (gold text fails contrast on light). Sizes use `min-h-control-*`. Disabled / `aria-disabled`: `bg-disabled text-on-disabled`. Exports `ButtonVariant`, `ButtonSize`, `ButtonColor` |
| `ButtonsContainer` | `buttons-container/` | `layout`: horizontal · vertical (default horizontal) | div attrs | `flex gap-sm` |
| `Card` | `card/` | `variant`: vertical · horizontal (default vertical); `interactive`: bool (default false) | div attrs | `relative rounded-sm p-md gap-md bg-background/80 backdrop-blur-sm border border-brand-primary/30` (glass). Interactive: `hover:bg-background-elevated/60 hover:border-brand-primary/80` and `has-[a:focus-visible]:border-brand-primary/80`. Put a `CardCtaLink` with `href` inside an interactive card |
| `CardIcon` | `card/` | none | `children` (icon) | Bare line icon in `text-brand-primary`; no tile, fill or border |
| `CardImage` | `card/` | none | `src?`, `alt?` (default `""`), `width?` 640, `height?` 384, `fallback?: ReactNode` | `h-48 rounded-sm`; lazy `<img>`. No `src` → `bg-background` plate with the `fallback` slot centered |
| `CardContent` | `card/` | none | `title?`, `description?`, `as?`: h2–h5 (default h3) | Title `text-xl`, description `p.text-sm`, `gap-xs`. Exports `CardHeadingLevel` |
| `CardCtaLink` | `card/` | `stretched`: bool (default true) | `label?` ("Explore"), `href?`, `context?`, `linkComponent?` | Real link when `href` is set; `context` is appended sr-only (": Title") so link names are unique. `stretched` makes the whole card clickable (`after:absolute after:inset-0`); put it in a `Card` with `interactive`. No `href` → plain `<span>` |
| `CardSection` | `card/` | none | `title`, `as?` (default h3), `children` | A titled part of a card; consecutive sections are split by a `border-hairline` rule |
| `CardMeta` | `card/` | none | `children` | Uppercase fact line (client · year, date · reading time) in `text-2xs tracking-label text-muted` |
| `CardOverlay` | `card/` | none | `children` | Labels (`Tag small`) over the top-left of the card image; `pointer-events-none`, so a stretched link stays clickable |
| `CardGrid` | `card-grid/` | `cardGridItemVariants` columns 1 · 2 · 3 (default 3) | `columns?`, `children` (cards) | `<ul>` 12-col grid; each child is wrapped in a `Reveal as="li"` staggered by column, and `*:flex-1` makes every card fill its cell |
| `Tag` | `tag/` | `variant`: default · small | `label` | Uppercase label, `font-medium tracking-label text-brand-primary`. default: `text-xs`, preceded by a short foil rule (`h-px w-md bg-foil`, `aria-hidden`). small: `text-2xs px-xs py-2xs rounded-sm bg-background/85`, a label plate for use over images, no rule |
| `Avatar` | `avatar/` | `size`: xs `size-8 text-xs` · sm `size-control-sm text-xs` · md `size-10 text-sm` · lg `size-12 text-base` · xl `size-14 text-lg` · 2xl `size-16 text-lg` · 3xl `size-20 text-xl` · 4xl `size-24 text-3xl` (default md) | `src?`, `alt?`, `name?` | `<span role="img" aria-label={name}>`, circle, `border-hairline bg-background`, initials fallback in `font-medium text-foreground`. Exports `AvatarSize` |
| `ProfileCard` | `profile-card/` | none | `name`, `role`, `bio?`, `as?` (default h3) | Card horizontal + Avatar `xl` + `text-lg` heading + role `p` + truncated bio |
| `Reveal` | `reveal/` | none | `as?`: div · li · h2 (default div); `step?`: 0–5; `className?`, `children` | Client. `motion.div` (Motion library) that fades up once when scrolled into view; `step` × 150ms delay. Sets `data-reveal` for the no-script fallback. See §2.8 |
| `StackedSection` | `stacked-section/` | none | `className?`, `children` (one full-width section with an opaque background) | Client. The section is `position: sticky` from `md` up (`motion-safe` only), so the next section slides up over it. `top` is `min(0, 100vh − height)` from the measured height: a short section sticks at the top, a tall one once its bottom edge reaches the bottom of the screen. A `media-scrim-strong` layer fades to 60% as the section is covered. Focus moving into a covered section scrolls it back into view. The last child of its parent is never sticky. See §2.8 |
| `Lightbox` | `lightbox/` | none | `open`, `onClose`, `label`, `closeLabel?` ("Close"), `className?` (panel, e.g. a max width), `children` | Client. Modal popup for media: a native `<dialog>` opened with `showModal()` (page inert, focus kept inside and returned to the trigger). Always the dark palette (`data-has-background`). Scrim `bg-media-scrim-strong backdrop-blur-sm`; panel = ghost close button above a frame with `edge-foil rounded-sm bg-background shadow-overlay`. Closes by the button, a scrim click or Escape. Motion animates it in and out (scrim fade; panel fade, scale 0.97 → 1, y 12 → 0). Children are mounted only while open. Page scroll is locked by `:root:has(dialog[open])` in `theme.css` |
| `Breadcrumbs` | `breadcrumbs/` | none | `items: {label, href?}[]`, `linkComponent?` | `<nav aria-label="Breadcrumb"><ol>`; `/` separators `text-muted`, `aria-hidden`; last item `aria-current="page"` |
| `GridRowContainer` | `container/` | `bgColor`: none · background · background-elevated (default none); `border`: none · top · bottom (default none) | `media?: MediaProp`, `children` | Full-width row with the page gutter `px-xs md:px-sm container:px-0`. Inner div: `max-w-container mx-auto grid grid-cols-12` (`className` goes to the inner div). `border` draws a 1px foil rule (`rule-foil`). `media` adds `overflow-clip` and `data-has-background` → forced dark palette |
| `GridColumnContainer` | `container/` | none | `colSpan?: ResponsiveColSpan` (default 12) | `min-w-0`. A number N < 12 → `col-span-12 md:col-span-N`. An object `{base?, sm?, md?, lg?}` sets each breakpoint (base defaults to 12). Exports `ColSpan`, `ResponsiveColSpan` |
| `Section` | `section/` | `py`: none · xs · sm · md · lg · xl · 2xl · 3xl (default none); below `md`, 2xl renders as xl and 3xl as 2xl | `children` | `<section class="grid grid-cols-12 relative z-20">`. No max-width or horizontal padding of its own |
| `Background` | `background/` | none | `media: MediaProp` | `absolute inset-0 z-10 background-filter`. `MediaProp = {kind:"video", src, thumbnail?} \| {kind:"image", component}`. Video goes through `BackgroundVideo` (reduced-motion aware) |
| `Video` | `video/` | none | `src`, `thumbnail?`, `autoPlay?`, `muted?`, `loop?`, `playsInline?`, `controls?` | Bare `<video>` |
| `Carousel3D` | `carousel/` | none | `children[]`, `autoplay?` (false), `autoplaySpeed?` (3000), `continuous?` (false: a linear, non-stop glide; `autoplaySpeed` is then the ms per slide), `slidesPerView?` (3), `label?` ("Carousel") | Client. Swiper coverflow + A11y, `spaceBetween` 24. 1 slide below `md`, ≤ 2 at `md`, `slidesPerView` from `lg`. `<section aria-roledescription="carousel" aria-label>`; pause button when autoplay runs (§2.8). The `Carousel` alias was removed |
| `Code` | `code/` | none | `children` | Bare `<code>` |
| `Input` | `form/` | `size`: sm · md · lg (default md) | input attrs (`size` omitted), `ref` | Client. Field base: `bg-field border-border rounded-sm`, hover/focus `border-border-strong`, `aria-invalid:border-error`, disabled tokens. `h-control-*`; `placeholder:text-muted` |
| `Select` | `form/` | `size`: sm · md · lg | select attrs, `ref` | Client. Field base + ChevronDown 16. Shows `text-muted` while the empty `value=""` option is selected (CSS `:has`, no prop) |
| `Textarea` | `form/` | `resize`: none · vertical (default none) | textarea attrs, `ref` | Client. Field base, `px-sm py-sm` |
| `Form` | `form/` | none | `form` (from `useZodForm`), `onSubmit(values)` (may be async; throw to fail), `submitErrorMessage?`, form attrs | Client. `FormProvider` + `<form noValidate class="flex flex-col gap-md">`. Runs `onSubmit` only after the schema passes; first invalid field gets focus. A throw from `onSubmit` sets `root.submit` with `submitErrorMessage` |
| `FormField` | `form/` | none | `label`, `children` (one control), `name?`, `hint?`, `error?`, `required?`, `id?` | Client. Wires `<label htmlFor>`, `id`, `required`, `aria-describedby` and `aria-invalid` onto the control. With `name` (inside `Form`) it also registers the control and shows that field's schema error; an explicit `error` wins. Required `*` in `text-error` (`aria-hidden`); hint `p.text-sm.text-muted`; error `p role="alert" text-sm text-error` |
| `FormSubmit` | `form/` | Button variants | Button props (no `type`, `asChild`), `pendingLabel?` | Client. `Button type="submit"` of the surrounding `Form`; disabled and `aria-busy` while submitting, label swaps to `pendingLabel` |
| `FormRootError` | `form/` | none | `className?` | Client. Form-level error (`root` or `root.submit`) as `p role="alert" text-sm text-error`; renders nothing without one |
| `FormFieldset` | `form/` | none | `legend?`, `children` | `<fieldset>` + `<legend>` for groups (radio/checkbox sets), `gap-sm`. Use `FormField` for a single control |
| `Header` | `header/` | none | `children` | Sticky, `z-50`, `bg-background-elevated/80 backdrop-blur-sm`, wraps `GridRowContainer border="bottom"`, `h-header` |
| `HeaderLogo` | `header/` | none | `component`, `title?`, `subtitle?`, `label?`, `href?`, `linkComponent?` | Mark `h-10`, optionally with a two-line wordmark: `title` in `text-xs font-medium uppercase tracking-label`, `subtitle` lowercase in `text-muted`. The site uses the mark alone; `label` is then the link's accessible name (`sr-only`) |
| `HeaderNav` | `header/` | `open` (internal) | `children`, `actions?`, `label?` ("Main") | Client. `<nav aria-label>`. Row from `md`. Below `md` a menu button (`aria-expanded`, `aria-controls`) opens a `bg-surface-raised shadow-overlay` panel; Esc or following a link closes it. `actions` (e.g. `HeaderThemeToggle`) stay visible at every width |
| `HeaderNavItem` | `header/` | `open` (internal) | `label`, `href?`, `items?: {label, href, description?}[]`, `current?` page · section, `linkComponent?` | Client. An `<li>` inside `HeaderNav`'s `<ul>`; `current` highlights the item (`page` also sets `aria-current="page"`, `section` is for pages below it). Link + chevron button (`aria-expanded`, `aria-label="{label} menu"`) that opens the dropdown by keyboard or tap; hover also opens it from `md`. Esc closes and returns focus; focus leaving closes it. Panel `min-w-menu shadow-overlay` |
| `HeaderThemeToggle` | `header/` | none | none | Client. `type="button"`, Moon/Sun icon, `text-foreground-light`, `aria-label` names the target mode. Stores the choice in `localStorage.theme` and updates the `theme-color` meta |
| `Footer` | `footer/` | none | `children` | `GridRowContainer bgColor="background" border="top"`, `py-xl gap-y-xl sm:gap-x-md` |
| `FooterColumn` | `footer/` | none | `colSpan?: ResponsiveColSpan` (default 3) | A number N < 12 → `col-span-12 sm:col-span-6 md:col-span-N`; `gap-sm min-w-0` |
| `FooterLogo` | `footer/` | none | `component`, `title?`, `label?` | Mark `h-8`, optionally with `title` in `text-xs font-medium uppercase tracking-label`. The site uses the mark alone with `label` as its accessible name (`sr-only`) |
| `FooterLinks` | `footer/` | none | `title`, `links[]`, `as?` (default h3), `linkComponent?` | `text-lg` heading + `text-sm` links |
| `FooterText` | `footer/` | none | `children` | `p.text-sm` |
| `FooterCopyright` | `footer/` | none | `children` | `p.text-xs.text-muted` |
| `Badge` | `badge/` | `tone` neutral · positive · accent (default neutral) | `label`, `className?` | Status line, distinct from `Tag` (an eyebrow): `rounded-sm border-hairline px-xs py-2xs text-xs text-foreground-light` with a `size-2` dot (`bg-muted` / `bg-success` / `bg-brand-primary`). No tinted fill. Used for member availability |
| `Chip`, `ChipList` | `chip/` | `size` sm · md (default sm) | Chip: `label`, `href?`, `selected?`, `linkComponent?`; ChipList: `children`, `label?` | Bordered `rounded-sm` label for skills and filters. With `href` it is a link (`aria-current` when `selected`; selected = accent border and text). ChipList is a wrapping `<ul>` with `gap-xs` |
| `AvatarGroup` | `avatar-group/` | `size` sm · md · lg (default md) | `people[] {name, src?, href?}`, `max?`, `linkComponent?` | Row of `Avatar`s; past `max` the rest collapse into a "+N" circle. Each person with `href` is a link named by the person |
| `StatList` | `stat-list/` | `layout` columns · rows (default columns); `columns` 2 · 3 · 4 (default 4, columns layout only) | `items[] {label, value}` | `<dl>`, label as an uppercase `text-xs tracking-label text-muted`, value `font-light tabular-nums leading-none`. Columns: value `text-4xl` over the label, each item with a `border-l border-hairline`. Rows (asides, narrow columns): a `grid-cols-[auto_1fr]` subgrid, value `text-3xl` in the first column and the label beside it on the baseline, rows split by `border-hairline`. Values count up (`CountUp`, `tabular-nums`) |
| `KeyValueList` | `key-value-list/` | `layout` inline · stacked (default inline) | `items[] {label, value: ReactNode}` | `<dl>` rows with a `border-hairline` bottom rule (none on the last row), `text-sm`; label muted, value foreground |
| `Timeline` | `timeline/` | none | `items[] {title: ReactNode, subtitle?, meta?, description?}`, `as?` (default h3) | `<ol>` with a hairline rail and a dot per entry; title heading, muted meta. Used for experience and activity |
| `TechCloud` | `tech-cloud/` | `techCloudTermVariants` weight 1 · 2 · 3 × size md · lg, interactive; `techCloudVariants` size (gaps) | `items[] {name, weight, detail?, href?, cta?}`, `label`, `size?` (md default, inside a card; lg fills a row on its own: terms `text-xl`–`text-6xl` from md, wider gaps), `weightLabels?`, `linkComponent?` | The one cloud for technologies and industries. Centered, wrapping `<ul aria-label>` of names only, sized by weight: 1 `text-base text-muted`, 2 `text-xl text-foreground-light`, 3 `text-3xl text-foreground`, all light; each term floats (§2.8). `detail` ("52k hrs", "2 works") and a "See more" `cta` with an arrow show in a small tooltip on hover or focus; a term with `href` is a link (industries filter `/works`). The weight is read out by an sr-only label |
| `RadarChart` | `radar-chart/` | — | `axes[] {label, value, display?, description?}`, `max?` (5), `label` | Client. One profile across three or more axes: an SVG (`role="group"`; each axis a `role="img"` named with its level and description; axes are not focusable) whose axes with a `description` show it in a `surface-raised` tooltip on hover, the point growing and the label turning accent; with `muted/40` rings, one `brand-primary` shape (15% fill, 2px line, ringed points) and each axis labelled with its name and level, so it needs no legend or hover. Server component. Used for the Engineering Ladders chart on member profiles |
| `MeterList` | `meter-list/` | none | `items[] {label, value 0–100, display}` | `<dl>`: label (`dt`) `text-sm text-foreground-light`, display value (`dd`) `text-xl font-light`; inside the `dd`, placed under the row, an aria-hidden `h-2xs bg-hairline` track with a `bg-brand-primary` fill, in 5% steps (`w-1/20` … `w-full`). The value counts up and the fill grows from the left (`MeterBar`, client). `toMeters(sources[] {label, amount, display})` builds items with each bar a share of the largest amount |
| `StepList` | `step-list/` | `columns` 2 · 3 · 4 (default 4) | `items[] {title, description}`, `as?` (h3 · h4, default h3) | `<ol>` grid; each step has a top hairline, an aria-hidden "01" number (`text-sm tracking-label text-brand-primary`), a `text-xl` heading and a `text-sm` paragraph |
| `LogoWall` | `logo-wall/` | `columns` 3 · 4 · 6 (default 3; 2 below `md`) | `items[] {name, detail?, mark?}`, `label` (aria-label) | `<ul>` grid of `rounded-sm border border-hairline p-md` cells: aria-hidden `mark` in `text-brand-primary`, name `text-xs uppercase tracking-label`, detail `text-xs text-muted`. A static grid; the app now uses `LogoCarousel` |
| `LogoCarousel` | `logo-carousel/` | `logoCarouselVariants` bleed | `items[] {name, detail?, mark?}`, `label`, `slidesPerView?` (5), `speed?` (6000 ms per slide), `bleed?` (false) | `Carousel3D autoplay continuous` of solid `bg-background-elevated` bordered cells (`min-h-3xl`, mark, name, detail). `bleed` runs it the full viewport width (`left-1/2 w-screen -translate-x-1/2`, body has `overflow-x-clip`) and fades the slides at both edges (`mask-x-from-85%`). Used for certifications, partners and clients on every page; `LogoWall` is no longer used by the app |
| `CountUp` | `count-up/` | none | `value` (string), `step?` 0–5 | Client. Counts the first number in `value` up once in view; aria-hidden animated text plus an sr-only final value |
| `FaqList` | `faq-list/` | none | `items[] {question, answer}`, `as?` (h3 · h4, default h3) | Native `<details>` per item with a `border-hairline` bottom rule; the summary (`min-h-control-lg`, marker hidden) holds the heading and a ChevronDown that turns on open; answer `text-sm` at `max-w-measure` |
| `TabNav` | `tab-nav/` | link: current / not | `items[] {label, href, current?}`, `label`, `actions?`, `linkComponent?` | `<nav aria-label>` of links (tabs are pages, not a tablist); current link gets `aria-current="page"`, foreground text and a `border-brand-primary` underline; scrolls sideways on narrow screens with its scrollbar hidden (`scrollbar-none`); `actions` sit at the end |
| `ViewToggle` | `view-toggle/` | link: current / not | `options[] {label, href, icon?, current?}`, `label`, `linkComponent?` | Segmented group of links (`aria-current` on the current one); icon-only options keep `label` as their accessible name |
| `EmptyState` | `empty-state/` | none | `title`, `description?`, `icon?`, `action?`, `as?` (default h2) | Centered message for an empty listing: icon, heading, muted text, one action |
| `SearchInput` | `search-input/` | none (Input `size`) | `label` (the `aria-label`, and the placeholder when none is given), input attrs except `type`, `ref` | `Input type="search"` with a muted Search icon on the left (`pl-lg`); `className` goes on the wrapper |
| `MultiSelect` | `multi-select/` | `multiSelectTriggerVariants` active (a selection: `border-brand-primary/60`) | `label`, `options[] {value, label, count?}`, `value: string[]`, `onChange`, `emptyText?` | Client. A field-styled trigger (`h-control-md bg-field`; shows ": {option}" for one selection, an accent count for more) opens a solid `bg-surface-raised shadow-overlay` panel: a `SearchInput` (focused on open) that narrows the options, a `max-h-listbox` scrolling list of checkbox rows with a muted count, and "Clear {label}" while anything is selected. Escape (focus back to the trigger), a click outside or focus leaving closes it |
| `FilterPanel` | `filter-panel/` | `filterPanelFacetsVariants` count 3 · 4 (default 3) | `label`, `searchLabel`, `placeholder`, `query`, `onQueryChange`, `facets[] {key, label, options}`, `selection: Record<key, string[]>`, `onFacetChange(key, value)`, `onClear`, `pending?` | Client, controlled. A `<search aria-label>` landmark: `SearchInput`, one `MultiSelect` per facet, and "Clear filters" (a ghost neutral button, shown only while a filter is on; focus returns to the search). Exports `FilterPanelFacet`, `FilterSelection` |
| `FilterBar` | `filter-bar/` | none | `label`, `options[] {label, href, selected}`, `actions?`, `linkComponent?` | Single-choice filters as links: a `ChipList` of `Chip`s (`aria-current` on the selected one), `actions` at the end. Server component. Used by `/insights` |
| `DataTable` | `data-table/` | sorted column (`aria-sort`), selected row (`bg-surface-raised`) | `caption`, `columns[] {key, header, cell, sortValue?, align?: start·end, hideBelow?: sm·md·lg·xl, rowHeader?}`, `rows`, `getRowKey`, `isRowSelected?`, `defaultSort? {key, direction}` | Client. Sortable `<table>` in an `overflow-x-auto rounded-sm border-hairline` wrapper; sortable headers are buttons; `hideBelow` drops a column on small screens; the caption is sr-only |
| `PreviewDock` | `preview-dock/` | `previewDockVariants` minimized; `data-preview-dock` open·minimized | `items[] {key, title, subtitle?, src, href}`, `activeKey`, `onActivate`, `onClose`, `onCloseAll`, `label`, `hrefLabel`, `onNavigate?`, `itemActions?`, `linkComponent?` | Client. A bottom panel (portal to `body`, `h-dock`, solid `bg-surface-raised`, foil top rule) of tabs, one iframe preview per tab and a link to the full page; Compare (`aria-pressed`) shows every preview side by side (snap-scrolling panes on small screens); Minimize and Close all; a spacer keeps the page end reachable. Motion slides it in. With `onNavigate`, a plain click on the full-page link (or a `PREVIEW_DOCK_NAVIGATE` message from a preview iframe) grows the dock to full screen, hides its chrome, then calls `onNavigate(href)` for a client-side route change; while growing (up to the site header, not over it) it posts `PREVIEW_DOCK_EXPAND {href}` to that pane's iframe, so the preview can unfold what the full page has above it (`PreviewExpand`); without `onNavigate` the link navigates normally. A `role="separator"` grip on the top edge resizes the dock (drag, arrow keys ±40px, Home/End; double-click resets); the height is written to `--spacing-dock` so the spacer and scroll padding follow |
| `DefaultLink` | `lib/link.tsx` | | `LinkComponentProps` | Plain `<a>` used when no `linkComponent` is passed. Exports `LinkComponent`, `LinkComponentProps` |
| `cn()` | `lib/utils.ts` | | | `twMerge(clsx(...))` |
| `plural`, `resultCount` | `lib/format.ts` | | `(count, one, many?)`; `(shown, total, filtered, one, many?)` | "3 works"; "3 of 12 works" while a filter narrows the list |
| `useZodForm` | `lib/use-zod-form.ts` | | `schema`, `options?` (react-hook-form `useForm` options, no `resolver`) | react-hook-form `useForm` with the zod resolver. Defaults: validate on submit, re-validate on change, focus the first error. Exports `FormSchema`, `UseZodFormOptions`, `UseZodFormReturn` |
| Validation rules | `lib/validation.ts` | | | zod field rules that take their messages: `requiredText`, `optionalText`, `emailAddress({required, invalid})`, `requiredChoice(options, message)`, `requiredCheckbox` |

Pattern for link-capable components: `linkComponent` prop (pass `next/link`), defaulting to `DefaultLink`. Pattern for buttons that navigate: `<Button asChild><NextLink href=…>…</NextLink></Button>`. Pattern for images: `component: React.ComponentType<{className}>` (pass a `next/image` wrapper).

**Brand mark:** `GuildEmblem` (`apps/web/app/components/guild-emblem/`, app-specific). Inline SVG of the logo artwork (frame, two mirrored C's on a bar, the word GUILD; `viewBox 0 0 82.8 82.8`), filled with one foil gradient across the whole mark (gold in dark, purple in light; stops at 0 / 40 / 50 / 60 / 100%, a narrower highlight than `bg-foil` because the shapes are heavy). Props `title?` (accessible name; omit when a name sits next to it), `className` (set a height). Used in the header (`h-10`), the footer (`h-8`) and as the image fallback in work cards (`h-16`). The same paths with fixed gold stops are in `apps/web/public/imagery/logo.svg` for use outside the app.

### 3.2 App sections (`apps/web/app/components/sections/`)

App-specific compositions of library components. Default export each.

| Section | Props | Structure |
|---|---|---|
| `HeroBannerSection` | `tag`, `heading` (`\n` → `<br>`), `paragraph`, `buttons[]` | `Section py="3xl" min-h-screen text-center`; Tag → h1 → p (`max-w-measure`) → `Button asChild` links; a button with `videoSrc` renders `VideoPopup` (`apps/web/app/components/video-popup/`, client): a `Button` that opens the video in a `Lightbox` with player controls, autoplay off under reduced motion, `gap-md`; decorative scroll cue (`aria-hidden`) at `bottom-lg` |
| `StandardBannerSection` | `breadcrumbs`, `tag`, `title`, `subtitle?`, `buttons?`, `bgImage`, `icon?` (LucideIcon), `children?` | Own `GridRowContainer` (background, media, no border, `pt-header`) → `Section py="xl"` → column `{base:12, lg:8}`: Breadcrumbs → Tag → h1 → p (`max-w-measure`) → buttons, `gap-md`. With `icon`, a `FoilIcon` (`size-60`, stroke 0.75) fills the right `lg:4` column from `lg` up: craft pages pass `craft.icon`, `/discovery` the compass |
| `TextSection` | `tag`, `heading`, `paragraph` (`\n\n` splits `<p>`), `button?`, `py?` (default `2xl`), `textAlign?` left · center | `Section`; Tag → h2 → paragraphs (`gap-sm`, `max-w-measure`) → `Button asChild` link; `gap-md` |
| `TextImageSection` | TextSection props + `imageSrc`, `imagePosition?` right · left, `bgColor?` (default elevated), `border?` (default none) | Own `GridRowContainer md:gap-x-xl`; 12 → 6 / 6 at `md`; image `w-full rounded-sm`, below the text on mobile (`pb-2xl`), side order set with `md:order-*` |
| `TextBackgroundSection` | TextSection props + `backgroundImageSrc`, `bgColor?` (default background), `border?` (default top) | Own `GridRowContainer` with image media; column `{base:12, lg:8}` at `lg:col-start-3`; centered TextSection |
| `CardListingSection` | `tag`, `heading`, `paragraph`, `cards[] {icon,title,description,href?}`, `button` | `Section py="2xl" gap-y-md`; TextSection (`py="none"`) → `<ul>` 12-col grid `gap-md`, `<li>` `col-span-12 md:col-span-6 lg:col-span-4` → `Card interactive` + CardIcon + CardContent + CardCtaLink ("Explore craft", `context` = title) → button |
| `PortfolioSection` | same with `cards[] {tag,title,description,image?,href?}` | As CardListing; card = Tag (small, absolute `left-lg top-lg`) + CardImage (`GuildEmblem` fallback) + CardContent + CardCtaLink ("Explore the work") |
| `PeopleSection` | `tag`, `heading`, `paragraph`, `people[] {…, href?}` | TextSection → `Carousel3D autoplay label="Guild craftsmen"` of Cards (Avatar `3xl` + h3 + role `p.text-sm.text-brand-primary`, bio `text-sm`, CardCtaLink "Explore profile") |
| `ReviewsSection` | `tag`, `heading`, `paragraph`, `reviews[]`, `reviewerName`, `reviewerTitle` | TextSection → `Carousel3D autoplay slidesPerView={2} autoplaySpeed={5000} label="Client reviews"` of static Cards (quote `text-xl font-medium`, divider `border-brand-primary/20`, Avatar `xl`) |
| `ListingSection` | `tag`, `heading`, `children`, `actions?` (e.g. an "All works" link), `filters?` | `Section py="2xl" gap-y-md`; Tag → h2 (with `actions` at the end from `md`) → filters → children (a `CardGrid`) |
| `CraftsmanContactSection` | `member?`, `type?` (contact subject) | Own row: `GridRowContainer` with the violin media, `border="top"` → `ContactSection` whose heading is "Talk to {first name}." and whose `ProfileCard` is the member; `type` preselects the subject. Without a member it is the generic "Talk to a Craftsman." |
| `ContactSection` | `label`, `headline`, `text`, `submitLabel`, `subjectOptions`, `subjectPlaceholder`, `trustIndicators`, `craftsman?`, `defaultSubject?` | Server. `Section py="2xl" gap-y-xl lg:gap-x-xl items-start`; columns `{base:12, lg:6}` ×2: TextSection + ProfileCard + trust `<ul>` (Check icons) / Card with `ContactForm` |

Forms live in `apps/web/app/components/forms/<name>-form/`, one folder per form:

| File | Holds |
|---|---|
| `<name>-form-schema.ts` | The zod schema built from the `@repo/ui` validation rules, its input/output types and the default values |
| `send-<…>.ts` | The submit call. Throws on failure, so `Form` shows its submit error |
| `<name>-form.tsx` | Client. `useZodForm` + `Form` + `FormField name=` + `FormRootError` + `FormSubmit`, plus any success view |

`ContactForm` (`forms/contact-form/`): props `submitLabel`, `subjectOptions`, `subjectPlaceholder`. h3 `text-xl` "Send a Message", 4 × `FormField required` (name, email, subject Select, message Textarea), `FormSubmit` lg full width with "Sending…" while pending. Success view `role="status"` with "Send another message", which resets the form. `sendContactMessage` is a stub until a backend exists.

Shared data types (`ButtonData`, `CraftCardData`, …) live in `apps/web/app/data/page-content.ts`.

### 3.3 Site data, cards and pages (`apps/web/app/`)

The site is static: sample content lives in typed TS files, with no CMS or backend.

| Path | Holds |
|---|---|
| `data/types.ts` | `Craft` (with `industries`, `certifications` `{name, issuer}` and an optional `method.cta`), `Member` (with an optional `MemberProfile`), `Work`, `Insight` and the profile block types |
| `data/crafts.ts`, `members.ts`, `works.ts`, `insights.ts` | 7 crafts (Software, Cloud, Intelligence, Native, Experience, Delivery, Digital Consultancy), 35 members (5 per craft), 18 works, 23 insights. Images are picsum placeholders |
| `data/queries.ts` | Lookups and relations: by slug, by craft, by member, related works and insights. `getTestimonialsByCraft(craft)` collects work testimonials (tagged with the work's crafts) and member testimonials (tagged with that craft), deduped; `yearsInPractice(member)` counts from the earliest year in the member's experience. Guild-wide aggregates for the listing pages: `getAllTestimonials`, `getTenure(members)` (years per member, longest first), `getGuildIndustries` (industries weighted by project count), `getGuildTechnologies`, `getGuildCertifications` (deduped, partners included), `getClients`, `getGuildFigures` (the headline `Stat[]`) and `getMemberFigures(members)` (members, combined years, technologies, projects, crafts, countries, insights, available now); `memberCountry(member)` |
| `data/page-sections.ts` | `pageSections`: the copy for every row the listing and guild pages add (home, crafts, works, insights, members, guild, philosophy, how-it-works, contact): `SectionCopy` (tag, heading, text), `Step` and `Question` lists, CTAs. Also `industryWeightLabels` for industry `TechCloud`s |
| `data/discovery.ts` | All copy for `/discovery`: banner, fit cards, figures, process steps, deliverables, engagement options and FAQ |
| `data/profile.ts` | `defaultProfile` (the layout for members without their own), `getProfile`, `tabHref`, `tabLabel` |
| `data/imagery.ts` | `rowImages`: the `/imagery/` photos that `RowStack` and detail pages use for image rows |
| `data/filters.ts` | `searchParams` helpers: `param`, `craftParam`, `industryParam`, `industrySlug`, `withQuery`, `craftFilterOptions`, `skillParam`, `membersWithSkill`, `params` (a repeatable parameter), `craftsParam`, `industriesParam`, `technologiesParam`, `skillsParam` (`?skill=`), `countriesParam` (`?country=`), `availabilitiesParam`, `hasAnySkill(member, skills)`, `workTechnologies(work)` (a work's technologies: those of its crafts that a guild member's skills cover), `linkIndustries(items, craft?)`, which links each industry cloud term to `/works?industry=` (keeping the craft only when a work matches both) or, with no works, to a consultation, and `linkTechnologies(items, craft?)`, which links each technology term to `/members?skill=` (a member skill matches by name or as a whole word, "Kafka" in "Apache Kafka"; the tooltip adds the member count) or, with no such member, to the craft's members |
| `data/search.ts` | `searchWorks(works, query)` and `searchMembers(members, query)` (name, role, craft, location, bio, skills, availability): an item matches when every word of the query is in its text (title, client, industry, crafts, technologies, summary, challenge, approach, outcome, results, testimonial), case ignored. A stand-in for the Lucene index that will replace it |
| `data/logos.tsx` | `certificationLogos` (badge mark, handshake for partners) and `clientLogos` (initials until client imagery exists) build `LogoCarousel` items |

App components (default export, `index.ts` barrel):

| Component | Use |
|---|---|
| `cards/craft-card`, `work-card`, `insight-card`, `member-card` | One card per content type, built from `Card` + `CardImage` / `Avatar` + `CardContent` + `CardCtaLink stretched`. `MemberCard` has a `layout` grid · list variant |
| `row-stack` | `RowStack({rows: {key, content}[], images, start?})` puts each row in a `GridRowContainer border="top"` and alternates a plain `background-elevated` row with a `background` row whose `media` is the next image (`start` "plain" by default). `imageMedia(src)` returns one cached `MediaProp` per image for rows built by hand. `page-rows.tsx` builds the rows pages share, each a `ListingSection` with the copy: `statsRow(key, copy, stats, below?)` (`StatList`, optional visual under it), `stepsRow(key, copy, steps, cta?)` (`StepList`, optional line + button), `testimonialsRow(key, copy, testimonials, label)` (`TestimonialCarousel`) and `faqRow(key, copy, questions)` (`FaqList`) |
| `card-pair` | `CardPair({items: [{key, title, content}, {…}]})`: two `Card`s side by side from `lg` (h3 title + content), each a `Reveal`. Used for the toolbox and clients rows and the members tenure meters |
| `foil-icon` | `FoilIcon({icon, strokeWidth?, className})`: a decorative lucide icon whose strokes are painted with the emblem's foil gradient (same stops as `GuildEmblem`, in the icon's 24-unit space). Used by the banner `icon` |
| `people-carousel` | The home `Carousel3D` of craftsman Cards, gliding continuously (10s per card; hover pauses); `slidesPerView?` (3; the craft page uses 1.5 in its narrow column) (Avatar, h3, role, bio, "Explore profile"); `toPerson(member)` maps a `Member`. Used by `PeopleSection` and the craft page |
| `testimonial-carousel` | `Carousel3D` of testimonial Cards, gliding continuously (12s per card, as the home reviews do; hover pauses): quote, Avatar + name + title, and a `ChipList` of the crafts it is tagged with (links to the craft pages). Used by the craft page and `/discovery` |
| `listing-filters` | Client. `ListingFilters` (`label`, `searchLabel`, `placeholder`, `query`, `facets[] {key, label, options, selected}`, `count`) is the `@repo/ui` `FilterPanel` bound to the URL for `/works` and `/members` by the headless `useListingQuery` hook: `?q=` (debounced 300ms) plus one repeatable parameter per facet. Every change does `history.replaceState`: no server request, and a filtered list can still be shared. `useListingParams()` reads the current search params as a record for client listings |
| `shallow-link` | Client. `ShallowLink`, a `linkComponent` for links that only change the current page's query (`FilterBar` chips, `ListingEmpty` reset): a plain click does `history.pushState` (no server request, no prefetch); other paths and modified clicks behave as `NextLink` |
| `works-listing`, `members-listing`, `insights-listing` | Client. The filterable body of `/works`, `/members` and `/insights`, filtering site data from `useListingParams()` in the browser; the pages render the banner and pass images (and, for insights, the server-built topics card) |
| `listing-empty` | `ListingEmpty({title, description?, resetHref, resetLabel})`: an h3 `EmptyState` with a link back to the full listing |
| `data-button` | `DataButton({button})`: a `ButtonData` entry from site data as a `Button` (a link when it has `href`, the icon after the label) |
| `members-directory` | Client. The `/members` `DataTable` (member, craft, years, location, availability, top skills, projects, insights; years descending by default) with a `PreviewDock`: selecting a member opens `/members/[slug]/preview` in a dock tab (up to 4, the oldest drops). Availability shows hours a week ("Part-time · 20 h/week") and sorts by them. Each dock pane has a "Talk to {first}" `ContactLink` beside the full-profile link |
| `embed-links` | Client. Inside an iframe, a plain click on a link navigates the top window instead of the frame |
| `profile/profile-tab-content` | One profile tab's blocks (`member`, `tab`, `border`, `py`, `aside` sticky · static), shared by the profile page and its preview (`border` default none: the tab bar carries the rule): an open main column (`gap-xl`) and, in `sidebar-main`, one fact-sheet `Card` holding every aside block, divided by hairlines and sticky from `lg` below the tab bar (`top-below-tabs`; static in the preview), ending with a "Talk to {first}" `ContactLink`. Every block type works in the aside: card grids become lists of titled links, steps a plain numbered list |
| `article-body` | Renders an insight's blocks (paragraph, h2, list, quote) at `max-w-measure` |
| `profile/profile-header` | Member banner, the same three parts for every member from `lg`: a rectangular portrait that fills the banner's height (3 cols; `member.photo`, or the initials on the aubergine ground), the identity (5 cols: craft `Tag`, name at `text-6xl`, role and location, one-line bio, "Talk to {first}" as the main action (a `ContactLink`: opens the contact popup), availability `Badge` as hours a week, and the member's links as a row of icon links) and the Engineering Ladders `RadarChart` (4 cols, with a link to the framework; each level has a hover description from `data/profile.ts`). `offset` header · none (none drops `pt-header`, for the preview). Stacked below `lg` |
| `profile/profile-tabs` | Client. The profile layout's tab bar (`ProfileTabBar`) sticky under the site header, over the open tab: a new tab slides in from the side of the tab clicked (Motion, off under reduced motion), and if the bar was stuck the page returns to the top of the tab |
| `profile/profile-tab-bar` | Client. The row of profile tabs (`TabNav` of `NextLink scroll={false}`), `current` href; shared by `ProfileTabs` and the preview |
| `preview-expand` | Client. In a dock preview, holds content folded to no height (`grid-rows-[0fr]`, inert); on `PREVIEW_DOCK_EXPAND` for one of its `hrefs` it unfolds over 500ms while the dock grows and scrolls the frame to the top |
| `work-gallery` | Client. The work detail page's `Gallery` drawn with next/image |
| `profile/profile-block` | Renders one `ProfileBlock` for its `placement` (main · aside · full · column). Content blocks: stats, about, skills, experience, links, collaborators, open-to-engagements, featured-work, works-grid, insights-list, testimonials, activity, text, media, quote, `technologies` and `industries` (`MeterList` bars: years per technology, years or works per industry), `ladder` (`RadarChart`), `faq` (`FaqList` of `member.faq` or the block's own items), `gallery` (image grid with captions), `video` (`Video` with controls), `steps` (`StepList`; an even count that does not divide by three goes two by two), `principles` (titled statements under hairlines, in no order). Layout block: `columns` puts two lists of blocks side by side from `md`. Main, full and column blocks are open sections in a `Reveal`: an h3 (`text-2xl`) followed by a hairline and an optional link (About opens with a light lead paragraph; quotes are large light text under a small accent `Quote` icon with an Avatar line for the source). Aside blocks are compact parts of the fact sheet with a small uppercase label. Only work and insight cards are `Card`s |
| `profile/profile-tabs` | Client. The profile's `TabNav`: marks the open tab from the URL and links with `scroll={false}`, so a tab change swaps the blocks under the banner without a reload or a jump |
| `contact-dialog` | Client. `ContactDialogProvider` (in the root layout) holds the one contact popup: a `Lightbox` with the contact form beside the craftsman it goes to (avatar, role, availability, and the members-table facts: craft, years, location, top skills, projects, insights). `ContactLink({member?, inquiry?})` is a real link to `/contact` that opens the popup on a plain click (use it under `Button asChild`); `useContactDialog()` opens it from code. A framed preview posts `CONTACT_DIALOG_OPEN` (through `EmbedLinks`), so the popup covers the page, not the frame |

Profile background presets are utilities in `styles/theme.css`: `profile-aubergine`, `profile-foil-grain`, `profile-blueprint`; `emblem-pattern` is aubergine with a tiled `GuildEmblem`.

Routes:

| Route | Rendering | Content |
|---|---|---|
| `/crafts/[slug]` | static | Banner, then a `RowStack` of: clients (`LogoCarousel` of clients from the craft's works, first so it reads as a trust band); what it covers (CheckList card); "By the numbers" (`StatList` of `credentials` beside a `Card` with the `benchmarks` `MeterList`); credentials (`LogoCarousel` of `certifications`, partners with a handshake mark); toolbox (two Cards side by side: linked "Technologies" and "Industries served" `TechCloud`s); method (`StepList`, plus the `method.cta` line and button when set: Delivery links to `/discovery`); craftsmen (`PeopleCarousel` beside a "Years in the craft" `MeterList` Card); testimonials (`TestimonialCarousel` of `getTestimonialsByCraft`); works; insights; then contact. Each row's lead paragraph is in `craft.sections` |
| `/discovery` | static | Delivery's discovery offer (breadcrumb Home › Delivery › Discovery): banner with "Book a discovery call", then a `RowStack` of who it is for, figures, the four timed steps, deliverables, the team (`PeopleCarousel`), proof (`TestimonialCarousel` + client `LogoCarousel`), case studies, engagement options (three Cards + the call button) and a `FaqList`; then contact. Linked from the Delivery method row and the footer |
| `/` (home) | static | Hero, crafts, people and the other home sections, then a `RowStack` (`start="media"`) of guild figures with a client `LogoCarousel`, and the three latest insights (`CardGrid` of `InsightCard`, "All insights" link); then contact |
| `/crafts` | static | Banner, then a `RowStack` of: the craft grid; guild figures; toolbox (`CardPair` of linked technology and industry `TechCloud`s); how the crafts combine (`StepList`); testimonials; credentials (certification and client `LogoCarousel`s); FAQ; then contact |
| `/guild`, `/guild/philosophy`, `/guild/how-it-works` | static | The history sections, then a `RowStack` (`start="media"`): Guild = figures, credentials (industry `TechCloud` over a certification `LogoCarousel`); Philosophy = standards (one benchmark per craft as a `MeterList`), `PortfolioSection`, testimonials, FAQ; How it works = steps with a contact CTA, `PeopleSection`, FAQ; then contact |
| `/works`, `/works/[slug]` | listing dynamic (`?q=`, repeatable `?craft=`, `?industry=`, `?tech=`), detail static | Listing `RowStack`: clients first (full-width `LogoCarousel` of the clients of the works in the selected crafts, a trust band right after the banner), filtered works (`ListingFilters` toolbar; options within a facet are OR, facets are AND, the search needs every word; the heading reads "X of 18 engagements" while filtered, `EmptyState` when nothing matches), results figures of the shown works, industries (a frameless `TechCloud size="lg"` filling the row, terms link to the filter), testimonials of the shown works, the engagement process (`StepList` + CTA); rows with no data drop out. Case studies; detail = challenge / approach / outcome, engagement `KeyValueList`, team, `StatList` results on an image row, related works, contact with the lead |
| `/insights`, `/insights/[slug]` | listing dynamic (`?craft=`), detail static | Listing `RowStack`: filtered posts, journal figures with a posts-per-craft `MeterList`, the authors `PeopleCarousel`. Blog posts; detail = article body, author card, the craft's figures on an image row, related insights, contact with the author |
| `/members` | dynamic (`?q=`, repeatable `?craft=`, `?skill=`, `?country=`, `?availability=`) | `RowStack`: member figures (`getMemberFigures`), the directory (`ListingFilters` with search and craft, technology, country and availability facets; OR within a facet, AND across; "X of 35 craftsmen" while filtered, `EmptyState` when nothing matches) as a `MembersDirectory` data table with the preview dock, tenure (`CardPair`: "Longest in practice" and "Combined years per craft" `MeterList`s, then a certification `LogoCarousel`), how teams form (`StepList`) and member testimonials |
| `/members/[slug]`, `/members/[slug]/[tab]` | static, `dynamicParams = false` | Member micro-site; the first tab of the profile is at `/members/[slug]`, the others at their kind (`/principles`, `/approach`, `/works`, `/insights`, `/experience`, `/activity`). `alex-rivers` is the showcase profile: every member field set and every block used, across seven tabs |
| `/members/[slug]/preview` | static, `noindex` | The profile's first tab without the site header, contact row or footer; the banner (`offset="none"`) and tab bar are there but folded in `PreviewExpand` until the dock opens the profile, for the `PreviewDock` iframe: `<div data-embed>` makes `globals.css` hide everything outside `main`; `EmbedLinks` sends link clicks to the top window (to the parent `PreviewDock` as a `PREVIEW_DOCK_NAVIGATE` message, so the dock expands and routes client-side) |
| `/contact` | dynamic (`?member=`, `?type=`) | With a member: banner "Talk to {first}" and the form addressed to them; `type` preselects the subject. After the form, a `RowStack` of what happens next (`StepList`), client testimonials and a FAQ |
| `not-found.tsx` | static | Banner "This page is not in the guild" with Home and works links |

`next.config.ts` redirects (308) `/portfolio(/:slug)` → `/works(/:slug)` and `/articles(/:slug)` → `/insights(/:slug)`. The listing pages are dynamic only because they read `searchParams`; a fully static export would need client-side filtering.

---

## 4. Layout patterns (from the templates)

### 4.1 Page skeleton (`layout.tsx`)

```
<html data-theme="dark" class="--font-inter --font-sora">
  <body class="antialiased">
    <a href="#main">Skip to content</a>   hidden above the viewport; slides in on focus
    <SiteHeader/>                          sticky, h-header (64px), glass elevated, bottom border
    <main id="main" class="-mt-header">    first section slides under the header
    <Footer/>                              background, top border, 12-col: 4 | 3 | 3 | 2, then 12
```

The skip link is the first Tab stop: `fixed top-0 left-xs -translate-y-full focus:translate-y-xs bg-surface-raised shadow-overlay`. It moves with a transform, so revealing it causes no layout shift.

### 4.2 Row → column → section nesting

```tsx
<GridRowContainer bgColor="…" border="top" media={…}>   // full-width surface, max-w-container inner grid
  <GridColumnContainer colSpan={12}>
    <XxxSection />                                      // renders <Section py="2xl"> (its own 12-col grid)
  </GridColumnContainer>
</GridRowContainer>
```

Horizontal page padding, on the row's outer div: `px-xs` (8px) below `md`, `px-sm` (16px) from `md`, none from the `container` breakpoint (1360px, `--breakpoint-container`), where the content is the full container width and only the centering margin of a wider viewport shows. Content width: `max-w-container` (1360px), centered. Sections add no horizontal padding of their own.

### 4.3 Section rhythm

| Section kind | Vertical padding | Internal gap |
|---|---|---|
| Hero (Home) | `py-3xl` (128) + `min-h-screen` | `gap-md` |
| Standard banner (Guild) | `pt-header` + `py-xl` (64) | `gap-md` |
| Content sections (text, listings, carousels, contact) | `py-2xl` (96) | `gap-y-md` (24) between heading block and content |
| Two-column rows (text + image, contact) | `py-2xl` from TextSection | `gap-x-xl` (64) between columns, from the breakpoint where they sit side by side |
| Card grids | | `gap-md`; 1 / 2 / 3 per row (base / `md` / `lg`) |
| Text block (Tag → h2 → p → buttons) | | `gap-md`; paragraphs `gap-sm` |
| Cards | `p-md` | `gap-md` |
| Form fields | | `gap-md` between fields; label → input `gap-xs` |

**Gap rule for 12-track grids:** horizontal gaps are added to every track, so a `gap-x-xl` on a 12-column grid eats 11 × 64px. Use `gap-y-*` at every width and add `gap-x-*` only at the breakpoint where columns sit side by side (`md:gap-x-xl`, `lg:gap-x-xl`).

### 4.4 Surface alternation and dividers

- **Home**: hero (`background` + video) → then sections alternate `background-elevated` (plain) and `background` (image media). Every section after the hero has `border="top"` (a foil rule, `rule-foil`).
- **Guild**: banner (`background` + image) → alternating `TextImageSection` (`background-elevated`, image right/left alternating) and `TextBackgroundSection` (`background` + image, centered text), each with `border="top"` except the first one after the banner (no line under the banner, as under the home hero) → closing `ContactSection` on `background` + image (Philosophy adds `PortfolioSection` on elevated; How-it-works adds `PeopleSection` on background + image).
- **Craft, work and insight pages**: banner (image) → plain → image → plain … → contact (image). Craft, listing and contact pages use `RowStack` to keep the order; detail pages pass `imageMedia(rowImages[n])` to their middle row. The row before contact is plain.
- **Home and guild pages**: their own sections end on a plain row, so the added `RowStack` starts with an image row (`start="media"`) and has an even number of rows; How it works ends on an image row, so its stack starts plain and has an odd number. Either way the row before contact is plain.
- Rule observed: **image/video media rows sit on `background`; plain rows sit on `background-elevated`.** Media rows are always dark-palette (see §1).

### 4.5 Heading hierarchy

Levels follow the document outline; visual size is set separately, so a level is never skipped to get a smaller look.

| Level | Used for |
|---|---|
| `h1` | Hero heading, banner title (one per page) |
| `h2` | Section heading inside `TextSection` |
| `h3` | Card titles (`CardContent`, `text-xl`), person name in PeopleSection cards, ProfileCard name (`text-lg`), contact form title (`text-xl`), footer column titles (`text-lg`) |
| `Tag` | Eyebrow above every h1/h2 |
| `p.text-brand-primary.text-sm` | Role / title under names |

### 4.6 Responsive behaviour as built

- Typography scales at `md` (h1–h3).
- Container padding changes at `md`.
- Header: inline nav from `md`; below it a menu button opens a panel of full-width 44px rows. The contact button ("Book a call", or "Talk to {first name}" on a member profile) and the theme toggle stay visible at every width.
- Card grids: 1 → 2 (`md`) → 3 (`lg`) per row.
- Text + image rows: stacked below `md`, 6 / 6 from `md`.
- Banner and background-text columns: full width below `lg`, 8 columns from `lg`.
- Contact columns: 12 → 6 (`lg`).
- Footer columns: 12 → 6 (`sm`) → configured spans (`md`).
- Carousels: 1 slide below `md`, up to 2 at `md`, `slidesPerView` from `lg`.

---

## 5. Interaction states as built

| State | Where it exists |
|---|---|
| Hover | Button (all), interactive Card, CardCtaLink, nav items, dropdown items, footer links, breadcrumb links, theme toggle, form fields (`border-border-strong`) |
| Focus | Global `:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px }` in `theme.css` applies to every focusable element. Do not add `outline-none` / `focus:ring-*`. Form fields also switch to `border-border-strong`; an interactive Card highlights its border while its link has focus |
| Active / pressed | Button `active:translate-y-px` plus a darker active fill per variant |
| Disabled | Button (`disabled` and `aria-disabled`) and form fields: `bg-disabled text-on-disabled`, `cursor-not-allowed` |
| Error / invalid | Schema error for `FormField name` (or an explicit `error`) → control `aria-invalid` → `border-error`, message `p role="alert" text-error`. Errors show after the first submit and clear as the field is corrected. Submit failures show in `FormRootError`. Required fields show a `text-error` `*` |
| Empty / placeholder | `placeholder:text-muted`; Select shows `text-muted` while its empty option is selected |
| Success | ContactSection submitted state (`role="status"`, CheckCircle 52px, `text-brand-primary`, ghost reset button) |
| Reduced motion | Carousel autoplay off, background video replaced by its thumbnail, skip-link transition off |
