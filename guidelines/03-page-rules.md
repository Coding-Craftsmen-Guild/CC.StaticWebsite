# Page Rules

Pages must be constructed using a **small set of structural primitives** defined in the component system.

The goal is to maintain **consistency, composability, and clarity** across the entire platform.

Pages should avoid specialized or hardcoded sections and instead combine generic layout primitives.

---

# Page Composition

Pages are composed using the following structural building blocks:

Container
Content
Listing
Card
UI primitives

These primitives must be combined to create flexible layouts without introducing page-specific components.

---

# Containers

Containers define layout structure using the CMS **12 column grid system**.

Containers may span:

12 columns (full width)
8 columns centered
6 columns centered
Split layouts such as 6 + 6 or 8 + 4

Containers control structure but do not imply meaning.

They simply provide layout space for content components.

---

# Content Blocks

Content blocks contain editorial or descriptive information.

Typical uses include:

introductions
explanations
philosophy
documentation
long form text

Content blocks should prioritize **readability and hierarchy**.

Recommended readable text width:

640px – 840px.

---

# Listings

Listings are used to display **collections of entities**.

Listings render cards representing content entities defined in the content model.

Listings may use several layout behaviors:

Grid layout
Cards arranged in rows.

Masonry layout
Cards arranged with flexible vertical alignment.

Stack layout
Cards arranged vertically.

Listings must remain **generic** and should not be specialized for individual content types.

Listings may represent:

Crafts
Members
Projects
Partners
Clients
Articles
Testimonials

---

# Card Usage

Cards are the **primary representation of structured content**.

Cards must maintain a **consistent visual structure** across the platform.

Cards may include:

optional image or icon
title
short description
metadata
link or action

Cards should be reusable across all listings.

Cards must not be visually redesigned for each content type.

---

# Content Flow

Typical page flow should follow a simple structure:

Container
Content block
Listing or additional content
Content block
Call to action or form

Pages should maintain a **logical reading flow** from introduction to supporting information.

---

# Content Density

Pages should avoid excessive complexity.

Recommended structure:

3 – 6 containers per page.

Pages should avoid overly long scrolling layouts unless they contain editorial content.

---

# Cross Linking

Entities should reference other related entities through listings.

Examples include:

Craft pages listing associated members
Project pages listing involved members
Member pages listing authored articles
Article pages linking related crafts or projects

This ensures the platform forms a **connected knowledge graph**.

---

# Interaction Components

Interactive elements should be implemented using the UI primitives defined in the component architecture.

These include:

buttons
forms
tables
tabs
accordions
dialogs
pagination

These components should follow accessibility patterns similar to React Aria.

---

# Mobile Behavior

All layouts must be **mobile-first**.

Listing layouts should adapt as follows:

Desktop
3–4 cards per row

Tablet
2 cards per row

Mobile
single column stack

Containers should collapse vertically on smaller screens.

---

# Design Consistency

Pages should prioritize:

clarity
hierarchy
whitespace
consistent spacing

Avoid:

decorative layout patterns
visual inconsistency between cards
overly complex UI structures

The platform should feel **structured, engineered, and precise**.
