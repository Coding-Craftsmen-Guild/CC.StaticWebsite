# CLAUDE.md — CC.StaticWebsite

## Project Overview

pnpm + Turbo monorepo. Two workspace apps, three packages:

- `apps/web` — Next.js 16 app (App Router, React 19). Entry point for the website.
- `packages/ui` — Shared React component library. All reusable UI lives here.
- `packages/eslint-config` — Shared ESLint rules.
- `packages/typescript-config` — Shared TypeScript configs.

`packages/ui` is consumed in `apps/web` as `@repo/ui`. The web app transpiles it directly (no build step needed for the package).

**Toolchain:** Node 26.15.0 and pnpm 12.29.0, pinned in `mise.toml` (and `packageManager` / `engines` in `package.json`). pnpm is mise's standalone binary (`pnpm`, not `npm:pnpm`: installed through npm, pnpm failed to start on Windows because its install step had not run). `mise.toml` requires mise 2026.10.17 or newer (`min_version`): mise 2026.8.1 rejected the pnpm release attestation. It also defines the tasks:

```bash
mise install            # Node + pnpm
mise run dev            # pnpm install, then turbo → next dev --port 3000
mise run build
mise run start          # build, then next start on port 3000
mise run lint           # eslint --max-warnings 0 in every package
mise run check-types    # web: next typegen && tsc --noEmit
```

Each task runs `pnpm install` first (`deps`). For any other command use `mise exec -- pnpm …`. On this dev box mise is not activated in the shell, so call it as `~/.local/bin/mise`.

Versions: Next 16.5, React 19.3, Tailwind 4.3, react-hook-form 7 + zod 4 + @hookform/resolvers 7 (forms), Motion 15 (`motion`, scroll-in reveals), TypeScript 6.0 (held below 7: `typescript-eslint` and `eslint-config-next` support `<6.1`, and the TS 7 package ships no compiler API, which `next build`'s type check loads), ESLint 9.39 (held below 10: `eslint-config-next`'s react / jsx-a11y / import plugins do not support ESLint 10 yet).

---

## Architecture Rules

**Component placement:**
- If a component could be reused across apps → `packages/ui/src/`
- If it's web-app-specific (e.g., `Background`) → `apps/web/app/components/`

**Exports from packages/ui:**
- All public exports go through `packages/ui/src/index.ts` (barrel file)
- Use named exports. Default exports are re-exported as named in index.ts
- Use `export *` for composite components (e.g., Card and all its sub-components)
- Export prop types alongside components: `export type { FooProps } from "./foo"`

**Path aliases — always use these, never relative cross-package paths:**
- `@repo/ui` → `packages/ui/src/index.ts`
- `@repo/ui/*` → `packages/ui/src/*` (tsconfig path; the package `exports` map resolves `./*` to `./src/*.tsx`)
- `@me*` → `apps/web/*` (web-app-internal, e.g. `@me/app/data/page-content`)

---

## Tailwind Version

This project uses **Tailwind CSS v4+** exclusively. Always write v4-style utilities:
- `bg-linear-to-r` not `bg-gradient-to-r`
- Shadow and radius scales were renamed in v4 (`shadow-sm` → `shadow-xs`); this project uses only its own `shadow-raised` / `shadow-overlay`
- No `tailwind.config.ts` — all theme customization goes in `@theme {}` in CSS
- Opacity modifiers use slash syntax: `bg-brand-primary/50`, `text-foreground/80`
- Do not use v3 `JIT`-only syntax or any utilities removed/renamed in v4

---

## Theme System

Theme defined in `apps/web/styles/theme.css` using Tailwind v4 `@theme {}` block.
CSS variables are automatically available as Tailwind utility classes.

**Themes:** two, dark and light. Color tokens and the two shadows change between them.
- **Dark is the default**: `[data-theme="dark"]` on `<html>` overrides the color variables. Matte aubergine surfaces, gold accent.
- **Light**: the values in `@theme {}`. It applies whenever `data-theme` is not `dark`.
- **Media zones**: `[data-has-background]` re-declares the dark palette and sets `color` again (inherited text colour is a computed value, so text without its own colour class would otherwise keep the light theme's colour on the dark surface). `GridRowContainer` sets it whenever it has a `media` prop, so image/video rows are dark in both themes.
- **Initial value**: `apps/web/app/layout.tsx` renders `data-theme="dark"`. An inline script in `<head>` switches to light before first paint when `localStorage.theme` is `"light"`. `color-scheme` is `light` on `:root` and `dark` in the dark block, so native controls and scrollbars follow the theme. `viewport.themeColor` is the dark background.
- **Switching**: `HeaderThemeToggle` (`@repo/ui`) sets `data-theme`, stores the choice in `localStorage.theme` and updates the `theme-color` meta. It does not read `prefers-color-scheme`.
- **Brand roles swap**: purple is `brand-primary` in light, gold is `brand-primary` in dark.

Per-theme values for every token: `DESIGN.md` §1–2.

**Never hardcode colors, spacing, radius, or font sizes. Always reference theme tokens.**

### Token Categories

**Colors** — use as `text-{token}`, `bg-{token}`, `border-{token}`:
- `background` — page background
- `background-elevated` — alternate sections, header
- `surface-raised` — menus, mobile nav panel
- `foreground` — primary text
- `foreground-light` — body / secondary text
- `muted` — hints, placeholders, copyright, separators
- `brand-primary` — accent text color (purple in light, text gold in dark)
- `brand-primary-light` — lighter variant of primary
- `brand-secondary` — secondary brand color
- `brand-secondary-light` — lighter variant of secondary
- `on-brand-primary` / `on-brand-secondary` — text on a filled brand surface
- `border` / `border-strong` — form control borders; hover/focus border
- `hairline` — decorative edges: avatar ring, dividers inside a card
- `foil-deep` / `foil` / `foil-bright` — stops of the foil gradient (purple in light, gold in dark), used by the utilities `bg-foil` (fill or clipped text), `edge-foil` (1px outline that follows the radius) and `rule-foil` (straight border line)
- `focus` — the global `:focus-visible` outline
- `field` — form control fill
- `error` / `success` — validation and status
- `disabled` / `on-disabled` — disabled fill and text
- `media-scrim` / `media-scrim-strong` — not themed; for the `.background-filter` overlay and the `Lightbox` scrim

**Accent budget:** the accent is rare. Foil is only for the emblem, the Tag rule, the main-action button (foil outline and foil label, one per screen) and the line between page rows (`GridRowContainer border`). Accent text (`text-brand-primary`) is for Tag labels, outlined buttons and small icons. Cards have a thin accent edge (`border-brand-primary/30`); avatar rings and dividers inside cards use `border-hairline`; roles and meta use `text-muted`; card links are `text-foreground-light` and turn accent on hover. No tinted accent fills behind content.

Opacity variants are supported: `brand-primary/30`, `surface-raised/80`, etc. Never use Tailwind palette colors (`white`, `gray-*`).

**Typography sizes** — use as `text-{size}`:
`2xs` (11px), `xs` (12px), `sm` (14px), `base` (16px), `lg` (18px), `xl` (22px),
`2xl` (28px), `3xl` (32px), `4xl` (40px), `5xl` (48px), `6xl` (72px), `7xl` (96px)

**Font families** — use as `font-sans` / `font-serif`:
- `font-sans` → Inter (body text)
- `font-serif` → Sora (headings)

**Font weights** — use as `font-light`, `font-normal`, `font-medium`, `font-semibold`, `font-bold`. Display headings are light (h1 300, h2 and h3 400); do not bold them.

**Tracking** — `tracking-display` (-0.02em, h1/h2) and `tracking-label` (0.2em, uppercase labels: Tag, wordmark)

**Spacing** — use as `p-{token}`, `m-{token}`, `gap-{token}`:
`2xs` (4px), `xs` (8px), `sm` (16px), `md` (24px), `lg` (40px), `xl` (64px), `2xl` (96px), `3xl` (128px), `header` (64px — `h-header`, `pt-header`, `-mt-header`)

**Control heights** — use as `h-control-{size}` / `min-h-control-{size}`: `xs` (28px), `sm` (36px), `md` (44px), `lg` (52px), `xl` (60px). Buttons and form controls use these; `md` is the minimum touch target.

**Shadows** — `shadow-overlay` (dropdowns, mobile nav panel, skip link) and `shadow-raised` (not used at the moment); each has a dark value. Do not use Tailwind's default `shadow-*` scale. Elevation comes first from surface color (`background` → `background-elevated` → `surface-raised`).

**Glass** — a translucent fill plus `backdrop-blur-sm`: the sticky header (`bg-background-elevated/80`), every `Card` (`bg-background/80`) and the main-action button (`bg-background/60`). The `Lightbox` scrim is blurred too (`bg-media-scrim-strong`). Menus, tags and form controls are solid.

**Border radius** — one corner for every box: `rounded-sm` (2px). `rounded-full` is for circles only (avatars); `rounded-none` is 0. Tailwind's own scale is cleared, so `rounded-md` / `rounded-lg` do not exist.

**Layout** — special utility classes:
- `container:` breakpoint → `85rem` (1360px): the viewport fits `max-w-container`; the page gutter is 0 from here.
- `max-w-container` → `1360px` — the standard max-width constraint for all page content. Never use `max-w-[1360px]` or any other arbitrary max-width. New design tokens go in `@theme {}` in `apps/web/styles/theme.css`.
- `max-w-measure` → `60ch` — line length for long-form paragraphs.
- `max-w-video-frame` → the widest 16:9 frame that fits the viewport height (video popup).
- `min-w-menu` → `180px` — nav dropdown and `MultiSelect` panel width.
- `max-h-listbox` → `320px` — tallest `MultiSelect` option list before it scrolls.
- `h-dock` → `min(480px, 50dvh)` — open `PreviewDock` height until the visitor drags it; the dock then sets `--spacing-dock` on `<html>` itself.
- `top-below-tabs` → the site header plus the sticky profile tab bar: where the profile's sticky aside stops.

**Scrollbars** — `theme.css` makes every scrollbar thin with a `border-strong` thumb (`@layer base`). Rows that scroll sideways (tab strips) use `scrollbar-none`, which also clips vertical overflow so a 1px border overhang never adds a vertical scrollbar.

**Focus** — `theme.css` sets a global `:focus-visible` outline (`2px solid var(--color-focus)`, offset 2px). Never add `outline-none` or a `focus:ring-*` replacement in components. The one exception lives in `theme.css` too: an element with `tabindex="-1"` (focus moved there by script, such as the contact form's "sent" panel) shows no outline. Do not make a mouse-only hint (a chart point, a tooltip trigger) focusable just to show it; put its text in the accessible name instead.

**Cursor** — `theme.css` gives every control the pointer in `@layer base` (buttons, `summary`, checkbox/radio labels, selects, `role` button/tab/option/switch…) and `not-allowed` when disabled; links have it natively. Do not add `cursor-pointer` per component; a `cursor-*` utility still wins where another cursor is meant (`cursor-row-resize` on the dock grip).

---

## Component Authoring Rules

**File naming:** kebab-case, lowercase single-word or hyphenated (`button.tsx`, `card-grid.tsx`, `use-listing-query.ts`, `card.stories.tsx`).
**Component naming:** PascalCase (`Button`, `CardIcon`).
**Props:** Interface named `{Component}Props`, defined before the component. Component declared as `const Name: React.FC<Props>`. All exports collected at the bottom of the file.

**Folder structure:** Every component lives in its own folder. The component logic goes in `{component-name}.tsx`. The folder's `index.ts` is a simple re-export barrel — no logic allowed there.

```
hero-banner/
├── hero-banner.tsx   ← component logic
└── index.ts          ← export { default } from "./hero-banner";
```

This applies to both `packages/ui/src/components/` and `apps/web/app/components/`. The barrel differs:
- `apps/web/app/components/**/index.ts` — `export { default } from "./x";` (app sections are default exports).
- `packages/ui/src/components/**/index.ts` — named re-exports: `export * from "./x";` or `export { X, xVariants } from "./x"; export type { XProps } from "./x";`. A folder may hold several files (`card/`, `header/`, `footer/`, `form/`, `container/`).

```typescript
interface FooProps {
  children: React.ReactNode;
  variant?: "default" | "outlined";
  className?: string;
}

const Foo: React.FC<FooProps> = ({ children, variant = "default", className }) => {
  // ...
};

export { Foo };
export type { FooProps };
```

**Styling rules:**
- Tailwind utility classes first. Never inline styles.
- Use `cn()` from `../../lib/utils` inside packages/ui, or `@repo/ui` from consumers. See cn() section.
- No CSS Modules unless absolutely necessary for third-party library overrides.
- Every component with more than one visual state MUST use CVA (see CVA section below).
- **Typography is global — never set font families in component classNames.** `typography.css` defines fonts for all semantic HTML elements (`h1`–`h5`, `p`, `label`, `button`, `input`, `textarea`, `select`, etc.). Use the correct HTML element and inherit automatically. Only override `text-{size}` or `text-{color}` when the typography default doesn't fit the context — and keep even those overrides to a minimum.

**Refs (React 19):** `ref` is an ordinary prop. Declare it in the props interface (`ref?: React.Ref<HTMLInputElement>`) and keep `React.FC<Props>`; never use `forwardRef`. A component that clones its child (`Button asChild`) leaves `ref` inside `...props` instead of destructuring it (the `react-hooks/refs` lint rule).

**Composition over flags:** optional parts are slots (`actions`, `fallback`, `icon`, `action`) or sub-components (`CardSection`, `CardMeta`, `CardOverlay`), not booleans. Controlled UI lives in `packages/ui`; where its state lives (URL, server) is decided in the app by a headless `use*` hook (`useListingQuery`).

**HTML attribute conflicts with CVA variant names:** If a CVA variant name conflicts with a native HTML attribute (e.g. `color` on `ButtonHTMLAttributes`), use `Omit<ElementHTMLAttributes, "conflicting-key">` in the props interface.

**Client components:** Add `"use client"` only when needed (interactivity, hooks). Prefer server components by default.

**Accessibility:** Always include `aria-label` on non-text interactive elements. Use semantic HTML. Decorative icons get `aria-hidden="true"`. Navigation is a link, never a `<button>`: use `<Button asChild><NextLink …/></Button>`. Respect `prefers-reduced-motion` (`usePrefersReducedMotion` in `packages/ui/src/lib/use-reduced-motion.ts`).

**Stories, not tests.** Every component in `packages/ui` that is part of the catalog has a colocated CSF3 story file; there are no unit tests for now (decision of 2026-12-16). See Storybook below.

---

## CVA — Component Variants

Every component with more than one visual state MUST use `cva`. No ternaries, template literals, or bare `clsx` for variant logic.

- Variant keys must map to theme tokens — never hardcode colors or sizes.
- The `cva` call lives in the component file, exported as `{componentName}Variants`.
- `defaultVariants` must always be explicitly set.
- Use `compoundVariants` only for styles that cannot be expressed in a single variant axis.
- Use `VariantProps<typeof xVariants>` for TypeScript props.

**Canonical pattern:**

```typescript
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@repo/ui'

const buttonVariants = cva(
  'base-classes-here',
  {
    variants: {
      intent: {
        primary: 'bg-brand-primary text-foreground',
        secondary: 'bg-brand-secondary text-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
      },
      size: {
        sm: 'h-8 px-sm text-sm',
        md: 'h-10 px-md text-base',
        lg: 'h-12 px-lg text-lg',
      },
    },
    defaultVariants: {
      intent: 'primary',
      size: 'md',
    },
  }
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  className?: string
}

const Button: React.FC<ButtonProps> = ({ intent, size, className, ...props }) => {
  return <button className={cn(buttonVariants({ intent, size }), className)} {...props} />
}

export { Button, buttonVariants }
export type { ButtonProps }
```

**Arbitrary pixel sizes:** Allowed in variant definitions only when no theme spacing/sizing token covers that exact value. Always check theme.css first. Mark every kept arbitrary size with a comment: `// no theme token for this size`. Arbitrary color values are never allowed — always use theme tokens.

---

## cn() — Class Merging Utility

- Location: `packages/ui/src/lib/utils.ts`
- `cn()` is the ONLY way to compose class names in this project.
- Always pass the consumer's `className` prop as the last argument to `cn()`.
- Never concatenate classes with template literals or string joins.
- Import path inside `packages/ui`: `./lib/utils` (relative) or via barrel re-export.
- Import path from `apps/web` or any consumer: `import { cn } from '@repo/ui'`.

```typescript
// packages/ui/src/lib/utils.ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

---

## Theme-Based Components — First Priority

Every component in `packages/ui` must consume theme tokens. Never hardcode values.

```tsx
// Correct — tokens via Tailwind utilities
<div className="bg-background-elevated border border-brand-primary/30 rounded-sm p-md">

// Wrong — hardcoded values
<div style={{ backgroundColor: "#1E1640", borderRadius: "12px", padding: "24px" }}>
```

### Section Layout Pattern

Every page row is built from three `@repo/ui` components, nested row → column → section:

- **`GridRowContainer`** (`components/container/grid-row-container.tsx`) — full-width outer surface. Owns `bgColor`, `border` and `media`. Its outer div holds the page gutter (`px-xs md:px-sm container:px-0`: 8px on phones, 16px on tablets and small laptops, none from the `container` breakpoint (1360px), where the content is the full 1360px wide); its inner div owns the constraint and grid: `max-w-container mx-auto grid grid-cols-12`. `className` is applied to that **inner** div. With `media` it renders `Background`, adds `overflow-clip` (not `overflow-hidden`, which would stop the media's scroll-driven drift), and sets `data-has-background`, which forces the dark palette.
- **`GridColumnContainer`** (`components/container/grid-column-container.tsx`) — column span on the row grid. Responsive: a number N < 12 is full width below `md` and N columns from `md`; an object sets breakpoints (`{ base: 12, lg: 8 }`).
- **`Section`** (`components/section/section.tsx`) — `<section class="grid grid-cols-12 relative z-20">` plus `py`. It has no max-width or horizontal padding; those come from `GridRowContainer`.

```tsx
// Page level (templates: apps/web/app/page.tsx, apps/web/app/guild/page.tsx)
<GridRowContainer bgColor="background-elevated" border="top">
  <GridColumnContainer colSpan={12}>
    <CardListingSection {...props} />  {/* renders <Section py="2xl"> */}
  </GridColumnContainer>
</GridRowContainer>

// Inside an app section component
<Section py="2xl" className="gap-md">
  <GridColumnContainer colSpan={12}>…</GridColumnContainer>
</Section>

// With image background. Define the media outside JSX so the reference is stable.
// In apps/web use next/image; packages/ui has no dependency on it.
const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={className} src={bgImage} alt="" />
  ),
};

<GridRowContainer bgColor="background" border="top" media={contactMedia}>
  <GridColumnContainer colSpan={12}>
    <ContactSection {...contactProps} />
  </GridColumnContainer>
</GridRowContainer>
```

Some app sections own their row: `StandardBannerSection`, `TextImageSection` and `TextBackgroundSection` render their own `GridRowContainer`. Use them directly at page level without a wrapper (see `DESIGN.md` §3.2).

**`GridRowContainer` props:**
- `bgColor` — `"none"` (default) | `"background"` | `"background-elevated"`.
- `border` — `"none"` (default) | `"top"` | `"bottom"`. Both draw a 1px foil rule (`rule-foil`).
- `media` — `MediaProp` discriminated union: `{ kind: "video"; src: string; thumbnail?: string }` or `{ kind: "image"; component: React.ComponentType<{ className?: string }> }`.
- `className` — merged onto the inner `max-w-container` grid div.

**`GridColumnContainer` props:**
- `colSpan` — `ResponsiveColSpan`: `1`–`12` (default `12`), or `{ base?, sm?, md?, lg? }` with each value `1`–`12` (`base` defaults to 12). Helpers live in `packages/ui/src/lib/col-span.ts`.
- `className`.

**Gaps on 12-track grids:** `gap-x-*` is added between all 12 tracks, so a large horizontal gap squeezes columns on small screens. Use `gap-y-*` at every width and add `gap-x-*` only from the breakpoint where columns sit side by side (`md:gap-x-xl`, `lg:gap-x-xl`).

**`Section` props:**
- `py` — `"none"` (default) | `"xs"` | `"sm"` | `"md"` | `"lg"` | `"xl"` | `"2xl"` | `"3xl"`. Below `md`, `2xl` renders as `xl` and `3xl` as `2xl`, so long pages are shorter on phones.
- `className` — merged onto the `<section>` grid.

### Image Component Pattern

`ImageMedia` uses `component: React.ComponentType<{ className?: string }>`. Background passes its own `className` to the component for sizing and filter. The component must be defined **outside** the JSX tree (not inline) to avoid re-creating it on every render.

`packages/ui` has no dependency on `next/image`. In `apps/web`, always use `next/image` as the component for automatic optimization.

```tsx
// apps/web — preferred pattern with next/image:
const BgImage = ({ className }: { className?: string }) => (
  <NextImage src={bgImage} alt="" fill className={cn("object-cover", className)} />
);
media={{ kind: "image", component: BgImage }}

// packages/ui consumers without next/image (e.g. plain img):
const BgImage = ({ className }: { className?: string }) => (
  <img src={bgImage} alt="" className={className} />
);
media={{ kind: "image", component: BgImage }}
```

Export `MediaProp`, `ImageMedia`, `VideoMedia` from `@repo/ui` for typed consumers.

### Current Component Status

Everything exported from `packages/ui/src/index.ts`. Full props and classes: `DESIGN.md` §3.1.

| Component | Folder | Notes |
|-----------|--------|-------|
| Button | `button/` | `variant` filled/outlined/ghost × `size` xs–xl × `color` primary/secondary/neutral, `glass` bool; defaults outlined/md/primary/false; filled primary is the main action (one per screen): glass fill, foil outline, foil label wrapped in a `<span>` (`buttonLabelVariants`); outlined has no fill; `asChild` renders the child link with button styles; `ref` prop; not a client component |
| ButtonsContainer | `buttons-container/` | `layout` horizontal/vertical; `flex gap-sm` |
| Card | `card/` | Composite: Card (glass: `bg-background/80 backdrop-blur-sm`, `border-brand-primary/30`; `variant` vertical/horizontal, `interactive` bool), CardIcon (bare accent icon), CardImage (`fallback` slot), CardContent (`as` heading, default h3), CardCtaLink (real link when `href` is set; `context` sr-only suffix; `stretched` makes the card clickable; `linkComponent`), CardSection (titled part; consecutive sections split by a hairline), CardMeta (uppercase fact line), CardOverlay (labels over the image, pointer-transparent) |
| CardGrid | `card-grid/` | `<ul>` 12-col grid of cards; `columns` 1/2/3; each `<li>` a `Reveal` staggered by column, cards fill their cell |
| Tag | `tag/` | Wide-tracked uppercase label; `variant` default (with a short foil rule) / small (label plate for use over images) |
| Avatar | `avatar/` | `role="img"` span, image or initials; `size` xs–4xl (default md) sets diameter and initials size together; exports `AvatarSize` |
| ProfileCard | `profile-card/` | Compact craftsman card: Avatar + name/role/bio; `as` heading (default h3) |
| Breadcrumbs | `breadcrumbs/` | `items: {label, href?}[]`, `linkComponent?`; `<ol>`, last item `aria-current="page"` |
| Carousel3D | `carousel/` | Swiper 3D coverflow + A11y; `autoplay` default false, pause button and reduced-motion handling when on; `continuous` makes it a linear non-stop glide (every autoplaying carousel in the app uses it); `label` |
| Code | `code/` | Minimal `<code>` wrapper |
| Video | `video/` | HTML5 video wrapper; `controls` shows the player controls |
| Background | `background/` | Absolute media overlay with `.background-filter`. `media: MediaProp`: video renders inline, image renders `media.component` with className injected |
| GridRowContainer | `container/` | Full-width row: `bgColor`, `border` (a foil rule), `media`; inner `max-w-container` 12-col grid |
| GridColumnContainer | `container/` | `colSpan` 1–12 or responsive object |
| Section | `section/` | `<section>` 12-col grid + `py` |
| Input | `form/` | `bg-field border-border`, `aria-invalid:border-error`; `size` sm/md/lg (`h-control-*`); `ref` prop |
| Textarea | `form/` | Same base as Input; `resize` none/vertical; `ref` prop |
| Select | `form/` | Same base as Input + ChevronDown overlay; `size` sm/md/lg; muted while the empty option is selected (CSS, no prop); `ref` prop |
| Form | `form/` | `form` from `useZodForm`, `onSubmit(values)`; `FormProvider` + `<form noValidate>`; a throw from `onSubmit` becomes the `root.submit` error |
| FormField | `form/` | Label + one control + `hint` / `error`; wires `id`, `required`, `aria-describedby`, `aria-invalid`; with `name` inside `Form` it registers the control and shows its schema error |
| FormSubmit | `form/` | Submit `Button`; disabled + `aria-busy` while submitting; `pendingLabel` |
| FormRootError | `form/` | Form-level / submit error, `role="alert"` |
| FormFieldset | `form/` | `<fieldset>` + `<legend>` for groups |
| Header, HeaderLogo, HeaderNav, HeaderNavItem, HeaderThemeToggle | `header/` | Sticky glass header in a `GridRowContainer border="bottom"`; HeaderLogo takes a mark, an optional `title` / `subtitle` wordmark and a `label` (the site shows the mark alone); HeaderNav has `actions` and a mobile menu panel below `md`; HeaderNav renders a `<ul>`, each HeaderNavItem an `<li>` with `current` page/section (`page` sets `aria-current`); nav items open by hover, keyboard or tap; below `md` each row, the menu arrow, the theme toggle and the menu button are 44px targets, and several submenus can be open at once; theme toggle |
| Footer, FooterColumn, FooterLogo, FooterLinks, FooterText, FooterCopyright | `footer/` | Footer in a `GridRowContainer bgColor="background" border="top"`; FooterColumn takes a responsive `colSpan`; FooterLinks `as` heading (default h3) |
| useZodForm | `lib/use-zod-form.ts` | `useForm` + zod resolver; validate on submit, re-validate on change, focus first error |
| validation rules | `lib/validation.ts` | `requiredText`, `optionalText`, `emailAddress`, `requiredChoice`, `requiredCheckbox` |
| Lightbox | `lightbox/` | Modal media popup on a native `<dialog>`: `open`, `onClose`, `label`; dark scrim, foil-edged frame, close button, Escape and scrim click close it; Motion animates it; children mounted only while open; client component |
| Reveal | `reveal/` | `motion.div` (Motion library) that fades up once when scrolled into view; `step` 0–5 staggers, `as` div/li/h2; client component |
| StackedSection | `stacked-section/` | Wraps a full-width page section so it stays in place while the next slides up over it and darkens as it is covered; a section taller than the screen sticks by its bottom edge; from `md` up, off under reduced motion; client component |
| Badge | `badge/` | Status line with a dot; `tone` neutral/positive/accent; distinct from Tag |
| Chip, ChipList | `chip/` | Bordered label for skills and filters; a link with `href`, `selected` sets `aria-current` |
| AvatarGroup | `avatar-group/` | Row of Avatars with "+N" past `max`; `size` sm/md/lg; people with `href` are links |
| StatList | `stat-list/` | `<dl>` of big values and small labels; `layout` columns (default; `columns` 2/3/4, values over labels) / rows (narrow columns and asides: one figure per row, values aligned with the label beside each); values count up |
| CountUp | `count-up/` | Counts the first number in a string up once in view (prefix, suffix, decimals kept); sr-only final value; inherits its parent's type (not the global `span` style); client |
| KeyValueList | `key-value-list/` | `<dl>` rows; `layout` inline/stacked; the last row has no rule (the card edge closes it) |
| Gallery | `gallery/` | A few thumbnails (`visible`, default 5; the first one large, the last says "+N") that open a `Lightbox` slideshow with previous/next and arrow keys; `renderImage` draws each picture (next/image in the app); client |
| Timeline | `timeline/` | `<ol>` with a rail; `title` is a ReactNode |
| TechCloud | `tech-cloud/` | The one word cloud (technologies, industries): names only, `weight` 1–3 sets size and tone, `size` md/lg (lg fills a row without a card), terms float; `detail` + `cta` in a hover/focus tooltip; `href` + `linkComponent` make terms links; `<ul aria-label>` |
| MeterList, toMeters | `meter-list/` | `<dl>` of labelled values with a thin accent bar (0–100, 5% steps; the bar sits in the `dd`); value counts up, bar grows in. `toMeters(sources {label, amount, display}[])` scales amounts to the largest |
| RadarChart | `radar-chart/` | SVG radar of one profile: `axes {label,value,display?,description?}`, `max` (5), `label`; every axis labelled with name and level; an axis with a `description` shows it in a tooltip on hover and puts it in the axis's accessible name (axes are not focusable, so a click leaves no focus box); client |
| StepList | `step-list/` | Numbered `<ol>` of steps; `columns` 2/3/4 |
| LogoWall | `logo-wall/` | Grid of bordered cells (mark, name, detail); `columns` 3/4/6. Not used by the app now |
| LogoCarousel | `logo-carousel/` | Certifications, partners and clients: `Carousel3D continuous` of logo cells; `bleed` runs it full viewport width with faded edges |
| FaqList | `faq-list/` | Native `<details>` accordion; `as` heading level |
| TabNav | `tab-nav/` | `<nav>` of links with `aria-current`; tabs are pages; scrolls sideways with a hidden scrollbar; `actions` slot |
| ViewToggle | `view-toggle/` | Segmented links (grid / list); not used by the app now |
| EmptyState | `empty-state/` | Icon, heading, text and one action for empty listings |
| SearchInput | `search-input/` | `Input type="search"` with a Search icon; `label` is the `aria-label` (and default placeholder); `ref` prop |
| MultiSelect | `multi-select/` | Dropdown of checkboxes with a search box for one facet: `label`, `options {value,label,count?}`, `value[]`, `onChange`; trigger shows the selection; Escape / click outside close it; client |
| FilterPanel | `filter-panel/` | Controlled `<search>` landmark: SearchInput, one MultiSelect per facet (`facets {key,label,options}`, `selection`, `onFacetChange`), Clear filters (focus back to search); `count` 3/4; `pending`; client |
| FilterBar | `filter-bar/` | Single-choice filters as links (`options {label,href,selected}`), `actions` slot; server component |
| DataTable | `data-table/` | Sortable table: `columns {key,header,cell,sortValue?,align?,hideBelow?,rowHeader?}`, `rows`, `getRowKey`, `isRowSelected?`, `defaultSort?`; sr-only caption; client |
| PreviewDock | `preview-dock/` | Bottom panel of tabbed iframe previews with a full-page link, Compare (side by side), Minimize, Close all; portal; `data-preview-dock` drives scroll padding; `itemActions` adds actions to a pane header; the top edge drags (or arrow keys) to resize it, double-click resets; `onNavigate` makes the full-page link (and `PREVIEW_DOCK_NAVIGATE` messages from its iframes) grow the dock up to the site header, posting `PREVIEW_DOCK_EXPAND` to that pane's page, then route client-side; client |
| plural, resultCount | `lib/format.ts` | "3 works"; "3 of 12 works" while filtered |
| DefaultLink | `lib/link.tsx` | Plain `<a>` fallback for every `linkComponent` prop; exports `LinkComponent`, `LinkComponentProps` |

App building blocks in `apps/web/app/components/`: `ListingFilters` + `useListingQuery` (`FilterPanel` bound to the URL with `history.replaceState`, no server request) and `useListingParams` (current params for client-side filtering), `ShallowLink` (query-only links via `history.pushState`), `WorksListing` / `MembersListing` / `InsightsListing` (filterable page bodies, filtered in the browser), `ListingEmpty` (empty listing with a reset link), `DataButton` (a `ButtonData` entry as a `Button`), `ContactDialogProvider` + `ContactLink` (the contact popup: a link to `/contact` that opens the form in a `Lightbox` on a plain click, also from inside a dock preview; the provider wraps the header too; below `lg` the popup shows the form right after the name; a draft is kept for the browser session through `ContactForm draftKey`). `SiteHeader` shows one contact button at every width: "Talk to {first name}" on a member profile, "Book a call" elsewhere; the nav therefore has no Contact link.

When to use which, and what not to use them for: the catalog in `.claude/skills/react-component-standards/SKILL.md` §7.

Removed: `Image` (replaced by `ImageMedia.component`), the app copies of `card-grid` and `filter-bar` (now in `@repo/ui`), `Container` / `GridContainer` (replaced by `GridRowContainer` + `GridColumnContainer` + `Section`), the `Carousel` alias, Tag `xsmall`, Select `isEmpty`.

### Storybook

Storybook (11, `@storybook/react-vite` + `@storybook/addon-a11y`) lives in `packages/ui` only. Run `pnpm --filter @repo/ui storybook` (port 6006) or `pnpm --filter @repo/ui build-storybook` (output `packages/ui/storybook-static`, gitignored).

- `.storybook/preview.tsx` loads the web app's `theme.css` + `typography.css` (through `storybook.css`) and Inter/Sora, and has a **Theme** toolbar (dark default, light) that sets `data-theme`. `staticDirs` serves `apps/web/public`, so `/imagery/...` works.
- Stories are colocated (`button/button.stories.tsx`); cross-component patterns go in `packages/ui/src/stories/` (e.g. `filterable-listing.stories.tsx`: filters + count + card grid + empty/error). Sample data: `src/stories/fixtures.ts`.
- CSF3: `const meta = {…, tags: ["autodocs"]} satisfies Meta<typeof X>; export default meta; type Story = StoryObj<typeof meta>;`. Story names: `Default`, then those that apply of `WithSlotsAndActions`, `Loading`, `Empty`, `Error`, `Disabled`, `PartialDraftData`.
- Controlled components render through a stateful wrapper in the story file. Stories never import from `apps/web` or need `next/*`.
- The a11y addon runs with `test: "error"`: every story must pass axe in both themes.

Full conventions: `.claude/skills/react-component-standards/SKILL.md` §8.

### Definition of Done

A component change is done when: it sits in the right package and is exported with its prop types; every call site is migrated and duplicates are deleted; roles, keyboard behavior, focus and edge states are unchanged unless intended; a `packages/ui` catalog component has its stories; `pnpm check-types`, `pnpm lint` and `pnpm --filter @repo/ui build-storybook` pass from `src/` and the a11y panel is clean in both themes; this file, `DESIGN.md` §3 and the skill catalog are updated. Details: the skill §9.

### Forms

Every form uses react-hook-form + zod through `@repo/ui`. Never hand-roll validation state, `useState` per field, or a native-validation-only form.

- One folder per form in `apps/web/app/components/forms/<name>-form/`: `<name>-form-schema.ts` (zod schema from the `@repo/ui` rules + types + defaults), `send-<…>.ts` (the submit call; throw on failure), `<name>-form.tsx` (client component), `index.ts`.
- Field messages live in the schema, written as instructions ("Enter your email address."). Add a shared rule to `packages/ui/src/lib/validation.ts` when a second form needs it.
- Sections that contain a form stay server components; only the form file is `"use client"`.

```tsx
const form = useZodForm(createContactFormSchema(subjectOptions), { defaultValues: CONTACT_FORM_DEFAULTS });

<Form form={form} onSubmit={sendContactMessage}>
  <FormField name="email" label="Email" required>
    <Input type="email" autoComplete="email" />
  </FormField>
  <FormRootError />
  <FormSubmit pendingLabel="Sending…">Send</FormSubmit>
</Form>
```

Inside `packages/ui`, form components read form state with `useFormState({ control })`, not `form.formState` from context: the React Compiler memoizes `<FormProvider {...form}>`, so state read through context goes stale.

### Motion

Easing: `theme.css` makes every `transition-*` utility ease out (`cubic-bezier(0.25, 1, 0.5, 1)`, 250ms by default); Motion components take `EASE_OUT`, `ENTRANCE_SECONDS` and `STEP_SECONDS` from `packages/ui/src/lib/motion.ts`. `CountUp`, the `MeterList` bars, the `TechCloud` float and `Carousel3D continuous` are the other built-in animations.

Two scroll effects, both off or reduced under `prefers-reduced-motion`:

- **Background drift** — automatic for every media row: the image or video moves against the scroll. CSS only (`animation-timeline: view()` in `apps/web/styles/theme.css`). Nothing to add in components.
- **Scroll-in reveal** — `Reveal` from `@repo/ui`, a `motion.div` from the Motion library (`motion`, imported as `motion/react`) that fades up once when scrolled into view. `step` (0–5) staggers siblings in 150ms steps; `as` renders `li` or `h2`.

```tsx
<Reveal><Tag label={tag} /></Reveal>
<Reveal as="h2" step={1}>{heading}</Reveal>
```

Card grids get their reveals from `CardGrid` (`<CardGrid columns={3}>{items.map(… <Card key=…>)}</CardGrid>`); do not wrap cards in `Reveal as="li"` by hand.

Rules: use `Reveal` for scroll-in effects instead of writing `motion.*` props or keyframes per section, so timing stays the same everywhere. `Reveal` is a client component; the sections that use it stay server components. Do not use it on the hero, the page banner or anything else in the first screen. Other Motion animations go in a `"use client"` component.

- **Surface lines** — plain rows (`GridRowContainer` with `bgColor`, no `media`) get the `surface-lines` utility from `theme.css` automatically: a faint line drawing over the surface colour. Do not add it by hand or put another background image on a plain row. In a header nav item with a menu, the link and chevron button share one highlight (`headerNavControlVariants`).

- **Smooth scrolling** — `SmoothScroll` (`apps/web/app/components/smooth-scroll/`, mounted once in `layout.tsx`) runs Lenis on the page: a wheel notch eases to its target instead of jumping. It moves the native scroll position, so `sticky`, scroll-driven CSS and Motion `useScroll` work unchanged. Off under reduced motion; touch and keyboard scrolling stay native; nested scroll areas scroll natively (add `data-lenis-prevent` to one that does not). Tune it with `LERP` and `WHEEL_MULTIPLIER` in that file. Do not add `scroll-behavior: smooth` or another scroll library.

- **Stacked sections** — every page row stays in place while the next one slides up over it (`StackedSection` from `@repo/ui`). Turn it on with `stacked` on `GridRowContainer`; `RowStack` and the section components (`StandardBannerSection`, `TextImageSection`, `TextBackgroundSection`, `CraftsmanContactSection`) already do. A new page row must be `stacked` and have a `bgColor`. The last row of a page is never held, so no special case is needed. The member profile (`ProfileHeader`, `ProfileTabContent`) is the exception: its rows are not stacked.

```tsx
<GridRowContainer stacked bgColor="background">…</GridRowContainer>
```

### Site data and routes

Sample content is typed TS in `apps/web/app/data/` (crafts, members, works, insights, `discovery.ts` for the `/discovery` page, plus `queries.ts`, `profile.ts`, `filters.ts`, `search.ts` (the `/works` and `/members` text search, a stand-in for Lucene), `imagery.ts`). Row copy for the listing, guild and contact pages is in `data/page-sections.ts`; guild-wide aggregates (figures, tenure, industries, certifications, clients, testimonials) are in `queries.ts`. Long pages alternate plain and image rows with `RowStack` (`apps/web/app/components/row-stack/`); build shared rows with its `statsRow`, `stepsRow`, `testimonialsRow` and `faqRow`, and two side-by-side cards with `CardPair`. Keep the row before contact plain (`start="media"` when the stack follows a plain row). On a listing page (`/members`, `/works`, `/insights`) the list with its filters is the first row under the banner; figures, logos and other proof rows come after it. Below `md` the members table shows craft and availability under the name, and a row opens the profile page instead of the preview dock. A member's profile lives in the route group `members/[slug]/(profile)`: its layout renders the banner, the tab bar (`ProfileTabs`: sticky under the site header; a new tab slides in from the side of the tab clicked) and the contact row once, and each tab is a page that renders only its blocks, so tab changes are client-side (`/members/[slug]/preview` sits outside the group; it holds the banner and tab bar folded in `PreviewExpand`, which unfolds them while the dock grows to open the profile). Availability is shown as hours a week (`availabilityText`, `weeklyHours` in `queries.ts`; `hoursPerWeek` on the member). Member profiles are built from blocks (`ProfileBlock` in `data/types.ts`, rendered by `components/profile/profile-block`): members order content blocks per tab (`alex-rivers` uses every block and tab kind: the reference for a fully filled profile) and can set `photo`, `ladder`, `technologies`, `industries` and `faq`; `data/profile.ts` estimates the ladder and technology years and counts works per industry when they are not set. Routes, app cards, profile components and redirects: `DESIGN.md` §3.3.

---

## What NOT To Do

- Never import from `packages/ui` using relative paths. Use `@repo/ui`.
- Never hardcode hex colors or pixel values. Use theme tokens.
- Never create reusable components in `apps/web/app/components/` — they belong in `packages/ui`.
- Never add an export to `packages/ui/src/index.ts` without also exporting its prop types.
- Never use `export default` in `packages/ui` components — re-export as named in index.ts.
- Never write `className="... var(--color-brand-primary) ..."` — use Tailwind utilities (`text-brand-primary`).
- Never add `style={{}}` inline styles unless integrating a third-party library that requires it.
- Do not use `export *` for single-export components — reserve it for composites.
- Do not compose class names with template literals, string concatenation, or bare `clsx`. Always use `cn()`.
- Do not create `tailwind.config.ts` — Tailwind v4 config lives in `@theme {}` in `apps/web/styles/theme.css`.
- Never use `max-w-[1360px]` or any arbitrary max-width — use `max-w-container`.
- Never wrap page rows in raw `div` wrappers. Use `GridRowContainer` → `GridColumnContainer` → `Section` from `@repo/ui`.
- Never put `bgColor`, `border` or `media` on `Section`. They belong on `GridRowContainer`.
- Never add `max-w-container` or horizontal page padding inside a section. `GridRowContainer` already applies them.
- Never nest `Section` inside another `Section`.
- Never import `Background` from `apps/web/app/components/` — it has been moved to `@repo/ui`.
- Do not run `pnpm build` on `packages/ui` — it has no build step; the web app transpiles it directly.
- Never use `font-sans` or `font-serif` in component classNames — font families belong in `typography.css` only. Use the right HTML element instead.
- Never remove the focus outline (`outline-none`, `focus:outline-none`). The global `:focus-visible` rule styles focus.
- Never wrap a link in a `<button>` or a button in a link. Use `Button asChild`.
- Never skip heading levels to get a smaller size. Pick the level from the outline and set `text-*`.
- Never use `rounded-md`, `rounded-lg` or an arbitrary radius. Boxes are `rounded-sm`; circles are `rounded-full`.
- Never add accent-tinted fills or pill tags, and do not add glass (`backdrop-blur`) beyond the header, `Card` and the main-action button. See the accent budget.
- Never use the old raster logo (`/imagery/logo.webp`) or an `<img>` of `/imagery/logo.svg` in the UI. Use `GuildEmblem` (`apps/web/app/components/guild-emblem/`): it draws the same logo inline with the theme's foil colors.

---

## UI work

For any UI, component, or styling change:

- **`DESIGN.md`** — the visual system as it exists in code: tokens per theme, component inventory, layout patterns from the two reference templates (`apps/web/app/page.tsx`, `apps/web/app/guild/page.tsx`).
- **`.claude/skills/project-style/SKILL.md`** — the rules to follow (library components first, theme tokens only, no arbitrary values without proposing a token, both themes, library vs app placement, match template density). It wins over any other design skill on conflict.

The code is the source of truth. `DESIGN.md` and this file describe it as built. `guidelines/` holds design intent and content rules and can lag behind the code. When a doc and the code disagree, follow the code and update the doc.
