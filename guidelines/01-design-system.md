# Design System

> **As built.** This file is design intent. The implemented system is in `../DESIGN.md` (tokens per theme, components, layout), and the code is the source of truth. Where they differ today:
> - **Themes**: two themes. Dark is the default (matte aubergine page, gold `brand-primary`). Light has a lavender page and purple `brand-primary`. Image and video rows always use the dark palette.
> - **Grid**: one 12-column grid at every width (`GridRowContainer` → `GridColumnContainer` → `Section`). There is no 8-column tablet or 4-column mobile grid. Most column spans do not change at breakpoints.
> - **Interactive primitives**: custom components in `@repo/ui`. React Aria is not a dependency. Tables, tabs, accordions, dialogs and pagination do not exist yet.

The website will be built using a **CMS component builder** that supports a **12-column layout grid**.

All UI sections must be built as **composable components** that can be arranged within this grid system.

The system should prioritize:

* composability
* strong visual hierarchy
* minimal styling complexity
* reusable UI primitives

The visual style should feel **engineered, precise, and premium**.

---

# Brand Identity

The visual identity is based on the **Guild logo**.

Primary characteristics:

* strong geometric typography
* bold framing
* minimal color palette
* high contrast

The design language should feel similar to:

* engineering blueprints
* editorial layouts
* modern SaaS platforms

Avoid decorative UI.

Favor **structure, borders, whitespace, and typography**.

---

# Color System

The palette should stay minimal and consistent with the logo.

Primary Brand Color
Guild Gold
Used for highlights, CTAs, and accents.

Primary Background
Deep Guild Purple.

Neutral Colors
Used for content areas and readability.

Recommended structure:

Background Dark
Primary Purple

Background Light
White or very light neutral

Text Primary
Near-black

Text Secondary
Muted neutral

Accent
Guild Gold

Color usage should remain **minimal and intentional**.

---

# Grid System

The CMS builder uses a **12-column layout system**.

Maximum content width
1280px (`max-w-container`)

Layout behavior:

Desktop
12 columns

Tablet
8 columns

Mobile
4 columns

Components must adapt responsively.

Layouts should collapse vertically on mobile.

---

# Spacing System

Use an **8px spacing scale**.

Spacing tokens:

xs — 8px
sm — 16px
md — 24px
lg — 40px
xl — 64px
2xl — 96px
3xl — 128px

Typical section spacing:

64px – 96px vertical spacing (`py-xl` – `py-2xl`; the hero uses `py-3xl`).

---

# Typography

Typography should reflect **confidence and precision**.

Primary characteristics:

* bold titles
* strong hierarchy
* clean readable body text

Hierarchy:

H1
Hero titles

H2
Section titles

H3
Card titles

Body
Paragraph content

Caption
Small UI labels

Titles should feel **editorial and architectural**, not playful.

---

# Card System

The system should use **one primary card style** that can be reused across the entire website.

This card style will power:

* craft cards
* member cards
* case studies
* blog posts
* feature highlights

Card characteristics:

* strong border or subtle frame
* minimal shadow usage (as built: none; elevation comes from surface color, borders and glass)
* structured layout
* consistent padding
* optional icon or image

Card layout should typically include:

Title
Short description
Optional metadata
Optional CTA

Variants may include:

* horizontal card
* vertical card
* icon card
* media card

But they should all share the **same visual structure**.

---

# Core Components

The component system must support the following **layout components**:

Navigation
Hero section
Section header
Content grid
Card grid
Feature grid
CTA block
Testimonial section
Content section
Footer

Each component must be responsive.

---

# React Aria Component Integration

Interactive UI elements should follow the patterns from the React Aria component library.

Supported interaction components include:

Buttons
Links
Tabs
Accordions
Tables
Forms
Inputs
Select menus
Dialogs / modals
Popovers
Pagination
Breadcrumbs

Accessibility must follow **React Aria patterns**.

These components should be styled to match the guild design system.

---

# Tables

Tables should follow a **clean data presentation style**.

Characteristics:

* strong header row
* minimal borders
* readable spacing
* responsive behavior

Tables may be used for:

* technical comparisons
* service breakdowns
* documentation

---

# Tabs

Tabs may be used for:

* craft descriptions
* technical stacks
* service breakdowns

Tabs should be simple and structured.

Avoid overly styled tab interfaces.

---

# Accordions

Accordions may be used for:

* FAQs
* service explanations
* expandable documentation

The interaction should remain **fast and minimal**.

---

# Forms

Forms should be clear and minimal.

Form types include:

Contact form
Consultation request
Guild membership inquiry

Forms should emphasize:

clarity
simplicity
trust

---

# Design Principles

The overall design should prioritize:

clarity
structure
hierarchy
precision

Avoid:

overly decorative UI
heavy animations
complex color usage

The interface should feel **engineered rather than designed**.

Like a **modern digital guild headquarters**.
