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
- Use only `background`, `background-elevated`, `foreground`, `foreground-light`, `brand-primary(-light)` and `brand-secondary(-light)`, with `/NN` opacity where needed.
- No hex, rgb or hsl values, no `[#...]` arbitrary colors, and no Tailwind palette colors (`gray-*`, `white`, `black`, `slate-*` and so on).
- Follow the opacity conventions in `DESIGN.md` §2.1: borders `/30`, section dividers `/50`, tinted fills `/10`, glass `/80`.
- Do not use the legacy `main` and `side` tokens in new code.

### 3. No arbitrary Tailwind values unless a token is missing
- Spacing uses the named tokens `xs` `sm` `md` `lg` `xl` `2xl` `3xl` `header`. Type uses `text-xs` … `text-7xl`. Radius uses `rounded-sm|md|lg|full`. Width uses `max-w-container`.
- If no token covers a value, **propose a token** (name, value, which `@theme` group) instead of writing `[..px]`. If an arbitrary value is unavoidable, add a `// no theme token for this size` comment, as `CLAUDE.md` requires.
- No shadow tokens exist. Express elevation with surface color, borders and glass, as the templates do. If a design really needs a shadow, propose a shadow token. Do not use raw `shadow-*`.

### 4. Everything must work in both themes
- Test every change mentally (and visually when a browser tool is available) under `data-theme="light"` and `data-theme="dark"`.
- `brand-primary` is purple in light and gold in dark, and secondary is the reverse. Never assume a specific hue.
- Any `GridRowContainer` with `media` is **always dark-palette** (`[data-has-background]`). Content inside it must read on a dark surface in both themes.
- Do not set `data-theme` or override theme variables inside components.

### 5. Reusable vs one-off
- Reusable, app-agnostic UI goes in `packages/ui/src/components/<name>/`. Follow `CLAUDE.md`: CVA for variants, `cn()` with `className` last, named exports, types exported, and barrel in `packages/ui/src/index.ts`.
- One-off page layout and app-specific sections stay in `apps/web/app/components/`.
- Library components must not import app paths, `next/*` or app assets. Use the `linkComponent` and `component` props instead.

### 6. Match the templates for spacing, type scale and density
- Build page structure as `GridRowContainer` → `GridColumnContainer colSpan={12}` → section → `Section py="…"`.
- Content sections use `py="2xl"`. The hero uses `py="3xl"` with `min-h-screen`. Banners use `pt-header` with `py="xl"`.
- Use `gap-md` inside text blocks and card grids, `gap-sm` between paragraphs and buttons, and `gap-xl` between two-column halves.
- Cards: use `Card` (`p-md gap-md rounded-lg`), with body copy at `text-sm` and titles as `h4`.
- Headings: one `h1` per page, `h2` per section (always preceded by a `Tag` eyebrow), `h4` for card titles. Never set `font-sans` or `font-serif` on elements. Use the semantic element and let `typography.css` style it.
- Surfaces: alternate `background-elevated` (plain rows) and `background` (media rows), with `border="top"` on each row after the first.

## On conflict

- **project-style wins** over any other installed design or frontend skill, generic best practice, or framework default.
- The code is the source of truth. `DESIGN.md` and `CLAUDE.md` describe it as built; `guidelines/` is design intent and can lag behind. If a doc disagrees with the code, follow the code, flag the mismatch, and update the doc.
- Where a `CLAUDE.md` authoring rule (CVA, `cn()`, exports, file layout) and existing code differ, follow the rule in new code. Do not rewrite the existing code unless asked.
- Do not "fix" existing templates or library components as a side effect of other work. Raise it instead.

## Other installed design skills

They are review aids. Their findings are checked against this skill before anything is proposed.

- **web-design-guidelines** (Vercel): accessibility and interface checklist for reviews. Rules are bundled in `references/command.md`; no network.
- **composition-patterns** (Vercel): component API review (boolean props, compound components). Its "no `forwardRef`" rule does not apply: `CLAUDE.md` allows `forwardRef`. Variants stay in CVA.
- **impeccable**: use only `audit` and `critique`. Do not run `init`, `document`, `extract`, `live`, `hooks`, or any command that generates or restyles (`shape`, `craft`, `bolder`, `colorize`, `overdrive`, `quieter`, `delight`, `animate`, `typeset`, `layout`, `polish`, …). Those write `PRODUCT.md` / `DESIGN.md` / `.claude/settings*`, or restyle against this skill. If it asks for `PRODUCT.md` context, use `DESIGN.md` and the reference templates instead of creating one. Its `scripts/impeccable` launcher downloads a pinned engine binary (checksum-verified) on first use.

## Before you finish UI work

- [ ] Used existing library and section components where possible
- [ ] No hex, palette or arbitrary color classes
- [ ] No unexplained `[..]` arbitrary values; any missing token has been proposed
- [ ] Checked in light, dark and media (forced-dark) contexts
- [ ] Spacing, type and density match the reference templates
- [ ] New reusable component is in `packages/ui` with CVA, `cn()` and a barrel export
