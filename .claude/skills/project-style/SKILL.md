---
name: project-style
description: Project visual style and component rules for CC.StaticWebsite. Use for ANY UI, component, or styling work in this repo — creating or editing pages, sections, or components in apps/web or packages/ui; writing or changing Tailwind classes, colors, spacing, typography, radius, borders, or layout; touching theme.css or typography.css; theming (light/dark); or reviewing UI code. Takes precedence over any other design or frontend skill on conflict.
---

# project-style

The style of this project is already defined by real code. Your job is to **match it**, not invent a new one.

## Read first

1. `DESIGN.md` (repo root). It lists tokens per theme, the component inventory, layout patterns and interaction states, all taken from code.
2. The two reference templates:
   - `apps/web/app/page.tsx` (Home)
   - `apps/web/app/guild/page.tsx` (Guild content page; same pattern in `guild/philosophy` and `guild/how-it-works`)
3. When a token or class is in doubt, check `apps/web/styles/theme.css` and `apps/web/styles/typography.css`.

## Rules

### 1. Library components first
- Check the component inventory in `DESIGN.md` §3 before writing new markup.
- Import from `@repo/ui`. Do not rebuild a `Button`, `Card`, `Tag`, `Avatar`, form field, `GridRowContainer`, `GridColumnContainer` or `Section` with raw elements.
- Before writing a new section, check the app sections (`apps/web/app/components/sections/`), such as `TextSection`, `TextImageSection` and `CardListingSection`.
- If no library component fits, say so and name the closest one before adding new markup.

### 2. Colors only through theme tokens
- Use only the color tokens in `DESIGN.md` §2.1: surfaces and text (`background`, `background-elevated`, `surface-raised`, `foreground`, `foreground-light`, `muted`), brand (`brand-primary(-light)`, `brand-secondary(-light)`, `on-brand-primary`, `on-brand-secondary`), and edges and foil (`hairline`, `foil-deep`, `foil`, `foil-bright`), and controls and states (`border`, `border-strong`, `focus`, `field`, `error`, `success`, `disabled`, `on-disabled`), with `/NN` opacity where needed.
- Text on a filled brand surface uses `on-brand-*`, never `text-white`. Secondary-level text that must pass contrast (hints, placeholders, captions) uses `text-muted`, not `foreground-light/NN`.
- No hex, rgb or hsl values, no `[#...]` arbitrary colors, and no Tailwind palette colors (`gray-*`, `white`, `black`, `slate-*` and so on).
- Follow the accent and edge conventions in `DESIGN.md` §2.1. The accent is rare: foil only on the emblem, the Tag rule, the main-action button (foil outline and label, one per screen) and the line between page rows (`rule-foil`, set by `GridRowContainer border`); `text-brand-primary` only for Tag labels, outlined buttons and small icons. Cards are glass with a thin accent edge (`bg-background/80 backdrop-blur-sm border-brand-primary/30`); avatars and dividers inside cards use `border-hairline`; roles and meta use `text-muted`; form controls use `border-border` → `border-border-strong`. No accent-tinted fills, no pill tags, no glass beyond the header, `Card` and the main-action button.

### 3. No arbitrary Tailwind values unless a token is missing
- Spacing uses the named tokens `2xs` `xs` `sm` `md` `lg` `xl` `2xl` `3xl` `header`. Control heights use `h-control-*` / `min-h-control-*` (`xs`–`xl`). Type uses `text-2xs` … `text-7xl`. Radius is one corner, `rounded-sm` (2px), for every box; `rounded-full` only for circles. `rounded-md` and `rounded-lg` do not exist. Width uses `max-w-container`, `max-w-measure` (long-form text) and `min-w-menu`.
- If no token covers a value, **propose a token** (name, value, which `@theme` group) instead of writing `[..px]`. If an arbitrary value is unavoidable, add a `// no theme token for this size` comment, as `CLAUDE.md` requires.
- Shadows use only `shadow-overlay` (menus, panels, skip link); `shadow-raised` exists but is not used at the moment. Do not use Tailwind's default `shadow-*` scale. Cards separate by their glass fill and accent edge, rows by their color step.

### 4. Everything must work in both themes
- Dark is the default theme. Test every change (visually when a browser tool is available) under `data-theme="dark"` first, then `data-theme="light"`.
- `brand-primary` is purple in light and text gold in dark, secondary is the reverse, and `bg-foil` follows the same swap. Never assume a specific hue.
- Any `GridRowContainer` with `media` is **always dark-palette** (`[data-has-background]`). Content inside it must read on a dark surface in both themes.
- Do not set `data-theme` or override theme variables inside components.

### 5. Reusable vs one-off
- Reusable, app-agnostic UI goes in `packages/ui/src/components/<name>/`. Follow `CLAUDE.md`: CVA for variants, `cn()` with `className` last, named exports, types exported, and barrel in `packages/ui/src/index.ts`.
- One-off page layout and app-specific sections stay in `apps/web/app/components/`.
- Library components must not import app paths, `next/*` or app assets. Use the `linkComponent` and `component` props instead (`DefaultLink` is the fallback), and `Button asChild` for button-styled links.

### 6. Match the templates for spacing, type scale and density
- Build page structure as `GridRowContainer` → `GridColumnContainer colSpan={12}` → section → `Section py="…"`.
- Every layout must work from 390px up. Multi-column content uses responsive spans (`colSpan={{ base: 12, lg: 8 }}`, or `col-span-12 md:col-span-6 lg:col-span-4`). On a 12-track grid use `gap-y-*` at every width and add `gap-x-*` only from the breakpoint where columns sit side by side.
- Content sections use `py="2xl"`. The hero uses `py="3xl"` with `min-h-screen`. Banners use `pt-header` with `py="xl"`.
- Use `gap-md` inside text blocks and card grids, `gap-sm` between paragraphs and buttons, and `gap-x-xl` between two-column halves.
- Long-form paragraphs get `max-w-measure`.
- Cards: use `Card` (`p-md gap-md rounded-sm`, glass fill, thin accent edge), with body copy at `text-sm` and titles from `CardContent` (`h3`, `text-xl`). A card that links somewhere uses `interactive` plus a `CardCtaLink` with `href` and `context`.
- Headings: one `h1` per page, `h2` per section (always preceded by a `Tag` label), `h3` below that. Display headings are light (h1 300, h2/h3 400); do not add a weight class to make them bold. Never skip a level to get a smaller look; set `text-*` instead. Never set `font-sans` or `font-serif` on elements. Use the semantic element and let `typography.css` style it.
- Surfaces: alternate `background-elevated` (plain rows) and `background` (media rows), with `border="top"` on each row after the first.

### 7. Interaction and accessibility
- Focus is styled globally (`:focus-visible` with the `focus` token). Never add `outline-none` or a custom ring.
- Navigation is a link; actions are `<button type="button">`. Never nest one in the other.
- Forms use `useZodForm` + `Form` + `FormField name=` + `FormRootError` + `FormSubmit` from `@repo/ui`, with the zod schema in its own file (CLAUDE.md → Forms). Every control goes in a `FormField` (label, hint, error, `aria-invalid`). Errors are text messages, never color alone.
- Motion that runs on its own (autoplay, video) must pause and respect `prefers-reduced-motion`.
- Scroll motion is already built: media rows drift on scroll by themselves (CSS), and `Reveal` from `@repo/ui` (a `motion.div`, `step` 0–5 to stagger) fades content up when it scrolls in (CLAUDE.md → Motion). Use `Reveal` rather than per-section `motion.*` props or new keyframes, and do not use it on the hero or banner.
- Decorative icons and dots get `aria-hidden="true"`.

## On conflict

- **project-style wins** over any other installed design or frontend skill, generic best practice, or framework default.
- The code is the source of truth. `DESIGN.md` and `CLAUDE.md` describe it as built; `guidelines/` is design intent and can lag behind. If a doc disagrees with the code, follow the code, flag the mismatch, and update the doc.
- Where a `CLAUDE.md` authoring rule (CVA, `cn()`, exports, file layout) and existing code differ, follow the rule in new code. Do not rewrite the existing code unless asked.
- Do not "fix" existing templates or library components as a side effect of other work. Raise it instead.

## Other installed design skills

They are review aids. Their findings are checked against this skill before anything is proposed.

- **web-design-guidelines** (Vercel): accessibility and interface checklist for reviews. Rules are bundled in `references/command.md`; no network.
- **composition-patterns** (Vercel): component API review (boolean props, compound components). Its "no `forwardRef`" rule applies (React 19: `ref` is a prop, see `CLAUDE.md`). Variants stay in CVA.
- **impeccable**: use only `audit` and `critique`. Do not run `init`, `document`, `extract`, `live`, `hooks`, or any command that generates or restyles (`shape`, `craft`, `bolder`, `colorize`, `overdrive`, `quieter`, `delight`, `animate`, `typeset`, `layout`, `polish`, …). Those write `PRODUCT.md` / `DESIGN.md` / `.claude/settings*`, or restyle against this skill. If it asks for `PRODUCT.md` context, use `DESIGN.md` and the reference templates instead of creating one. Its `scripts/impeccable` launcher downloads a pinned engine binary (checksum-verified) on first use.

## Before you finish UI work

- [ ] Used existing library and section components where possible
- [ ] No hex, palette or arbitrary color classes
- [ ] No unexplained `[..]` arbitrary values; any missing token has been proposed
- [ ] Checked in light, dark and media (forced-dark) contexts
- [ ] Spacing, type and density match the reference templates
- [ ] Works at 390px with no horizontal overflow
- [ ] Keyboard: every control is reachable, shows the focus outline, and menus close on Esc
- [ ] New reusable component is in `packages/ui` with CVA, `cn()` and a barrel export
