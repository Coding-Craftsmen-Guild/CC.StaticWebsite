# DESIGN.md — CC.StaticWebsite

Describes the visual system **as it exists in code**. Every value here is taken from source files.
The intent docs live in `guidelines/`; where they and this file disagree, this file describes what ships.

**Sources of truth**

| What | File |
|---|---|
| Tokens (`@theme`) and theme overrides | `apps/web/styles/theme.css` |
| Element typography (h1–h5, p, span, label, button, inputs) | `apps/web/styles/typography.css` |
| Tailwind entry, `@source` globs | `apps/web/styles/globals.css` |
| Fonts, `data-theme` on `<html>` | `apps/web/app/layout.tsx` |
| Component library (`@repo/ui`) | `packages/ui/src/` (barrel: `index.ts`) |
| App-level section components | `apps/web/app/components/sections/` |

**Reference templates** (visual reference for all new UI):

1. **Home**: `apps/web/app/page.tsx`
2. **Guild content page**: `apps/web/app/guild/page.tsx` (same pattern: `guild/philosophy/page.tsx`, `guild/how-it-works/page.tsx`)

Stack: Next.js 16.5 (App Router), React 19.3, Tailwind CSS **4.3.5** via `@tailwindcss/postcss`, no `tailwind.config`.
`@import "tailwindcss"` is kept, so Tailwind's default palette, numeric spacing scale, shadows and breakpoints are also available. The project tokens below are what the templates use.

---

## 1. Themes

| Theme | How it is applied | Where |
|---|---|---|
| **Light** (default) | Values in the `@theme {}` block; active when `data-theme` is anything other than `dark` | `theme.css` |
| **Dark** | `[data-theme="dark"]` on `<html>` overrides color variables only | `theme.css` |
| **Media zone** (forced dark) | `[data-has-background]` re-declares the dark palette on any `GridRowContainer` that has a `media` prop, in **both** themes | `theme.css`, `grid-row-container.tsx` |

- Initial value: `layout.tsx` renders `<html data-theme="white">`. `white` is not a defined theme, so the page falls through to light.
- Switching: `HeaderThemeToggle` (`packages/ui/src/components/header/header-theme-toggle.tsx`) sets `data-theme` to `light` / `dark` on `document.documentElement`. Not persisted; no `prefers-color-scheme` handling.
- Only **color** tokens change per theme. Spacing, radius, type and layout are shared.
- Brand roles **swap** between themes: purple is `brand-primary` in light, gold is `brand-primary` in dark.

### Media-zone image treatment (`.background-filter`, `theme.css`)

| Theme | Filter on media | Overlay |
|---|---|---|
| Light | `brightness(0.8)` | `::after` gradient, black 40% → 80% (top → bottom) |
| Dark | `grayscale(1) opacity(0.3)` | same `::after` gradient |

---

## 2. Tokens

### 2.1 Colors (per theme)

Use as `bg-*`, `text-*`, `border-*`, with optional opacity `/NN`.

| Token | Role | Light | Dark (and media zones) |
|---|---|---|---|
| `background` | page surface | `#f0edf8` | `#150F2E` |
| `background-elevated` | raised surface (alternate sections, header) | `#ffffff` | `#1E1640` |
| `foreground` | headings, strong text, input text | `#0D0A1A` | `#FFFFFF` |
| `foreground-light` | body text, labels, muted | `#44414e` | `#c7c4e1` |
| `brand-primary` | accents, borders, links, icons | `#4A2D9C` (purple) | `#e8b527` (gold) |
| `brand-primary-light` | hover of primary | `#6B47C4` | `#E0C068` |
| `brand-secondary` | secondary button fill | `#e8b527` (gold) | `#4A2D9C` (purple) |
| `brand-secondary-light` | hover of secondary | `#E0C068` | `#6B47C4` |
| `main` | not themed; used only in `CardImage` placeholder gradient (`to-main`) | `#4A2D9C` | `#4A2D9C` |
| `side` | not themed; not referenced in components | `#e8b527` | `#e8b527` |

**Opacity conventions in use**

| Use | Classes |
|---|---|
| Component border | `border-brand-primary/30` |
| Component border, hover | `hover:border-brand-primary/80` (Card) |
| Section divider (`border="top"/"bottom"`) | `border-brand-primary/50` |
| Inner divider | `border-brand-primary/20` (Reviews card) |
| Tinted fill (icon, tag, avatar, outlined button) | `bg-brand-primary/10` |
| Faint fill (ghost button) | `bg-*/5`, hover `/15` |
| Hover wash (nav items, toggle) | `hover:bg-brand-primary/10` |
| Glass surfaces | `bg-background/80` (Card), `bg-background/90` (nav dropdown), `bg-background-elevated/80` (Header); all with `backdrop-blur-sm` |
| Muted text | `text-foreground-light/70` (dropdown description), `/60` (placeholder), `/50` (copyright, breadcrumb separator) |

**Non-token colors currently in code** (documented, not endorsed): `text-white` (Button filled primary/secondary), `bg-gray-500/20` (Input, Select, Textarea), black gradient in `.background-filter`.

### 2.2 Typography

Families (set in `typography.css` per element, never in components):

| Token | Font | Used for |
|---|---|---|
| `font-sans` | Inter (`--font-inter`, `next/font/google`) | body, p, span, label, button, inputs |
| `font-serif` | Sora (`--font-sora`) | h1–h5 |

Weights: `font-normal` 400, `font-medium` 500, `font-semibold` 600, `font-bold` 700.

Size scale (overrides Tailwind defaults):

| Token | Size / line-height |
|---|---|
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
| `h1` | 4xl (40) | 6xl (72) | bold | foreground | serif |
| `h2` | 2xl (28) | 5xl (48) | semibold | foreground | serif |
| `h3` | xl (22) | 3xl (32) | medium | foreground | serif |
| `h4` | xl (22) | xl | medium | foreground | serif |
| `h5` | lg (18) | lg | medium | foreground | serif |
| `p` | lg (18) | lg | normal | foreground-light | |
| `body` | base (16) | base | normal | foreground-light | |
| `span` | sm (14) | sm | normal | foreground-light | |
| `label` | sm (14) | sm | normal | foreground-light | `letter-spacing: 0.4px` |
| `button` | base (16) | base | semibold | foreground | `letter-spacing: 0.2px` |
| `input, textarea, select` | base (16) | base | normal | foreground | |

Note: paragraphs are 18px by default; body copy inside cards is reduced to `text-sm`.

### 2.3 Spacing

Named tokens (use as `p-*`, `m-*`, `gap-*`, `top-*`, etc.):

| Token | Value |
|---|---|
| `xs` | 8px |
| `sm` | 16px |
| `md` | 24px |
| `lg` | 40px |
| `xl` | 64px |
| `2xl` | 96px |
| `3xl` | 128px |
| `header` | 64px (`h-header`, `pt-header`, `-mt-header`) |

Tailwind's numeric scale (4px base) also appears for small fixed sizes: `py-1`, `gap-1.5`, `w-1 h-1` / `w-1.5 h-1.5` (tag dots), `h-8` / `h-10` (logos), `w-14 h-14` / `w-20 h-20` (avatars), `h-16 w-16`, `h-48` (card image), `bottom-9`, `w-px`.

### 2.4 Radius

| Token | Value | Typical use |
|---|---|---|
| `rounded-none` | 0 | |
| `rounded-sm` | 4px | Button xs, dropdown items |
| `rounded-md` | 8px | Buttons sm/md, inputs, CardIcon, CardImage, nav items |
| `rounded-lg` | 12px | Card, Buttons lg/xl, section images |
| `rounded-full` | 999px | Tag, Avatar |

### 2.5 Shadows and elevation

- **No shadow tokens are defined, and no component uses `shadow-*`.** Swiper slide shadows are disabled.
- Elevation is expressed by: surface color (`background` vs `background-elevated`), 1px `brand-primary` borders at /30–/50, and glass (`/80`–`/90` fill + `backdrop-blur-sm`).

### 2.6 Layout tokens

| Token | Value |
|---|---|
| `max-w-container` | 1280px |
| `h-header` | 64px |

### 2.7 Breakpoints

No custom breakpoints; Tailwind defaults apply: `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
In use: `md` (heading sizes, container padding, footer columns), `sm` (footer columns), `lg` (contact section columns).

### 2.8 Motion

`transition-all duration-200` (Button, Card), `transition-colors` (links, nav, inputs, toggle), `transition-opacity` (nav chevron). Carousel autoplay 3000ms default (Reviews: 5000ms).

### 2.9 Icons

`lucide-react`. Sizes in use: 14 (nav chevron), 15 (CTA arrow, button icons), 16 (select chevron, `w-4 h-4`), 18 (theme toggle), 20 (card icons), 52 (success state).

---

## 3. Component inventory

### 3.1 `@repo/ui` (`packages/ui/src/components/`)

Import everything from `@repo/ui`. All accept `className` (merged last via `cn()`).

| Component | Folder | Variants (CVA) | Key props | Notes |
|---|---|---|---|---|
| `Button` | `button/` | `variant`: filled · outlined · ghost; `color`: primary · secondary · neutral; `size`: xs · sm · md · lg · xl. Defaults: outlined / primary / md | all `<button>` attrs (`color` omitted), `type` defaults to `button`; `forwardRef` | Client. Focus ring `ring-2 ring-brand-primary/50`; `disabled:opacity-50`. Min heights 28/36/44/52/60px (arbitrary). Exports `ButtonVariant`, `ButtonSize`, `ButtonColor` |
| `ButtonsContainer` | `buttons-container/` | `layout`: horizontal · vertical (default horizontal) | div attrs | `flex gap-sm` |
| `Card` | `card/` | `variant`: vertical · horizontal (default vertical) | `children` | Glass: `bg-background/80 backdrop-blur-sm border-brand-primary/30 rounded-lg p-md gap-md`; hover lightens + border /80 |
| `CardIcon` | `card/` | none | `children` (icon) | `p-sm rounded-md bg-brand-primary/10 border-brand-primary/30 text-brand-primary` |
| `CardImage` | `card/` | none | `src?`, `alt?` | `h-48 rounded-md`; plain `<img>`; no `src` → gradient `from-background to-main` + `/imagery/logo.webp` |
| `CardContent` | `card/` | none | `title?`, `description?` | `h4` + `p.text-sm`, `gap-xs` |
| `CardCtaLink` | `card/` | none | `label?` (default "Explore"), `href?` (accepted, unused) | Renders a `<span>`, not a link. `text-sm text-brand-primary` + arrow |
| `Tag` | `tag/` | `variant`: default · small · xsmall | `label` | Pill, uppercase, `tracking-wider`, tinted primary. Leading dot on default/small. small/xsmall use arbitrary sizes (10px / 8px text) |
| `Avatar` | `avatar/` | none | `src?`, `alt?`, `name?` | Circle, initials fallback; size set by consumer (`w-14 h-14`, `w-20 h-20`) |
| `ProfileCard` | `profile-card/` | none | `name`, `role`, `bio?` | Card(horizontal-ish, `p-sm`) + Avatar `w-14` + h5 + label + truncated bio |
| `Breadcrumbs` | `breadcrumbs/` | none | `items: {label, href?}[]`, `linkComponent?` | `text-sm foreground-light`, `/` separators; last item `text-foreground` |
| `GridRowContainer` | `container/` | `bgColor`: none · background · background-elevated (default none); `border`: none · top · bottom (default none) | `media?: MediaProp`, `children` | Full-width row. Inner div: `max-w-container mx-auto px-sm md:px-md grid grid-cols-12` (`className` goes to the inner div). `media` adds `data-has-background` → forced dark palette |
| `GridColumnContainer` | `container/` | none | `colSpan?: 1–12` (default 12) | `col-span-N`, not responsive |
| `Section` | `section/` | `py`: none · xs · sm · md · lg · xl · 2xl · 3xl (default none) | `children` | `<section class="grid grid-cols-12 relative z-20">`. No max-width or horizontal padding of its own |
| `Background` | `background/` | none | `media: MediaProp` | `absolute inset-0 z-10 background-filter`. `MediaProp = {kind:"video", src, thumbnail?} \| {kind:"image", component}` |
| `Video` | `video/` | none | `src`, `thumbnail?`, `autoPlay?`, `muted?`, `loop?`, `playsInline?` | Bare `<video>` |
| `Carousel3D` / `Carousel` | `carousel/` | none | `children[]`, `autoplay?` (true), `autoplaySpeed?` (3000), `slidesPerView?` (3) | Client. Swiper coverflow, `spaceBetween={20}` |
| `Code` | `code/` | none | `children` | Bare `<code>` |
| `Input` | `form/` | `size`: sm · md · lg (default md) | input attrs (`size` omitted); `forwardRef` | Client. `bg-gray-500/20 backdrop-blur-sm border-brand-primary/30 rounded-md`, focus border `brand-primary`. Heights 36/48/56px (arbitrary) |
| `Select` | `form/` | `size`: sm · md · lg | `isEmpty?` (placeholder color); `forwardRef` | Client. Same base as Input + ChevronDown overlay |
| `Textarea` | `form/` | none | textarea attrs; `forwardRef` | Client. Same base as Input, `px-sm py-sm resize-none` |
| `FormFieldset` | `form/` | none | `label?`, `htmlFor?`, `children` | `<fieldset>` + `<label>`, `gap-xs` |
| `Header` | `header/` | none | `children` | Sticky, `z-50`, `bg-background-elevated/80 backdrop-blur-sm`, wraps `GridRowContainer border="bottom"`, `h-header` |
| `HeaderLogo` | `header/` | none | `component`, `title`, `href?`, `linkComponent?` | Logo `h-10` |
| `HeaderNav` | `header/` | none | `children` | `flex gap-xs` |
| `HeaderNavItem` | `header/` | none | `label`, `href?`, `items?: {label, href, description?}[]`, `linkComponent?` | Hover-only dropdown (`group-hover`), glass panel `min-w-[180px]` |
| `HeaderThemeToggle` | `header/` | none | none | Client. Moon/Sun icon, `text-brand-primary` |
| `Footer` | `footer/` | none | `children` | `GridRowContainer bgColor="background" border="top"`, `py-xl gap-x-md gap-y-xl` |
| `FooterColumn` | `footer/` | none | `colSpan?` (default 3) | `col-span-12 sm:col-span-6 md:col-span-N`, `gap-sm` |
| `FooterLogo` | `footer/` | none | `component`, `title` | Logo `h-8` |
| `FooterLinks` | `footer/` | none | `title`, `links[]`, `linkComponent?` | `h5` + `text-sm` links |
| `FooterText` | `footer/` | none | `children` | `p.text-sm` |
| `FooterCopyright` | `footer/` | none | `children` | `text-xs text-foreground-light/50` |
| `cn()` | `lib/utils.ts` | | | `twMerge(clsx(...))` |

Pattern for link-capable components: `linkComponent` prop (pass `next/link`), defaulting to a plain `<a>`. Pattern for images: `component: React.ComponentType<{className}>` (pass a `next/image` wrapper).

### 3.2 App sections (`apps/web/app/components/sections/`)

App-specific compositions of library components. Default export each.

| Section | Props | Structure |
|---|---|---|
| `HeroBannerSection` | `tag`, `heading` (`\n` → `<br>`), `paragraph`, `buttons[]` | `Section py="3xl" min-h-screen text-center`; Tag → h1 → p → buttons, `gap-md`; scroll cue at `bottom-9` |
| `StandardBannerSection` | `breadcrumbs`, `tag`, `title`, `subtitle?`, `buttons?`, `bgImage` | Own `GridRowContainer` (background, media, border top, `pt-header`) → `Section py="xl"` → 8-col column: Breadcrumbs → Tag → h1 → p → buttons, `gap-md` |
| `TextSection` | `tag`, `heading`, `paragraph` (`\n\n` splits `<p>`), `button?`, `py?` (default `2xl`), `textAlign?` left · center | `Section`; Tag → h2 → paragraphs (`gap-sm`) → buttons; `gap-md` |
| `TextImageSection` | TextSection props + `imageSrc`, `imagePosition?` right · left, `bgColor?` (default elevated), `border?` (default none) | Own `GridRowContainer gap-xl`; 6 / 6 columns; image `w-full rounded-lg` |
| `TextBackgroundSection` | TextSection props + `backgroundImageSrc`, `bgColor?` (default background), `border?` (default top) | Own `GridRowContainer` with image media; 8 cols at `col-start-3`; centered TextSection |
| `CardListingSection` | `tag`, `heading`, `paragraph`, `cards[] {icon,title,description}`, `button` | `Section py="2xl" gap-md`; TextSection (`py="none"`) → 12-col grid `gap-md`, cards `col-span-4` → button |
| `PortfolioSection` | same with `cards[] {tag,title,description,image?}` | As CardListing; card = Tag(small, absolute `left-lg top-lg`) + CardImage + CardContent + CardCtaLink |
| `PeopleSection` | `tag`, `heading`, `paragraph`, `people[]` | TextSection → `Carousel3D` of Cards (Avatar `w-20` + h3 + label, bio `text-sm`) |
| `ReviewsSection` | `tag`, `heading`, `paragraph`, `reviews[]`, `reviewerName`, `reviewerTitle` | TextSection → `Carousel3D slidesPerView={2}` of Cards (quote `text-xl font-medium`, divider `border-brand-primary/20`) |
| `ContactSection` | `label`, `headline`, `text`, `submitLabel`, `subjectOptions`, `subjectPlaceholder`, `trustIndicators`, `craftsman?` | Client. `Section py="2xl" gap-xl`; 12 → `lg:col-span-6` ×2: TextSection + ProfileCard + checklist / Card form (FormFieldset×4 + Button lg full width) |

Shared data types (`ButtonData`, `CraftCardData`, …) live in `apps/web/app/data/page-content.ts`.

---

## 4. Layout patterns (from the templates)

### 4.1 Page skeleton (`layout.tsx`)

```
<html data-theme=… class="--font-inter --font-sora">
  <body class="antialiased">
    <SiteHeader/>                 sticky, h-header (64px), glass elevated, bottom border
    <main class="-mt-header">     first section slides under the header
    <Footer/>                     background, top border, 12-col: 4 | 3 | 3 | 2, then 12
```

### 4.2 Row → column → section nesting

```tsx
<GridRowContainer bgColor="…" border="top" media={…}>   // full-width surface, max-w-container inner grid
  <GridColumnContainer colSpan={12}>
    <XxxSection />                                      // renders <Section py="2xl"> (its own 12-col grid)
  </GridColumnContainer>
</GridRowContainer>
```

Horizontal page padding: `px-sm` (16px) below `md`, `px-md` (24px) from `md`. Content width: `max-w-container` (1280px), centered.

### 4.3 Section rhythm

| Section kind | Vertical padding | Internal gap |
|---|---|---|
| Hero (Home) | `py-3xl` (128) + `min-h-screen` | `gap-md` |
| Standard banner (Guild) | `pt-header` + `py-xl` (64) | `gap-md` |
| Content sections (text, listings, carousels, contact) | `py-2xl` (96) | `gap-md` (24) between heading block and content |
| Two-column rows (text + image, contact) | `py-2xl` from TextSection | `gap-xl` (64) between columns |
| Card grids | | `gap-md`, 3 per row (`col-span-4`) |
| Text block (Tag → h2 → p → buttons) | | `gap-md`; paragraphs `gap-sm` |
| Cards | `p-md` (ProfileCard `p-sm`) | `gap-md` |
| Form fields | | `gap-md` between fields; label → input `gap-xs` |

### 4.4 Surface alternation and dividers

- **Home**: hero (`background` + video) → then sections alternate `background-elevated` (plain) and `background` (image media). Every section after the hero has `border="top"` (`brand-primary/50`).
- **Guild**: banner (`background` + image) → alternating `TextImageSection` (`background-elevated`, image right/left alternating) and `TextBackgroundSection` (`background` + image, centered text), all `border="top"` → closing `ContactSection` on `background` + image (Philosophy adds `PortfolioSection` on elevated; How-it-works adds `PeopleSection` on background + image).
- Rule observed: **image/video media rows sit on `background`; plain rows sit on `background-elevated`.** Media rows are always dark-palette (see §1).

### 4.5 Heading hierarchy

| Level | Used for |
|---|---|
| `h1` | Hero heading, banner title (one per page) |
| `h2` | Section heading inside `TextSection` |
| `h3` | Person name in PeopleSection cards |
| `h4` | Card titles (`CardContent`), form card title |
| `h5` | Footer column titles, ProfileCard name |
| `Tag` | Eyebrow above every h1/h2 |
| `label` (`text-brand-primary`) | Role / title under names |

### 4.6 Responsive behaviour as built

- Typography scales at `md` (h1–h3).
- Container padding changes at `md`.
- Footer columns: 12 → 6 (`sm`) → configured spans (`md`).
- Contact columns: 12 → 6 (`lg`).
- Other grids (`col-span-6` text/image, `col-span-4` cards, `col-span-8` banner/background text) use fixed spans with no breakpoint.
- Header nav has no mobile variant.

---

## 5. Interaction states as built

| State | Where it exists |
|---|---|
| Hover | Button (all), Card, CardCtaLink, nav items, dropdown items, footer links, breadcrumb links, theme toggle |
| Focus | Button (`focus:ring-2 ring-brand-primary/50`); Input / Select / Textarea (`focus:border-brand-primary`, `outline-none`). No custom focus style on links, nav items, cards, toggle |
| Active / pressed | none |
| Disabled | Button only (`opacity-50`, `cursor-not-allowed`) |
| Error / invalid | none |
| Empty / placeholder | `placeholder:text-foreground-light/60`; Select `isEmpty` |
| Success | ContactSection submitted state (CheckCircle 52px, `text-brand-primary`) |
