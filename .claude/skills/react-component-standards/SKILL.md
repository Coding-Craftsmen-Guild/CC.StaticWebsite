---
name: react-component-standards
description: Enforce senior-level React component architecture, boundaries, TypeScript strictness, Storybook coverage, and predictable previews.
---

# React Component Standards

## 1. File & Folder Structure
- Co-locate component files by feature/domain when non-trivial. **This repo uses kebab-case file names** (`component-name.tsx`, `use-component-name.ts`, `component-name.stories.tsx`) in one folder per component; the component itself is PascalCase. See `CLAUDE.md` → Component Authoring Rules.
- Keep components focused (~150 lines soft target); extract sub-components or compound pieces when branching grows.
- Export a single clear public API; avoid barrel-file circular imports. In `packages/ui`, files inside the package import each other relatively (`../../lib/utils`), never through `@repo/ui`.

## 2. Boundaries & Logic
- **Presentational first**: Keep JSX free of raw API calls, auth checks, and heavy data shaping.
- **Hooks & facades**: Push side effects, caching, and multi-hook orchestration into `use*` hooks or feature facades.
- **Server/Client split** (when applicable): Default to Server Components for data/routing shells; push `"use client"` down to leaf interactive nodes.

## 3. Props, Types & Modern React
- Strict TypeScript: no `any`, explicit discriminated unions for variants/states, exported `Props` interfaces.
- Favor composition (`children`, slot/render props, compound components) over boolean-flag explosion.
- Use React 19 conventions when on React 19: pass `ref` as a regular prop (no `forwardRef` boilerplate) and destructured defaults (no `defaultProps`).
- Use `key` intentionally for lifecycle resets only when documented.

## 4. State & Performance
- Colocate state with the narrowest consumer; lift only for shared coordination.
- Avoid waterfalls (parallelize independent async work, stream with `Suspense` boundaries).
- Don't sprinkle `memo`/`useMemo`/`useCallback` blindly—only where profiling/re-render audits justify it.

## 5. States, A11y & Storybook Previews
- Always handle `loading`, `empty`, `error`, and `disabled` states explicitly (no silent `null` failures).
- Use semantic HTML, keyboard navigation, and ARIA attributes; never attach click handlers to non-interactive `<div>`s without roles.
- Every shared/unified component MUST ship with a co-located `*.stories.tsx` (CSF3) covering `Default`, `Loading`, `Empty`, `Error`, `Disabled`, and key composition/slot variants.
- Keep components and stories safe under **draft/partial payloads** and isolated rendering (no hard dependencies on live auth/router singletons without story decorators).

## 6. Project conventions (CC.StaticWebsite)
- React 19.3 with the React Compiler: `ref` is a plain prop (`ref?: React.Ref<HTMLInputElement>`); never `forwardRef`. When a component clones its child (`Button asChild`), leave `ref` inside `...props` instead of destructuring it (the `react-hooks/refs` lint rule).
- Variants come from CVA with theme tokens only; one prop axis per visual dimension (`size`, `variant`). A new look is a variant or a slot, not a boolean flag.
- Composition over flags: optional parts are slots (`actions`, `fallback`, `icon`, `action`) or sub-components (`CardSection`, `CardMeta`, `CardOverlay`).
- Controlled UI stays in `packages/ui`; where its state lives (URL, server, local state) is the app's job, in a headless `use*` hook (`useListingQuery`). A component that reads `next/navigation` or site data belongs in `apps/web`.
- Pure data shaping a component needs (`toMeters`, `plural`, `resultCount`) sits beside it in `packages/ui` and is exported from the barrel.

## 7. Canonical components and hooks
Reach for these before writing new markup. Everything in `packages/ui` is imported from `@repo/ui`; the full inventory (props and classes) is `DESIGN.md` §3.1. Story paths are relative to `packages/ui/src/`.

| Name | Path | Purpose | Import | Story | Do not use for |
|---|---|---|---|---|---|
| `Button` | `packages/ui/src/components/button/` | Every button and button-styled link (`asChild` + `NextLink`); `variant` × `size` × `color`, `glass` | `import { Button } from "@repo/ui"` | `components/button/button.stories.tsx` | Navigation that should look like text (use a link); a second main action on one screen (filled primary is once per screen) |
| `Avatar` | `…/components/avatar/` | A person as image or initials; `size` xs–4xl sets diameter and initials size together | `import { Avatar } from "@repo/ui"` | `components/avatar/avatar.stories.tsx` | Logos or icons (use `LogoCarousel` cells, `CardIcon`); sizes set with `size-*` classes (pick a `size` variant) |
| `AvatarGroup` | `…/components/avatar-group/` | A row of people with "+N" past `max`; `size` sm · md · lg | `import { AvatarGroup } from "@repo/ui"` | `components/avatar-group/avatar-group.stories.tsx` | A list where each person needs a name or role on screen (use `ProfileCard` or a list) |
| `Card` + `CardImage`, `CardContent`, `CardCtaLink`, `CardIcon`, `CardSection`, `CardMeta`, `CardOverlay` | `…/components/card/` | The glass card and its slots: image with `fallback`, title/description, stretched link, titled sections split by a hairline, uppercase fact line, labels over the image | `import { Card, CardContent, … } from "@repo/ui"` | `components/card/card.stories.tsx` | Page rows (use `GridRowContainer` → `Section`); nesting cards; a divider drawn by hand between sections (use two `CardSection`s) |
| `CardGrid` | `…/components/card-grid/` | `<ul>` of cards on the 12-col grid, `columns` 1 · 2 · 3, each `<li>` a staggered `Reveal` and every card filling its cell | `import { CardGrid } from "@repo/ui"` | `components/card-grid/card-grid.stories.tsx` | Carousels (`Carousel3D`); tables (`DataTable`); anything in the first screen (it reveals on scroll) |
| `EmptyState` | `…/components/empty-state/` | Icon, heading, text and one action when a list has nothing to show; also the error message of a listing | `import { EmptyState } from "@repo/ui"` | `components/empty-state/empty-state.stories.tsx` | Form errors (`FormRootError`); a whole page that is missing (Next `not-found`) |
| `SearchInput` | `…/components/search-input/` | `Input type="search"` with an icon; `label` is the accessible name | `import { SearchInput } from "@repo/ui"` | `components/search-input/search-input.stories.tsx` | A labelled form field (use `FormField` + `Input`) |
| `Input` / `Textarea` / `Select` | `…/components/form/` | Field-styled native controls with `size`; use inside `FormField` | `import { Input } from "@repo/ui"` | `components/form/input.stories.tsx` | A control without a label: wrap it in `FormField` or give it `aria-label` |
| `MultiSelect` | `…/components/multi-select/` | Controlled dropdown of checkboxes for one facet, with search and counts | `import { MultiSelect } from "@repo/ui"` | `components/multi-select/multi-select.stories.tsx` | Single choice (`Select` or `FilterBar`); fewer than about 5 options that fit on screen (`FormFieldset` of checkboxes) |
| `FilterPanel` | `…/components/filter-panel/` | Controlled `<search>` landmark: search box, one `MultiSelect` per facet, "Clear filters" (focus back to search); `count` 3 · 4; `pending` | `import { FilterPanel, type FilterSelection } from "@repo/ui"` | `components/filter-panel/filter-panel.stories.tsx` | One-of-N filters that are links (`FilterBar`); wiring to the URL by hand in a page (use the app's `ListingFilters` / `useListingQuery`) |
| `FilterBar` | `…/components/filter-bar/` | Single-choice filters as links (`ChipList` of chips with `href`), with an `actions` slot; a server component | `import { FilterBar } from "@repo/ui"` | `components/filter-bar/filter-bar.stories.tsx` | Multi-select or text search (`FilterPanel`) |
| `RadarChart` | `…/components/radar-chart/` | SVG radar chart of one profile over 3+ axes, each labelled with name and level; `description` per axis adds a hover tooltip (and goes in the axis's accessible name) | `import { RadarChart } from "@repo/ui"` | `components/radar-chart/radar-chart.stories.tsx` | Comparing several series (it draws one); amounts on one scale (`MeterList`) |
| `StackedSection` | `…/components/stacked-section/` | Page section that stays in place while the next slides up over it and darkens as it is covered (`md` up, off under reduced motion) | `import { StackedSection } from "@repo/ui"` | `components/stacked-section/stacked-section.stories.tsx` | The member profile; sections without an opaque background. Use `stacked` on `GridRowContainer` rather than wrapping by hand |
| `MeterList` + `toMeters` | `…/components/meter-list/` | `<dl>` of values with a thin accent bar; `toMeters` turns raw amounts into bars relative to the largest | `import { MeterList, toMeters } from "@repo/ui"` | `components/meter-list/meter-list.stories.tsx` | Headline figures without a comparison (`StatList`); exact tabular data (`DataTable`) |
| `Gallery` | `…/components/gallery/` | A few thumbnails (first large, last "+N") that open a `Lightbox` slideshow; `renderImage` for next/image | `import { Gallery } from "@repo/ui"` | `components/gallery/gallery.stories.tsx` | One hero image (use the page banner) or a grid of linked cards (`CardGrid`) |
| `plural`, `resultCount` | `packages/ui/src/lib/format.ts` | "3 works"; "3 of 12 works" while filtered | `import { plural, resultCount } from "@repo/ui"` | — (used in `stories/filterable-listing.stories.tsx`) | Localised copy (no i18n here) |
| Filterable listing (pattern) | `packages/ui/src/stories/filterable-listing.stories.tsx` | Reference composition: `FilterPanel` → `role="status"` `resultCount` → `CardGrid` of `Card`s → `EmptyState` (clear action) or error `EmptyState` | copy the composition | same file | — |
| `ListingFilters` | `apps/web/app/components/listing-filters/` | `FilterPanel` bound to the URL for `/works` and `/members` | `import ListingFilters from "@me/app/components/listing-filters"` | — (app) | Client-only filtering without the URL |
| `useListingQuery` | `apps/web/app/components/listing-filters/use-listing-query.ts` | Headless hook: `?q=` (debounced 300ms) plus one repeatable parameter per facet, `history.replaceState` (no server request); returns `query`, `selection`, `changeQuery`, `changeFacet`, `clear`. `useListingParams()` returns the current params for client-side filtering | relative import inside `listing-filters/` | — | State that should not be shareable as a URL |
| `ShallowLink` | `apps/web/app/components/shallow-link/` | `linkComponent` for links that only change the current page's query: `history.pushState`, no server request, no prefetch | `import ShallowLink from "@me/app/components/shallow-link"` | — (app) | Links to other pages (use `NextLink`) |
| `ListingEmpty` | `apps/web/app/components/listing-empty/` | `EmptyState` (h3) with a link back to the unfiltered listing | `import ListingEmpty from "@me/app/components/listing-empty"` | — (app) | Empty states with a button action (use `EmptyState`) |
| `DataButton` | `apps/web/app/components/data-button/` | Renders a `ButtonData` entry from site data: link when it has `href`, icon after the label | `import DataButton from "@me/app/components/data-button"` | — (app) | Buttons written in JSX (use `Button`) |

Deliberately kept apart (do not merge): `Tag` / `Badge` / `Chip` (eyebrow vs status vs filter), `FilterBar` / `FilterPanel` (links vs controlled facets), `MemberCard` / `ProfileCard` / carousel cards, `PeopleCarousel` / `TestimonialCarousel`, `ListingSection` / `TextSection`, `DataTable` / `MemberCard` list.

## 8. Storybook conventions
Storybook lives in `packages/ui` only (Storybook 11, `@storybook/react-vite`, `@storybook/addon-a11y`, `@storybook/addon-docs`).

- **Run:** `pnpm --filter @repo/ui storybook` (port 6006); static build: `pnpm --filter @repo/ui build-storybook` (output `packages/ui/storybook-static`, gitignored).
- **Setup:** `.storybook/main.ts` (stories glob `../src/**/*.stories.tsx`, Tailwind through `@tailwindcss/vite`, `staticDirs` = `apps/web/public` so `/imagery/...` paths work); `.storybook/storybook.css` loads the web app's `theme.css` and `typography.css`; `.storybook/preview.tsx` sets `data-theme` from the **Theme** toolbar (dark by default, light) and `a11y: { test: "error" }`.
- **Files:** colocated `{component}.stories.tsx` next to the component; cross-component patterns in `src/stories/`. Shared sample data in `src/stories/fixtures.ts` (not exported from the barrel); never import from `apps/web`.
- **Format:** CSF3. `const meta = { title: "Group/Name", component, tags: ["autodocs"], args } satisfies Meta<typeof X>;` `export default meta; type Story = StoryObj<typeof meta>;` The ESLint default-export rule is off for `*.stories.tsx` only.
- **Titles:** `Actions/`, `Cards/`, `Data/`, `Feedback/`, `Filters/`, `Forms/`, `People/`, `Patterns/`.
- **Story names:** `Default` always; then whichever apply: `WithSlotsAndActions` (every slot filled), `Loading`, `Empty`, `Error`, `Disabled`, `PartialDraftData` (missing image, no description, unknown counts); plus variant sweeps (`Sizes`, `TwoColumns`). Leave out a state the component cannot have, rather than faking it.
- **Controlled components:** render through a small stateful wrapper in the story file (`useState`) that keeps the value and forwards each change to the `args` callback, so the story is interactive (see `multi-select.stories.tsx`).
- **A11y:** every story must pass axe in **both** themes (the a11y panel fails on any violation). Do not silence a rule; fix the component.
- **No live singletons:** stories must not need `next/navigation`, auth or fetch. Pass `linkComponent` or plain `href`s.

## 9. Definition of Done (component change)
1. Lives in the right place: reusable → `packages/ui` (exported from `src/index.ts` with its prop types); site- or URL-bound → `apps/web/app/components/`.
2. Follows `CLAUDE.md`: kebab-case file in its own folder, `React.FC<Props>`, ref as a prop, CVA for variants, `cn()` with `className` last, theme tokens only, both themes checked.
3. Every call site migrated; duplicates and dead files deleted; no behavior change unless intended (roles, keyboard, focus, edge states).
4. A `packages/ui` component has a colocated story file covering `Default` plus the states it can have (section 8); new patterns get a `src/stories/` composite.
5. From `src/`: `pnpm check-types`, `pnpm lint` (`--max-warnings 0`) and `pnpm --filter @repo/ui build-storybook` pass; the a11y panel is clean in dark and light.
6. Docs updated: the table in section 7 when a canonical piece is added or changed, `CLAUDE.md` Current Component Status, `DESIGN.md` §3.
7. No tests are required for now (decision of 2026-12-16).
