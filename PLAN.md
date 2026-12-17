# Website plan — Coding Craftsmen Guild

Status: draft, 2026-12-16. Branch `premium-dark`.

Scope: a **static build of the design**. Every page from `guidelines/` is built with sample content kept in the repo. No CMS, backend, accounts or editor. Member micro-sites are customizable through a layout file per member, so the design shows how profiles can differ without an editor.

When the guidelines and the code disagree, follow the code (`CLAUDE.md`); open points are in [Open decisions](#8-open-decisions).

---

## 1. Where we are

| Area | State |
|---|---|
| Home `/` | Built |
| The Guild `/guild`, philosophy, how-it-works, history | Built |
| Crafts `/crafts`, `/crafts/[slug]` | Stub |
| Members `/members`, `/members/[slug]` | Stub |
| Portfolio `/portfolio`, `/portfolio/[slug]` | Stub |
| Articles `/articles`, `/articles/[slug]` | Stub |
| Contact `/contact` | Stub (the contact form exists on Home with a stub sender) |
| Content | Hard-coded in `apps/web/app/data/page-content.ts` and per-page `*-sections.ts` |

---

## 2. Pages

Routes use the guideline names (`09-guild-language.md`): Works and Insights instead of Portfolio and Articles (D1).

| Page | Route | Contents |
|---|---|---|
| Home | `/` | Built. Point its member, work and insight cards at the new sample data |
| The Guild | `/guild/*` | Built |
| Crafts | `/crafts` | Banner; grid of crafts (icon, name, one-line promise, member and work counts) |
| Craft detail | `/crafts/[craft]` | Banner; what the craft covers; capabilities; technologies; craftsmen in this craft; works; insights; contact block |
| Members | `/members` | Banner; craft filter; member cards (avatar, name, primary craft, headline, skills) |
| Member micro-site | `/members/[slug]`, `/members/[slug]/[tab]` | See §4 |
| Works | `/works` | Craft filter; image cards |
| Work | `/works/[slug]` | Cover; summary; client; problem; solution; approach; tech stack; outcome numbers; craftsmen involved; testimonial; related works; contact block |
| Insights | `/insights` | Featured insight; type and craft filter; stacked list |
| Insight | `/insights/[slug]` | Title, author, date, reading time, tags; body at reading width; code blocks; author card; related; contact block |
| Contact | `/contact` | Inquiry type (contact, consultation, partnership) + the existing form; who answers |
| 404 | — | Branded not-found page |

All detail pages are pre-rendered with `generateStaticParams` from the sample data.

### Rules every page follows

- **Craftsman contact block** at the end of every page (`06`): one member card picked from context (craft lead, work lead, author, the member themself) with a "Talk to <name>" action linking to `/contact`.
- **Cross-links**: member ↔ works ↔ crafts ↔ insights. Detail pages end with a related row.
- Rows follow the templates: `GridRowContainer` → `GridColumnContainer` → `Section`; 3–6 rows per page; alternating surfaces; foil rule between rows.
- Listings reflow 3 → 2 → 1 columns. `CardListingSection` stays at 3 today; fix it first.
- Filters are links with search params (no client state), so the static build keeps working.
- Each page sets its title and description through `metadata` / `generateMetadata`; breadcrumbs from depth 2.

---

## 3. Sample content

Typed TS files in `apps/web/app/data/` (same approach as `page-content.ts`), one per entity, with types in one place:

| Entity | Fields | Links to |
|---|---|---|
| Craft | slug, name, icon, promise, description, capabilities, technologies | lead member |
| Member | slug, name, photo, headline, location, primary craft, secondary crafts, bio, experience, skills, links, availability, `profile` (§4.3) | crafts |
| Work | slug, title, summary, client, problem, solution, approach, tech stack, outcome numbers, status, period, cover | crafts, members (with role), testimonial |
| Insight | slug, title, type, excerpt, body, cover, date, reading time, tags | authors, crafts, works |
| Testimonial | quote, name, role, company | work |

Small helpers (`getMember`, `getWorksByCraft`, `getInsightsByAuthor` …) in `apps/web/app/data/` keep lookups out of the pages. Enough sample data to fill each layout: ~6 crafts, ~8 members, ~9 works, ~8 insights.

---

## 4. Member micro-sites

Each member gets a small site under `/members/[slug]`: a fixed header, tabs, and a set of blocks. Each member's layout file decides which tabs show, which blocks go where and in what order, and the background. The structure is borrowed from the Metronic public-profile demo; the look stays ours (dark, glass cards, foil accents, accent budget).

### 4.1 What we take from the reference

| Metronic pattern | Our version |
|---|---|
| Centered header: avatar with ring, verified tick, name, meta row, patterned background | Avatar with `border-hairline` ring; small `GuildEmblem` as the guild mark; name `h1`; meta: primary craft, location, availability; member's background (§4.4) |
| Tab bar with actions on the right | Link tab bar (each tab is a URL, `aria-current="page"`); "Talk to <name>" main action; share link |
| Stats row | Years of practice, works, insights, crafts — counted from the data |
| 1/3 sidebar of small cards + 2/3 main column | `GridColumnContainer` 4 + 8 from `lg`; stacks below |
| About (key-value + bio), skills tag cloud, work experience, social links, team avatars | About, Crafts & skills, Experience, Links, Collaborators |
| Promo card ("Open to work", "Hire us") | "Open to engagements" card |
| Works image cards with grid/list toggle | Works grid with toggle; no likes or comments |
| Project cards with status badge, dates, avatar group | Status badge (ongoing / delivered), period, crew avatars; no progress bars |
| Activity timeline with year rail | Timeline built from the member's works and insights |
| Games, earnings, purchases, NFTs, CRM | Left out |

### 4.2 Tabs

| Tab | Route |
|---|---|
| Overview (always first) | `/members/[slug]` |
| Works | `/members/[slug]/works` |
| Insights | `/members/[slug]/insights` |
| Experience | `/members/[slug]/experience` |
| Activity | `/members/[slug]/activity` |

A member's layout can hide, rename or reorder tabs (Overview stays first). Hidden tabs are not generated.

### 4.3 Layout file

```ts
type MemberProfile = {
  background: ProfileBackground;
  tabs: Array<{
    kind: "overview" | "works" | "insights" | "experience" | "activity";
    label?: string;                        // override the default label
    template: "sidebar-main" | "single";
    main: Block[];
    aside: Block[];
  }>;
};

type Block =
  | { type: "stats" }
  | { type: "about" }
  | { type: "skills" }
  | { type: "experience" }
  | { type: "links" }
  | { type: "collaborators" }
  | { type: "open-to-engagements"; text: string }
  | { type: "featured-work"; work: string }
  | { type: "works-grid"; limit?: number }
  | { type: "insights-list"; limit?: number }
  | { type: "testimonials" }
  | { type: "activity" }
  | { type: "text"; heading?: string; body: string }
  | { type: "media"; image: string; caption?: string }
  | { type: "quote"; text: string };
```

A block registry (`apps/web/app/components/profile-blocks/`) maps each `type` to its component. `ProfileLayout` renders a tab by walking `aside` and `main` in order. Members without a `profile` get `defaultProfile(member)`: stats, about, skills, experience and links in the sidebar; open to engagements, featured work, works grid and insights in the main column; Works, Insights and Experience tabs.

To show the range, give the sample members visibly different layouts (e.g. one single-column writer with insights first, one works-heavy profile, one with a custom photo background).

### 4.4 Backgrounds

```ts
type ProfileBackground =
  | { kind: "preset"; preset: "aubergine" | "foil-grain" | "emblem-pattern" | "blueprint" }
  | { kind: "image"; src: string };
```

Rendered as `GridRowContainer` `media` on the header, so the dark palette, scrim and scroll drift apply and text stays readable. No custom colors or fonts per member.

### 4.5 Blocks and what they're built from

| Block | Region | Built from |
|---|---|---|
| Stats | main | new `StatList` |
| About | aside | `Card` + new `KeyValueList` |
| Skills | aside | `Card` + new `Chip` |
| Experience | aside or main | `Card` + new `Timeline` |
| Links | aside | `Card` + icon links |
| Collaborators | aside | `Card` + new `AvatarGroup` |
| Open to engagements | main | `Card` + main action |
| Featured work | main | horizontal `Card` + `CardImage` |
| Works grid | main | `Card` grid + new `ViewToggle` |
| Insights list | main | `Card` stack |
| Testimonials | main | existing reviews section |
| Activity | main | `Timeline` |
| Text / media / quote | both | `p`, `h3`, `CardImage` / `Lightbox`, blockquote |

---

## 5. Components to build

Library (`packages/ui`, CVA, named exports, both themes):

| Component | Used by |
|---|---|
| `Badge` | work status, availability (already first on the `CLAUDE.md` list; outline + dot, no tinted fill) |
| `Chip` | skills, filters |
| `AvatarGroup` | collaborators, work crew |
| `StatList` | profile stats, work outcomes |
| `KeyValueList` | About, work facts |
| `Timeline` | experience, activity |
| `TabNav` | member tabs (links) |
| `ViewToggle` | grid/list switch (search param) |
| `EmptyState` | empty listings |

App sections: `CraftsmanContactSection`, `EntityListingSection` (filter + grid/stack, reflows 3/2/1), `ProfileHeader`, `ProfileLayout`, the profile blocks, `WorkStorySection` (problem / solution / outcome), `ArticleBody`, `RelatedSection`.

---

## 6. Order of work

1. **Foundations** — sample data and types, the components in §5, listing reflow, `CraftsmanContactSection`, 404.
2. **Crafts** — listing + detail.
3. **Works** — listing + detail.
4. **Insights** — listing + detail.
5. **Members** — listing + micro-site (header, tabs, blocks, layouts, backgrounds).
6. **Contact** — page with inquiry types.
7. **Pass** — cross-links, metadata, nav labels, Home cards on real sample data; impeccable `audit` + `critique` in both themes and on mobile.

---

## 7. Docs to update along the way

- `guidelines/01-design-system.md`, `10-visual-language.md`: still say light is the default.
- `guidelines/04-components.md`, `DESIGN.md` §3 and the `CLAUDE.md` component table: add each component as it lands.

---

## 8. Open decisions

| # | Decision | Suggestion |
|---|---|---|
| D1 | Rename Portfolio → **Works** and Articles → **Insights** (as `09-guild-language.md` says)? | Yes |
| D2 | Is "Digital Consultancy" a seventh craft (`05`) or not (`07` lists six)? | Pick one list |
