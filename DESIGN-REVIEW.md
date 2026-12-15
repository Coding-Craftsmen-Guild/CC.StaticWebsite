# DESIGN-REVIEW.md: style and component review (Milestone 3)

This review covers the two reference templates and the `@repo/ui` library. It changes no code. You decide what gets fixed.

- **Templates:** `apps/web/app/page.tsx` (home) and `apps/web/app/guild/page.tsx` (guild).
- **Build reviewed:** the production build (`next build` then `next start`) on `main` @ `5ff4a52`.
- **Date:** 2026-12-15.
- **Tokens and inventory:** described in `DESIGN.md`. Rules are in `.claude/skills/project-style/SKILL.md`.

## 0. Method

**1. Screenshots.** Playwright took full-page screenshots of both templates, in both themes, at mobile (390×844) and desktop (1440×900) widths. All screenshots are in `design-review/screens/`.

| Page | Light | Dark |
|---|---|---|
| Home | `home-light-mobile.png`, `home-light-desktop.png` | `home-dark-mobile.png`, `home-dark-desktop.png` |
| Guild | `guild-light-mobile.png`, `guild-light-desktop.png` | `guild-dark-mobile.png`, `guild-dark-desktop.png` |

State captures are in `design-review/screens/states/`:

- `header-light-mobile.png`
- `focus-nav-light.png`
- `focus-nav-guild-keyboard.png`
- `focus-button-light.png`
- `focus-button-keyboard-light.png`
- `focus-input.png`
- `focus-toggle-dark.png`
- `hover-dropdown-light.png`
- `card-rest-light.png`
- `card-hover-light.png`
- `form-submit-empty.png`

**2. Interaction checks.**

- **Keyboard:** walked the whole page with Tab and checked focus styles.
- **Hover:** checked the nav dropdown and the cards.
- **Contact form:** submitted it empty.
- **Mobile overflow:** measured at 390px.

**3. Contrast.**

- **Text:** checked the contrast of every rendered text node against its effective background, with colors normalized through canvas.
- **Token pairs:** computed the WCAG ratios of token pairs, including latent variants that the templates do not render.
- **Non-text (1.4.11):** checked focus rings, field borders and card borders against the 3:1 minimum.

**4. Audit skills installed in Milestone 2:**

- **`web-design-guidelines`:** its rules were applied to `packages/ui/src` and `apps/web/app`.
- **`composition-patterns`:** its rules were applied to the component APIs.
- **`impeccable` audit and critique.** Its findings are merged below. The scores are still assigned by hand against the audit rubric. Nothing was written to impeccable storage, and the closing questions were skipped.

**5. impeccable detector** (engine 0.1.51, downloaded with your approval to `~/.impeccable/bin/0.1.51/`, checksum verified against the release's `engine-checksums.txt`). It ran in two ways:

- **Source scan** of `packages/ui/src` and `apps/web/app`: 0 findings. On `.tsx` files the engine only matches regex patterns. The element rules (contrast, text size, headings, overflow) do not run on source, so this count understates the real issues.
- **Rendered scan**: 8 scans covering 2 templates × light/dark × 390×844 and 1440×900, run against the production build. The engine's own Puppeteer launch fails in this environment ("No usable sandbox"). So the engine was attached over `--cdp` to a local Chromium, and the theme was set on `<html>` before each scan.
- **Raw output** is in `design-review/detector/`: one `{page}-{theme}-{viewport}.json` per scan plus `source-scan.json`. The rule names below (for example `low-contrast`) refer to that output.

The detector confirmed L4, L6, T9 and C1. It added new findings L12, T11, C15, C16, A6 and A7. It also found the real cause of the contact column overflow (C15), which corrects an earlier note in this review. Section 3.2 lists the rules that conflict with `project-style`.

**Severity:**

- **High:** fails WCAG AA, breaks a template, or misleads users.
- **Medium:** a visible inconsistency, or a gap that will spread as pages are added.
- **Low:** hygiene.

**Effort:**

- **S:** under 1h, one file.
- **M:** a few files or a new token.
- **L:** a new component behaviour, or changes across the library.

### Audit score (impeccable rubric, scored by hand, checked against the detector)

| Dimension | Score /4 | Main reason |
|---|---|---|
| Accessibility | 2 | Focus ring under 3:1, dropdown not reachable by keyboard, no form validation, carousel autoplay without pause, footer contrast, skipped heading levels |
| Performance | 3 | `transition-all`, `backdrop-blur` on most surfaces, `<img>` without dimensions, hero video |
| Theming | 2 | `text-white` and `gray-500` outside the tokens, leftover `main`/`side` tokens, `data-theme="white"`, no semantic tokens for focus, error, border or elevation |
| Responsive | 1 | 12-column spans are not responsive, a column gap on 12-track grids collapses the tracks, mobile pages overflow to 623–720px, no mobile nav |
| Implementation integrity | 3 | Coherent visual language and consistent token use; drift in arbitrary sizes and duplicated helpers |
| **Total** | **11/20** | **Acceptable**: a solid desktop visual system; responsive and accessibility foundations are missing |

### What works (keep it)

- **Body text contrast is strong.** Body, heading and muted text are all ≥ 7:1 in both themes. The only text failure is the footer copyright (L4).
- **Tokens are used consistently.** Nearly all colors go through tokens. The light/dark brand swap (purple ↔ gold) is deliberate and works.
- **The dark theme is cohesive.** Hierarchy, borders and the gold accent read well at desktop size (`home-dark-desktop.png`).
- **`contact-section.tsx` uses the right span pattern:** `colSpan={12} className="lg:col-span-6"` is the one to copy for C1. However, it still overflows on mobile because of C15. *(An earlier draft of this review called it "the one responsive section". The detector run showed that was wrong.)*
- **Tab order is logical** where elements are focusable.

---

## 1. Light theme

| # | Finding | File | Screenshot | Sev | Proposed fix | Effort |
|---|---|---|---|---|---|---|
| L1 | **The button focus ring fails 3:1.** The ring is `focus:ring-2 ring-brand-primary/50`. It measures **2.56:1** on `background` and **2.68:1** on `background-elevated` (WCAG 2.4.11 / 1.4.11). It is also `focus:` rather than `focus-visible:`, so a mouse click shows the ring and a programmatic focus shows nothing useful. | `packages/ui/src/components/button/button.tsx:12` | `states/focus-button-keyboard-light.png`, `states/focus-button-light.png` | High | Add a `--color-focus` token: brand-primary at full opacity in light, well above 3:1. Then use `focus-visible:outline-2 outline-offset-2 outline-focus` as one shared focus style. | S |
| L2 | **Nav links and the theme toggle have no designed focus style.** They show only the browser's default 1px `auto` outline, which differs by browser and is thin against the glass header. | `header/header-nav-item.tsx`, `header/header-theme-toggle.tsx` | `states/focus-nav-light.png`, `states/focus-toggle-dark.png` | Medium | Apply the shared focus style from L1. | S |
| L3 | **Form fields show focus by border color only.** They use `focus:outline-none focus:border-brand-primary`: a 1px color change with no ring. In the templates the form sits in a media zone (dark palette), but the components have the same problem in light. | `form/input.tsx:12`, `form/select.tsx:14`, `form/textarea.tsx:10` | `states/focus-input.png` | High | Keep the border change and add the shared `focus-visible` outline from L1. | S |
| L4 | **The footer copyright fails AA.** It is `text-xs text-foreground-light/50`, which measures **2.48:1** in light and 3.56:1 in dark: both below 4.5:1 at 12px. *Detector `low-contrast`: 2.5:1 (#9a97a3 on #f0edf8) and 3.6:1 (#6e6a88 on #150f2e) in all 8 scans.* | `footer/footer-copyright.tsx:10` | `home-light-desktop.png` (footer) | High | Use plain `text-foreground-light`: about 9:1 in light. | S |
| L5 | **The dropdown descriptions are below AA.** They are `text-xs text-foreground-light/70`, which is 4.16:1 at 12px in light (5.60 in dark). | `header/header-nav-item.tsx:60` | `states/hover-dropdown-light.png` | Medium | Drop the `/70`, or use a `muted` text token tuned to ≥ 4.5:1 in each theme. | S |
| L6 | **Placeholders are below 4.5:1.** They use `placeholder:…/60`: 3.09:1 in light and 4.17:1 in the media zone. The placeholders are also the only hint of each field's format. *Detector `low-contrast`: all three contact placeholders are 4.2:1 (#8784a0 on #26233f) on every mobile scan.* | `form/input.tsx:13`, `form/textarea.tsx:11`, `form/select.tsx` (`isEmpty` color) | `states/focus-input.png` | Medium | Raise the placeholder color to ≥ 4.5:1 through a `muted` token. Keep the visible labels, which already exist. | S |
| L7 | **The surface hierarchy is inverted on elevated rows.** Cards are filled with `background/80` (#f0edf8). On a `background-elevated` row (#fff) that makes each card *darker* than the row it sits on. The layer steps are tiny: 1.12:1 between card and row, and 1.16:1 between page and elevated. There are no shadows. Page, card and raised layers can be told apart only through the `/30` border. | `card/card.tsx:9` (fill), `container/grid-row-container.tsx` (row bg) | `home-light-desktop.png`, `states/card-rest-light.png` | Medium | Make the card fill follow its context: `background-elevated` on `background` rows. On elevated rows, use a third `surface-raised` token or a subtle shadow token (T5). In dark, the same steps (1.07 and 1.09) are carried by the borders, which is acceptable. | M |
| L8 | **Cards have a hover style but do nothing.** Hovering changes the border and background. The cursor stays `auto` and `select-none` blocks text selection, so the card looks clickable but is not. | `card/card.tsx:9,13` | `states/card-rest-light.png` vs `states/card-hover-light.png` | Medium | Apply hover styles only when the card has a real link (see C6). Remove `select-none`. | S |
| L9 | **Interaction states are missing.** No component has an active/pressed state. The only disabled style is `disabled:opacity-50` on Button. No component has any error, invalid or read-only state. | `button/button.tsx:13`, `form/*` | `states/form-submit-empty.png` | High (error), Medium (others) | Add `error` and `success` tokens (T4). Add `aria-invalid:` styles to Input, Select and Textarea. Add an `active:` step to Button. Make the disabled style a token pair (fill and text) rather than opacity alone. | M |
| L10 | **Latent contrast failures in Button variants the templates do not render yet:** <br>• Filled **secondary** in light is white on gold: **1.90:1**. <br>• Ghost **secondary** in light is gold text: **1.64:1** on `background` and **1.90:1** on elevated. <br>• Filled primary in dark is white on gold: 1.90:1. <br>• Ghost secondary in dark is purple text: 1.88 / 1.73:1. <br>The first page that uses one of these will fail AA. | `button/button.tsx:41,47,74-88` | none (variants not rendered) | High (latent) | Add an `on-brand-primary` / `on-brand-secondary` token pair (T1): dark text on gold, white on purple. Ghost secondary in light should use `brand-secondary` only as an accent (border or underline), not as text color, or use a darker gold text token. | S–M |
| L11 | **The card border is weak.** `brand-primary/30` against the card fill is 1.70:1. That is acceptable for a non-interactive card, which 1.4.11 does not cover. If cards become links (C6), the border is their only boundary. | `card/card.tsx:9` | `states/card-rest-light.png` | Low | Use a `border` token at ≥ 3:1 if cards become interactive. Otherwise leave it. | S |
| L12 | **Text over media sits at the AA edge.** *(New from the detector.)* <br>• The home hero paragraph ("A curated network…") is **4.49:1** over the playing video in light desktop (`low-contrast`, video underlay). <br>• A guild history paragraph ("This era marks the foundation…") is **4.4:1** pixel contrast over its background image (guild light desktop). <br>Both depend on what is under the text, so some video frames will be worse. | `apps/web/styles/theme.css:76-84` (`.background-filter`), `background/background.tsx:26,42` | `home-light-desktop.png` (hero), `guild-light-desktop.png` | Medium | Make the overlay a token (for example `--color-media-scrim`) and strengthen it until the text is ≥ 4.5:1 against the brightest frame, not the median. | S |

---

## 2. Tokens

| # | Finding | File | Screenshot | Sev | Proposed fix | Effort |
|---|---|---|---|---|---|---|
| T1 | **There is no "on-brand" text token.** Filled buttons hardcode `text-white`. White works on purple but fails on gold (L10), and the brand roles swap between themes. | `button/button.tsx:41,47` | none (latent) | High | Add `--color-on-brand-primary` and `--color-on-brand-secondary` to `@theme` and the dark block, then use them in the filled variants. | S |
| T2 | **There are no semantic tokens for focus, border, muted text, error or success.** Each of these is improvised with an opacity modifier (`/30`, `/50`, `/60`, `/70`), and none of those values are tuned for contrast. | `apps/web/styles/theme.css` | L1, L4–L6 | High | Add `focus`, `border`, `border-strong`, `muted` (text), `error` and `success`, each with a deliberate light and dark value. Most of L1–L9 then becomes a token swap. | M |
| T3 | **Form fields use a raw palette color.** `bg-gray-500/20` is outside the token set and reads differently on purple and on white. | `form/input.tsx:10`, `form/select.tsx:12`, `form/textarea.tsx:8` | `states/focus-input.png` | Medium | Add a `field` (input surface) token per theme. | S |
| T4 | **The leftover tokens `--color-main` and `--color-side` are light-only.** They have no dark value, and `main` is still used in CardImage's gradient, so that gradient does not adapt in dark. | `theme.css:4-5`, `card/card-image.tsx:14` | `home-dark-desktop.png` (card images) | Low | Replace `to-main` with a theme token (`to-brand-primary-light` or a new `media-tint`), then delete `main` and `side`. | S |
| T5 | **There are no shadow or elevation tokens.** No component uses `shadow-*`, so elevation relies only on fill and border (see L7). | `theme.css` | `home-light-desktop.png` | Medium | Add one or two elevation tokens (`--shadow-raised`, `--shadow-overlay`). The overlay one is for the nav dropdown, which floats with only a border today. | S |
| T6 | **`[data-has-background]` copies the whole dark block.** It is a second copy that can drift. | `theme.css:98` vs `theme.css:112` | none | Low | Use one rule, `[data-theme="dark"], [data-has-background] { … }`. | S |
| T7 | **Theme initialization is incomplete.** <br>• `data-theme="white"` is not a defined theme; the page falls into light only because `white` matches nothing. <br>• No `color-scheme` is set, so native controls and scrollbars stay light in dark. <br>• No `theme-color` meta. <br>• The toggle does not persist and ignores `prefers-color-scheme`. | `apps/web/app/layout.tsx:49`, `header/header-theme-toggle.tsx` | `home-dark-*.png` | Medium | Use `data-theme="light"`, add `color-scheme: light` / `dark` per theme, and add a `theme-color` meta. Persistence and the system preference are behaviour changes; decide separately. | S (M with persistence) |
| T8 | **Control sizes are arbitrary and do not line up.** <br>• Button uses `min-h-[28/36/44/52/60px]`. <br>• Input and Select use `h-[36/48/56px]`. <br>• So `md` is 44px for a Button but 48px for an Input; `lg` is 52px vs 56px. A button next to an input of the same size is misaligned. | `button/button.tsx:28-32`, `form/input.tsx:19-21`, `form/select.tsx:20-22` | `home-light-desktop.png` (contact form) | Medium | Propose `--spacing-control-sm`, `-md` and `-lg` tokens (36, 44 or 48, 52 or 56: pick one scale) and use them in both components. | M |
| T9 | **Tag uses sub-scale text and spacing.** Small is `text-[10px] gap-[4px] py-[2px]` and xsmall is `text-[8px] px-[6px] py-[1px]`. 8px text is below a legible minimum, and neither value is on the type scale (smallest is `xs`, 12px). *Detector `undersized-ui-text`: the six craft Tags ("Software Craft", "Cloud Craft", …) render at 10px, below the 11px floor, in every home scan.* | `tag/tag.tsx:14-15` | `home-light-desktop.png` (card image tags) | Medium | Add a `2xs` (10px) type token and remove the xsmall variant. Spacing becomes a `2xs` spacing token (4px), which is also needed by `header-nav-item.tsx:43` (`gap-[4px]`). | S |
| T10 | **Other arbitrary values and rule breaks:** `min-w-[180px]` on the dropdown, and `font-sans` in Button. The `font-sans` breaks the CLAUDE.md rule against font families in component classes. | `header/header-nav-item.tsx:51`, `button/button.tsx:10` | none | Low | Add a `--width-menu` token. Drop `font-sans`, since `typography.css` already styles `button`. | S |
| T11 | **There is no measure (line-length) token.** *(New from the detector.)* Detector `line-length` on desktop: <br>• Home hero and intro paragraphs run **~144–147 characters** per line. <br>• Three guild paragraphs run **~95–98 characters**. <br>The target is under 80. Paragraphs span their full column because nothing limits their width. | `apps/web/app/components/sections/hero-banner/hero-banner.tsx:33`, `text-section/text-section.tsx:40-42`, `theme.css` | `home-light-desktop.png` (hero, intro), `guild-light-desktop.png` | Medium | Add a `--container-prose` token (about 65–72ch) and apply `max-w-prose` to body paragraphs in the text sections. | S |

**Token parity:** the brand swap is deliberate and `foreground`/`foreground-light` are tuned per theme. Every token except `main` and `side` (T4) has a deliberate dark value. The parity gap is in the **missing** semantic tokens (T1, T2, T3, T5); the existing ones are fine. The `/opacity` workarounds are where the light theme falls below AA, because an opacity that reads well on #150F2E does not on #f0edf8.

---

## 3. Components (`packages/ui`)

| # | Finding | File | Screenshot | Sev | Proposed fix | Effort |
|---|---|---|---|---|---|---|
| C1 | **The grid is not responsive.** `colSpan` maps to a fixed `col-span-N`, so `col-span-4` stays a third of the width at 390px. On mobile the home page is **623px wide** (118 overflowing elements) and the guild page is **720px** (75). On home mobile the portfolio and crafts cards are crushed to about 100px with broken words. The footer copies the same colSpan map. *Detector `text-overflow` (home mobile, both themes): 8 card `h4`s overflow their box by 38–101px and 3 `p.text-sm` by 46–50px.* | `container/grid-column-container.tsx:3-20`, `footer/footer-column.tsx` | `home-light-mobile.png`, `guild-light-mobile.png`, `home-dark-mobile.png` | High | Make `colSpan` responsive: either `colSpan={{ base: 12, md: 6, lg: 4 }}` or a `span` variant set (`full`, `half`, `third`, `two-thirds`) that collapses to 12 below `md`. Share one map with the footer. | M |
| C2 | **The header has no mobile layout.** The nav is a single row with no menu button. At 390px the logo is squashed to a sliver and the nav runs off-screen. The nav is the main cause of the overflow measured in C1. | `header/header-nav.tsx`, `header/header.tsx` | `states/header-light-mobile.png` | High | Collapse the nav below `md` into a disclosure panel: a button with `aria-expanded` and `aria-controls`. Give the logo a fixed size (`shrink-0`). | L |
| C3 | **The nav dropdown works on hover only.** It uses `hidden group-hover:block`. Tabbing onto "Guild" or "Crafts" does not open it, so keyboard users cannot reach its links. It has no `aria-expanded` or `aria-haspopup`. | `header/header-nav-item.tsx:50` | `states/focus-nav-guild-keyboard.png` vs `states/hover-dropdown-light.png` | High | Make the trigger a `<button aria-expanded>` that opens on click and Enter, closes on Esc, and also opens on `group-focus-within:block`. Reuse the same disclosure logic in C2. | M |
| C4 | **Form components have no state API.** Input, Select and Textarea have no `error` or `invalid` styling. FormFieldset wraps a single control in a `<fieldset>`, which is the wrong element for that, and has no hint or error slot or `aria-describedby` wiring. Textarea has no CVA or sizes and builds its classes with `.join(" ")`, which breaks the `cn()` rule. Select takes an `isEmpty` boolean that could be derived from `value`. | `form/input.tsx`, `form/select.tsx:32`, `form/textarea.tsx`, `form/form-fieldset.tsx` | `states/form-submit-empty.png` | High | Rename the wrapper to a `FormField`: a `div`, a label, a `hint` and an `error` slot, with ids wired through `aria-describedby` and `aria-invalid`. Give Textarea the shared CVA. Derive the placeholder style from `:placeholder-shown` or the value, and drop `isEmpty`. | M |
| C5 | **Button has no link rendering or pressed state.** <br>• It cannot render as a link (no `asChild` or `href`), so the app wraps it in `NextLink`. That produces nested `a > button`, which is invalid and announced twice. <br>• It has no active/pressed state and no loading state. <br>• It uses `transition-all`, and the `backdrop-blur-sm` on every button costs paint. | `button/button.tsx:10-13`, `apps/web/app/components/sections/text-section/text-section.tsx:48-49` | `home-light-desktop.png` (text section CTA) | Medium | Add `asChild` (Radix Slot pattern) or a `ButtonLink` built from `buttonVariants`, and `active:` styles. Replace `transition-all` with `transition-colors`. Make the blur opt-in. | M |
| C6 | **CardCtaLink is not a link.** It renders a `<span>` and ignores its `href` prop. Every "Explore the work →" and "Explore craft →" on both templates looks like a link but cannot be clicked or focused. Card also takes no HTML props (no `id`, `aria-*`), and its hover and `select-none` are covered in L8. | `card/card-cta-link.tsx:6,11`, `card/card.tsx:13,33` | `home-dark-desktop.png`, `states/card-hover-light.png` | High | Render an anchor through a `linkComponent` prop (the same pattern as Breadcrumbs). Optionally use a stretched link so the whole card is clickable, with the hover style shown only then. Spread the HTML props in Card. | S–M |
| C7 | **CardImage has three problems:** <br>• It is a raw `<img>` with no `width` or `height`, which causes layout shift. <br>• It hardcodes `/imagery/logo.webp` as a `-z-10` backdrop, so app content is baked into the library. <br>• Its gradient uses the light-only `main` token (T4). | `card/card-image.tsx:12-15` | `home-light-desktop.png` (card images) | Medium | Take the image through a `component` or `media` prop, like `ImageMedia`. Move the logo into the app. Make the gradient a token. | M |
| C8 | **The carousel autoplays with no pause control.** Autoplay is on by default with loop, and pausing happens only on mouse-enter. That fails **WCAG 2.2.2** (moving content over 5s needs a pause). It does not respect `prefers-reduced-motion`. The side slides are clipped at desktop, and on mobile the reviews carousel (`slidesPerView={2}`) overflows. `spaceBetween={20}` is hardcoded, and the component is exported under two names. | `carousel/carousel3d.tsx:18,28,43`, `apps/web/app/components/sections/reviews-section/reviews-section.tsx:35` | `home-light-mobile.png`, `home-light-desktop.png` (reviews) | High | Default autoplay to off. When it is on, add a visible pause/play button, stop on focus, and disable it under reduced motion. Make `slidesPerView` responsive (Swiper `breakpoints`). Map the spacing to a token. Keep one export name. | M |
| C9 | **The hero video ignores reduced-motion and lacks `playsInline`.** It autoplays without `playsInline`, which iOS needs for inline playback, and it has no reduced-motion handling and no pause. No `prefers-reduced-motion` or `motion-*` usage exists anywhere in the repo. | `background/background.tsx:27-29`, `video/video.tsx` | `home-light-desktop.png` (hero) | Medium | Pass `playsInline`. Under `motion-reduce`, show the `thumbnail` instead of playing. | S |
| C10 | **Header logo, Avatar and ProfileCard have small issues:** <br>• HeaderLogo renders an empty title `<span>` when it has no title. <br>• Avatar is a `<span>` with no `role="img"`, and its initials inherit the global `span` color rule. <br>• ProfileCard overrides padding with `p-sm` and uses a `<label>` for the role, but a label without a control is the wrong element. | `header/header-logo.tsx`, `avatar/avatar.tsx`, `profile-card/profile-card.tsx` | `guild-light-desktop.png` (members) | Low | Render the title only when it is set. Give Avatar `role="img"` and `aria-label`, with an explicit text color. Use `<p>` for the ProfileCard role. | S |
| C11 | **Breadcrumbs lack `aria-current="page"` on the last item.** The `/50` separator is fine because it is `aria-hidden`. | `breadcrumbs/breadcrumbs.tsx` | `guild-light-desktop.png` | Low | Add `aria-current="page"` to the last item. | S |
| C12 | **Code is duplicated and Footer merges classes in the wrong order.** `defaultLinkComponent` is copied in 4 files. Footer calls `cn(className, …)`, which lets internal classes override the consumer's (CLAUDE.md requires className last). | `breadcrumbs.tsx:4`, `header-logo.tsx:3`, `header-nav-item.tsx:4`, `footer-links.tsx:8`; `footer/footer.tsx:15` | none | Low | Move the default link into `lib/` and export it once. Swap the `cn` argument order. | S |
| C13 | **Tag renders a `div`,** so it cannot sit inside inline text or a `<p>`. | `tag/tag.tsx` | none | Low | Render a `span` (with `inline-flex`). | S |
| C14 | **The site has no skip link,** so keyboard users must tab through the whole header on every page. | `header/header.tsx` / `apps/web/app/layout.tsx` | `states/focus-nav-light.png` | Medium | Add a visually hidden "Skip to content" link targeting `<main id>`. | S |
| C15 | **A column gap on a 12-track grid collapses the tracks on mobile.** *(New from the detector.)* `Section` is `grid-cols-12`, and the contact section adds `gap-xl`, a 64px column gap. At 390px the 11 gaps alone are 704px, wider than the 358px content box. So all 12 tracks resolve to 0px, and a `col-span-12` column is 704px wide. That is why the contact column runs about 330px past the viewport (detector `body-text-viewport-edge` on all 4 mobile scans), even though it uses the correct `colSpan={12} lg:col-span-6` pattern. The other sections that add `gap-md` (24px) to a 12-track grid will hit the same limit on narrow screens or with nested grids. Setting `min-width: 0` does not fix it. | `contact-section.tsx:60` (`gap-xl`); at risk: `portfolio-section.tsx:33`, `people-section.tsx:26`, `card-listing-section.tsx:32`, `reviews-section.tsx:30`, `text-image-section.tsx:31` (`gap-xl`), `apps/web/app/page.tsx:53` | `home-light-mobile.png`, `guild-light-mobile.png` (contact) | High | Use `gap-y-*` only for row spacing on 12-track grids. Put the column spacing inside the columns, or make the column gap responsive (`gap-x-sm lg:gap-x-xl`). Document the rule in `DESIGN.md` §3 alongside C1. | S |
| C16 | **Library components hardcode heading levels, so pages skip levels.** *(New from the detector.)* <br>• CardContent renders `<h4>`. <br>• ProfileCard and FooterLinks render `<h5>`. <br>Detector `skipped-heading` (every scan): h2 "The Disciplines We Master." → h4 "Software Craft"; h2 "Works Created by the Guild." → h4 "Platform Architecture Overhaul"; h2 "Talk to a Craftsman." → h5 "Guild Intake". The app does the same with `contact-section.tsx:93` `<h4>Send a Message</h4>`. Screen-reader heading navigation loses its structure. | `card/card-content.tsx:11`, `profile-card/profile-card.tsx:25`, `footer/footer-links.tsx:37`, `contact-section.tsx:93` | `home-light-desktop.png`, `guild-light-desktop.png` | Medium | Add an `as` (or `headingLevel`) prop that defaults to `h3`, and keep the visual size in a class so the size and the level are independent. | S–M |

### 3.1 Templates and app (outside the library, same rules)

| # | Finding | File | Screenshot | Sev | Proposed fix | Effort |
|---|---|---|---|---|---|---|
| A1 | **The contact form accepts an empty submit.** There is no `<form>` element and no `required` fields. The submit button's `onClick` sets `submitted` with no checks, so an empty form shows **"Your message has been sent"**. The inputs have no `name` or `autocomplete`. "Send another message" is a raw `<button>` instead of the library Button. The placeholder uses `...` instead of `…`. | `apps/web/app/components/sections/contact-section/contact-section.tsx` (submit ~:142, placeholder :132) | `states/form-submit-empty.png` | High | Use a real `<form onSubmit>` with `required`, `type="email"`, `name` and `autocomplete`. Validate before showing success, with errors shown through the C4 slots. Use the library Button. | M |
| A2 | **Section column spans are fixed** (same cause as C1): <br>• `Card className="col-span-4"` in both listing sections <br>• `colSpan={8}` banners <br>• `colSpan={6}` text and image pairs | `card-listing-section.tsx:41`, `portfolio-section.tsx:40`, `standard-banner.tsx:42`, `text-background-section.tsx:35`, `text-image-section.tsx:32,36` | `home-light-mobile.png`, `guild-light-mobile.png` | High | After C1, switch these to the responsive spans. Copy the contact section's span pattern, and fix its gap (C15). | S |
| A3 | **Two guild links are broken:** `/craftsmanship-philosophy` and `/guild/members` return 404. | `apps/web/app/data/guild/history-sections.ts:26,47` | `guild-light-desktop.png` | Medium | Point them at existing routes, or remove the links until the pages exist. | S |
| A4 | **The home page uses the deprecated `objectFit="cover"` prop** on `next/image`. | `apps/web/app/page.tsx:25,30,35` | none | Low | Replace it with `className="object-cover"`. | S |
| A5 | **The metadata is still the create-next-app default.** The title is "Create Next App". | `apps/web/app/layout.tsx:26-27` | none | Low | Set the real title, description and theme-color (with T7). | S |
| A6 | **The hero "SCROLL" cue breaks three rules.** *(New from the detector.)* It is `text-[10px]` (detector `undersized-ui-text`, below the 11px floor, in all 4 home scans), it sets `font-sans`, and it uses an arbitrary `tracking-[0.12em]`. The rest of its spacing is off the token scale: `bottom-9`, `gap-1.5` and `h-10`. | `apps/web/app/components/sections/hero-banner/hero-banner.tsx:46-50` | `home-light-desktop.png`, `home-light-mobile.png` (hero) | Low | Use the `2xs` type token from T9 (or `xs`), drop `font-sans`, and use spacing tokens. Mark it `aria-hidden`, since it is decoration. | S |
| A7 | **Text wrapping and copy (detector advisories).** <br>• `straggler`: about 5 paragraphs per page end with a single word on the last line. <br>• `unbalanced-heading`: several h2s break with a short last line. <br>• The guild body copy uses about 20 em dashes, which the detector flags as overuse. | `apps/web/styles/typography.css`; `apps/web/app/guild/history-content.json` | `guild-light-desktop.png` | Low | Add `text-wrap: balance` to `h1`–`h5` and `text-wrap: pretty` to `p` in `typography.css`, which is one global change. The em dashes are a content decision. | S |

### 3.2 Detector rules that conflict with `project-style` (reported, not proposed)

The detector also flagged the patterns below as generic "AI-look" design. Each is a deliberate part of the reference templates, and `project-style` says to match the templates. So they are listed for your judgment, not as fixes.

| Rule | What it flagged | Why it stays unless you decide otherwise |
|---|---|---|
| `overused-font` | Inter is 82–85% of the rendered text | Inter is the brand body font (`DESIGN.md` §1, `typography.css`). |
| `hero-eyebrow-chip` | A Tag above the hero `h1` | It is the template eyebrow pattern (Tag variant `default`). |
| `icon-tile-stack` | 54px icon tiles above the `h4` in the 6 craft cards | It is the CardIcon pattern in the crafts listing. |

---

## 4. Top 10: the order I would fix them in

The order puts foundations first. Tokens and responsive primitives come early, so later fixes become one-line swaps and no file is touched twice.

| # | Fix | Findings | Sev | Effort | Why it is in this position |
|---|---|---|---|---|---|
| 1 | **Make GridColumnContainer responsive, then update the section spans; replace column gaps on 12-track grids with `gap-y-*` or responsive `gap-x-*`** | C1, C15, A2 (+ footer map) | High | M | Both templates break on phones. C15 means fixing the spans alone will not stop the contact column overflowing. Every later visual check depends on mobile working. |
| 2 | **Build the mobile header: disclosure nav and fixed logo** | C2 | High | L | This is the other half of the mobile overflow. |
| 3 | **Add semantic tokens: `focus`, `on-brand-*`, `border`, `muted`, `field`, `error`, `success`, elevation; clean up `main`/`side`, `data-theme="white"` and the duplicated dark block** | T1–T7, L10 | High | M | Most of the contrast and state fixes below become token swaps. Fixes the latent Button failures in both themes. |
| 4 | **Build the focus system: one `focus-visible` outline from the `focus` token on Button, nav, toggle and fields; add a skip link** | L1–L3, C14 | High | S | Gives a WCAG 2.4.11 pass across every interactive element at low cost once #3 exists. |
| 5 | **Make the nav dropdown keyboard-accessible (button, `aria-expanded`, Esc, focus-within)** | C3 | High | M | Shares its disclosure logic with #2. |
| 6 | **Add form states and fix the contact form: FormField with hint/error, `aria-invalid` styles, Textarea CVA, drop `isEmpty`; real `<form>` with validation** | C4, L9, A1 | High | M | Fixes the false "message sent" on an empty submit. Needs the `error` token from #3. |
| 7 | **Make card CTAs real links and fix Button as a link (`asChild` / ButtonLink, no nested `a > button`); hover only on interactive cards; remove `select-none`** | C6, C5, L8, L11 | High | M | Every "Explore …" CTA on both templates is currently dead. |
| 8 | **Fix contrast: footer copyright, dropdown description, placeholders, input boundary ≥ 3:1, a stronger media scrim behind hero and section text** | L4–L6, L12, input border 1.91:1 | High | S | Mostly a swap to the `muted`/`border` tokens from #3. |
| 9 | **Fix motion: reduced-motion for the hero video and carousel, a pause control, autoplay off by default, responsive `slidesPerView`, `transition-colors`, `playsInline`** | C8, C9, C5 (transition) | High | M | Fixes WCAG 2.2.2 and the reviews overflow on mobile. |
| 10 | **Fix the light surface hierarchy, type and structure, then clean up: card fill follows context or uses `surface-raised` and a shadow token; heading-level `as` prop on CardContent, ProfileCard and FooterLinks; a prose measure token and `text-wrap` in `typography.css`; control-height tokens (Button and Input parity); a `2xs` token in Tag and the hero SCROLL cue; dedupe `defaultLinkComponent`; footer `cn` order; CardImage props; 404 links; `objectFit`; metadata** | L7, C16, T11, A7, T8–T10, A6, C7, C10–C13, A3–A5 | Medium/Low | M | Polish and consistency, once the functional and accessibility work is done. |

**Not in the top 10, decide separately:**

- Theme persistence and `prefers-color-scheme` (T7). This is a behaviour change rather than a style fix.
- The detector's design-judgment rules in §3.2 (Inter, the eyebrow chip, icon tiles). They conflict with the templates, so `project-style` keeps them unless you decide otherwise.
- The em-dash density in the guild copy (A7). This is a content decision.

## 5. Fix status (branch `design-review-fixes`)

All ten fixes in §4 are done on the `design-review-fixes` branch. `DESIGN.md`, `CLAUDE.md` and the `project-style` skill now describe the code after the fixes. Screenshots and detector output after the fixes are in `design-review/after/`.

| # | Status | Notes |
|---|---|---|
| 1 | Done | `GridColumnContainer` takes a responsive `colSpan` (`lib/col-span.ts`). Sections and the footer use responsive spans. 12-track grids use `gap-y-*` plus `gap-x-*` from a breakpoint. No horizontal overflow at 390px on either template in either theme. |
| 2 | Done | `HeaderNav` has a mobile menu panel below `md` (opens with a button that sets `aria-expanded`, closes on Esc or a link click) and an `actions` slot. The theme toggle stays visible. |
| 3 | Done | Tokens added: `surface-raised`, `muted`, `on-brand-*`, `border`/`border-strong`, `focus`, `field`, `error`, `success`, `disabled`/`on-disabled`, `media-scrim*`, `shadow-raised`/`shadow-overlay`, `2xs`, `control-*`, `measure`, `menu`. `main`/`side` removed. `data-theme="light"`, `color-scheme`, `viewport.themeColor`. |
| 4 | Done | A global `:focus-visible` outline uses the `focus` token. The skip link is the first Tab stop and moves to `main#main`. |
| 5 | Done | Nav items have a chevron disclosure button (`aria-expanded`). Esc closes the menu and returns focus, and the menu also closes when focus leaves it. |
| 6 | Done | `FormField` handles hint, error and `aria-invalid`. Textarea uses CVA. `isEmpty` removed. The contact form is a real `<form>` that validates and moves focus to the first error. |
| 7 | Done | `Button asChild`, and `CardCtaLink` is a real link (stretched, with sr-only `context`). Hover styles apply only to `Card interactive`. `select-none` removed. |
| 8 | Done | Text uses the `muted` and `border` tokens, and media text sits over a stronger scrim. The detector still flags the hero paragraph, but that is a false positive: it samples the unfiltered video frame. Measured contrast is 10.5–11.1:1 against the median background and 7.4:1 against the brightest pixel. |
| 9 | Done | `usePrefersReducedMotion` respects reduced motion for the hero video and the carousel. The carousel has autoplay off by default, a pause button, and responsive `slidesPerView`. Video has `playsInline`. |
| 10 | Done | `surface-raised` with `shadow-raised` for cards. `as` heading props (default h3). Measure token and `text-wrap`. Control heights. `text-2xs` is 11px, not 10px, so the small text stays legible. `DefaultLink` deduped. `CardImage` has a `fallback` slot. 404 links, `objectFit` and metadata fixed. |

Detector findings went from 182 to 48. Most of the remaining 48 come from the rules listed below as not done, plus the 4 low-contrast false positives.

**Not done, still for you to decide:** T7 theme persistence and `prefers-color-scheme`; the §3.2 design-judgment rules (Inter, eyebrow chip, icon tiles, monotonous spacing); the A7 em-dash copy.

**API changes:** `FormFieldset` now takes `legend`. `CardImage` takes `fallback` as a slot. The `Carousel` alias, Tag `xsmall` and Select `isEmpty` are removed. `Carousel3D` `autoplay` now defaults to false. `CardContent`, `ProfileCard` and `FooterLinks` render `h3` by default.
