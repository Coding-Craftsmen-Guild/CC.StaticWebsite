# Component Architecture

> **As built.** This file is design intent. The implemented components are listed in `../DESIGN.md` §3 and `../CLAUDE.md` (Current Component Status). How the primitives below map to code today:
> - **Layout primitives**: `GridRowContainer` (full-width row: surface, border, media) → `GridColumnContainer` (`colSpan` 1–12) → `Section` (12-col grid with vertical padding).
> - **Listing**: app sections (`CardListingSection`, `PortfolioSection`, `ListingSection` + `CardGrid`), not a generic component. Cards are 1 column on mobile, 2 at `md`, 3 at `lg`; `CardGrid` also has a 1-column list. No masonry.
> - **Card**: `Card` plus `CardIcon`, `CardImage`, `CardContent` and `CardCtaLink`, in vertical and horizontal variants. `ProfileCard` is a compact person card.
> - **UI primitives**: `Button`, `Input`, `Select`, `Textarea`, `FormFieldset`, `Breadcrumbs`, `Tag`, `Avatar`, `Badge`, `Chip`, `AvatarGroup`, `StatList`, `KeyValueList`, `Timeline`, `TabNav` (page tabs as links), `ViewToggle`, `EmptyState` and `Lightbox` (dialog) are built. Tables, accordions and pagination are not. React Aria is not used.
> - **Carousel**: `Carousel3D` (Swiper coverflow, autoplay).
> - **Navigation**: `Header` with `HeaderNavItem` (dropdown by hover, keyboard or tap; mobile menu below `md`) and `Breadcrumbs`.

The platform is built on a **minimal component architecture** designed for maximum composability.

The system consists of three layers:

1. Layout primitives (CMS controlled)
2. UI primitives (frontend library)
3. Content primitives (domain content)

Pages should be composed by combining these primitives rather than introducing specialized sections.

---

# Layout Primitives

The CMS provides layout containers based on a **12 column grid system**.

Containers define structure but do not define meaning.

Editors compose pages by placing content components inside containers.

Layouts may include:

Full width container (12 columns)

Two column layout
6 + 6

Content with sidebar
8 + 4

Narrow content column
6 or 8 columns centered

Containers should remain **structural only**.

They should not imply specific content types.

---

# Listing Pattern

Collections of content should be rendered using a **listing pattern**.

A listing is a container that displays **multiple cards of the same type**.

Listings should support different layout behaviors:

Grid layout
Cards arranged in rows.

Masonry layout
Cards arranged with flexible vertical alignment.

Stack layout
Cards displayed vertically.

Responsive behavior:

Desktop
3–4 cards per row

Tablet
2 cards per row

Mobile
Single column stack

Listings are used for displaying:

Crafts
Members
Projects
Articles
Features

The listing component should not be specialized for any specific content type.

---

# Card Primitive

The **card component is the primary visual unit** of the entire system.

Most content across the website should be represented using cards.

Examples include:

Craft cards
Member cards
Project cards
Article cards
Feature cards

Cards should share a **single visual style**.

Card structure may include:

Optional image or icon
Title
Short description
Optional metadata
Optional action link

Card layout should remain consistent across all usages.

Variants may exist for:

Vertical layout
Horizontal layout
Icon-focused layout

But visual styling must remain consistent.

---

# Content Primitive

The content primitive represents **rich editorial content**.

It is typically used for:

Guild philosophy
Craft explanations
Case study narratives
Articles and insights

Supported content types include:

Headings
Paragraphs
Lists
Images
Quotes
Embedded media

Content blocks should prioritize **readability and hierarchy**.

---

# UI Primitives

Interactive elements should be built using **accessible frontend primitives** inspired by React Aria patterns.

Supported primitives include:

Buttons
Links
Inputs
Select menus
Tables
Tabs
Accordions
Dialogs / modals
Pagination
Breadcrumbs

These primitives provide consistent interaction behavior across the platform.

---

# Carousel Primitive

The carousel primitive enables horizontal navigation through card-based content.

Typical usage includes:

Testimonials
Highlighted projects
Featured members

Carousel behavior must support:

Mouse interaction
Touch swipe interaction
Keyboard accessibility

---

# Form Primitive

Forms are used for user interactions including:

Contact requests
Consultation inquiries
Guild membership requests

Forms should be minimal and easy to complete.

Required components include:

Text input
Email input
Textarea
Select input
Submit button

---

# Navigation Primitive

Navigation components support exploration of the platform.

Navigation may include:

Primary navigation
Secondary navigation
Breadcrumb navigation

Navigation should emphasize clarity and hierarchy.

---

# Component Philosophy

The platform should rely on **a small set of primitives** rather than many specialized components.

Most layouts should be constructed using:

Containers
Listings
Cards
Content blocks

This approach ensures:

maximum flexibility
consistent visual language
simplified CMS editing
