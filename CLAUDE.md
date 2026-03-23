# CLAUDE.md — CC.StaticWebsite

## Project Overview

pnpm + Turbo monorepo. Two workspace apps, three packages:

- `apps/web` — Next.js 16 app (App Router, React 19). Entry point for the website.
- `packages/ui` — Shared React component library. All reusable UI lives here.
- `packages/eslint-config` — Shared ESLint rules.
- `packages/typescript-config` — Shared TypeScript configs.

`packages/ui` is consumed in `apps/web` as `@repo/ui`. The web app transpiles it directly (no build step needed for the package).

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
- `@repo/ui/*` → `packages/ui/src/*.tsx`
- `@me*` → `apps/web/*` (web-app-internal)

---

## Tailwind Version

This project uses **Tailwind CSS v4+** exclusively. Always write v4-style utilities:
- `bg-linear-to-r` not `bg-gradient-to-r`
- `shadow-sm` uses v4 scale values
- No `tailwind.config.ts` — all theme customization goes in `@theme {}` in CSS
- Opacity modifiers use slash syntax: `bg-brand-primary/50`, `text-foreground/80`
- Do not use v3 `JIT`-only syntax or any utilities removed/renamed in v4

---

## Theme System

Theme defined in `apps/web/styles/theme.css` using Tailwind v4 `@theme {}` block.
CSS variables are automatically available as Tailwind utility classes.

**Dark mode:** `data-theme="dark"` attribute on `<html>`. Currently hardcoded dark. Variables in `[data-theme="dark"]` block override the defaults.

**Never hardcode colors, spacing, radius, or font sizes. Always reference theme tokens.**

### Token Categories

**Colors** — use as `text-{token}`, `bg-{token}`, `border-{token}`:
- `background` — page background
- `background-elevated` — cards, modals, elevated surfaces
- `foreground` — primary text
- `foreground-light` — secondary/muted text
- `brand-primary` — primary brand color (swaps between purple/gold per theme)
- `brand-primary-light` — lighter variant of primary
- `brand-secondary` — secondary brand color
- `brand-secondary-light` — lighter variant of secondary

Opacity variants are supported: `brand-primary/30`, `background/80`, etc.

**Typography sizes** — use as `text-{size}`:
`xs` (12px), `sm` (14px), `base` (16px), `lg` (18px), `xl` (22px),
`2xl` (28px), `3xl` (32px), `4xl` (40px), `5xl` (48px), `6xl` (72px), `7xl` (96px)

**Font families** — use as `font-sans` / `font-serif`:
- `font-sans` → Inter (body text)
- `font-serif` → Sora (headings)

**Font weights** — use as `font-normal`, `font-medium`, `font-semibold`, `font-bold`

**Spacing** — use as `p-{token}`, `m-{token}`, `gap-{token}`:
`xs` (8px), `sm` (16px), `md` (24px), `lg` (40px), `xl` (64px), `2xl` (96px), `3xl` (128px)

**Border radius** — use as `rounded-{token}`:
`none` (0), `sm` (4px), `md` (8px), `lg` (12px), `full` (999px)

**Layout** — special utility classes:
- `max-w-container` → `1280px` — the standard max-width constraint for all page content. Never use `max-w-[1280px]` or any other arbitrary max-width. New design tokens go in `@theme {}` in `apps/web/styles/theme.css`.

---

## Component Authoring Rules

**File naming:** lowercase, single-word or hyphenated (`button.tsx`, `card.tsx`).
**Component naming:** PascalCase (`Button`, `CardIcon`).
**Props:** Interface named `{Component}Props`, defined before the component. Component declared as `const Name: React.FC<Props>`. All exports collected at the bottom of the file.

**Folder structure:** Every component lives in its own folder. The component logic goes in `{component-name}.tsx`. The folder's `index.ts` is a simple re-export barrel — no logic allowed there.

```
hero-banner/
├── hero-banner.tsx   ← component logic
└── index.ts          ← export { default } from "./hero-banner";
```

This applies to both `packages/ui/src/components/` and `apps/web/app/components/`.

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

**`forwardRef` exception:** When a component requires ref forwarding, use `forwardRef` instead of `React.FC<Props>`. Still collect all exports at the bottom of the file.

**HTML attribute conflicts with CVA variant names:** If a CVA variant name conflicts with a native HTML attribute (e.g. `color` on `ButtonHTMLAttributes`), use `Omit<ElementHTMLAttributes, "conflicting-key">` in the props interface.

**Client components:** Add `"use client"` only when needed (interactivity, hooks). Prefer server components by default.

**Accessibility:** Always include `aria-label` on non-text interactive elements. Use semantic HTML.

**No stories or tests currently.** Do not add them unless asked.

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
<div className="bg-background-elevated border border-brand-primary/30 rounded-lg p-md">

// Wrong — hardcoded values
<div style={{ backgroundColor: "#1E1640", borderRadius: "12px", padding: "24px" }}>
```

### Section Layout Pattern

Every page section uses `Container` + `Section` from `@repo/ui`. These are two separate responsibilities:

- **`Container`** — full-width outer surface. Owns `bgColor`, `border`, and `media` (background). Always the outermost page-level element.
- **`Section`** — constrained inner content area. Owns `max-w-container mx-auto px-sm md:px-md relative z-20` and `py`. Always a direct child of `Container`.

Never use a raw `div` wrapper for sections, and never nest `Section` inside another `Section`.

```tsx
// Standard pattern
<Container bgColor="background-elevated" border="top">
  <Section py="2xl" className="flex flex-col gap-md">
    {children}
  </Section>
</Container>

// With video background
<Container bgColor="background" media={{ kind: "video", src: bgVideo }}>
  <Section py="3xl" className="min-h-screen flex flex-col justify-center items-center gap-md text-center">
    {children}
    {/* absolute children are relative to Section (position: relative) */}
    <div className="absolute bottom-9 ...">SCROLL</div>
  </Section>
</Container>

// With image background — define component outside JSX for a stable reference.
// In apps/web, prefer next/image for performance.
const BgImage = ({ className }: { className?: string }) => (
  <NextImage src={bgImage} alt="" fill className={cn("object-cover", className)} />
);

<Container
  bgColor="background"
  border="top"
  media={{ kind: "image", component: BgImage }}
>
  <Section py="2xl" className="flex flex-col gap-md">
    {children}
  </Section>
</Container>
```

**`Container` props:**
- `bgColor` — `"background"` | `"background-elevated"`. Default: `"background"`.
- `border` — `"none"` (default) | `"top"` (brand-primary/50 top border)
- `media` — `MediaProp` discriminated union. Either `{ kind: "video"; src: string; thumbnail?: string }` or `{ kind: "image"; component: React.ComponentType<{ className?: string }> }`. Background passes its own className to the component. In `apps/web`, use `next/image` as the component — `packages/ui` has no dependency on it.

**`Section` props:**
- `py` — spacing token for vertical padding: `"xs"` | `"sm"` | `"md"` | `"lg"` | `"xl"` | `"2xl"` | `"3xl"` | `"none"` (default).
- `className` — additional classes merged onto the constrained div.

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

| Component | Status | Notes |
|-----------|--------|-------|
| Button | exists | filled/outlined/ghost × xs–xl × primary/secondary/neutral |
| Card | exists | Composite: Card, CardIcon, CardImage, CardContent, CardCtaLink |
| Tag | exists | default/small/xsmall variants |
| Avatar | exists | Image with initials fallback |
| Carousel3D | exists | Swiper-based 3D coverflow |
| Code | exists | Minimal `<code>` wrapper |
| Video | exists | HTML5 video wrapper |
| Carousel | exists | Alias for Carousel3D — both names exported |
| Image | removed | Replaced by `component: React.ComponentType<{ className?: string }>` prop on `ImageMedia` |
| Background | exists | Absolute media overlay; `media: MediaProp` discriminated union — video renders inline, image renders via `media.component` with className injected |
| Container | exists | Full-width outer surface (`bgColor`, `border`, `media`). Always wraps Section. |
| Section | exists | Constrained inner content wrapper (`max-w-container`, `px-sm md:px-md`, `py`). Always inside Container. |
| GridContainer | removed | Absorbed into Container/Section split |
| Input | exists | Glass effect (`bg-background-elevated/80 backdrop-blur-sm`); size: sm/md/lg; lives in `form/` folder |
| Textarea | exists | Same base as Input; no height variant — consumer controls rows/height |
| Select | exists | Same base as Input + appearance-none + ChevronDown icon overlay; `isEmpty` prop for placeholder styling |
| FormFieldset | exists | Label + children wrapper (`fieldset` element); lives in `form/` folder |
| ProfileCard | exists | Compact craftsman card — Avatar + name/role/bio; lives in `profile-card/` folder |

### Next Components to Build (priority order)

1. `Badge` — status indicator variant (distinct from Tag)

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
- Never use `max-w-[1280px]` or any arbitrary max-width — use `max-w-container`.
- Never wrap page sections in raw `div` grid wrappers — use `Container` + `Section` from `@repo/ui`.
- Never put `bgColor`, `border`, or `media` on `Section` — those belong on `Container`.
- Never nest `Section` inside another `Section` — one `Container` contains exactly one `Section`.
- Never import `Background` from `apps/web/app/components/` — it has been moved to `@repo/ui`.
- Do not run `pnpm build` on `packages/ui` — it has no build step; the web app transpiles it directly.
- Never use `font-sans` or `font-serif` in component classNames — font families belong in `typography.css` only. Use the right HTML element instead.
