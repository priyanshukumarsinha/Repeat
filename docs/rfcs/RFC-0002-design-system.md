# RFC-0002: Design System Foundation

## Status

Draft

## Authors

Design Director, Staff Product Designer, Design Systems Architect, UX Lead, Frontend Architect

## Summary

Repeat needs a visual system that is calm, editorial, timeless, and deeply suited to long-form reading. This RFC establishes the design language that should guide every future interface, from the homepage to article surfaces, empty states, dialogs, and future product surfaces.

This document is not a style trend report. It is a foundational design specification for a product that must feel premium, quiet, and readable without becoming ornamental or generic.

---

## 1. Design Vision

Repeat should feel like a calm, intentional reading environment rather than a generic app shell or startup landing page.

The visual identity should be defined by four qualities:

- Calm: the interface should reduce friction rather than generate visual noise.
- Editorial: typography, spacing, and rhythm should feel considered and deliberate.
- Timeless: the system should not rely on trend-driven decoration or novelty.
- Reading-first: every surface should support attention, clarity, and comprehension.

Why this matters:

- The product is fundamentally about thought, not spectacle.
- The interface must support sustained attention rather than interrupt it.
- A restrained visual system builds trust and creates a premium feel without requiring heavy decoration.

Repeat should feel like a place where ideas are respected. Its visual language should reflect that dignity.

---

## 2. Design Principles

These principles should guide every interface decision.

### 2.1 Content before chrome

Why it exists:
- The product exists to support reading, writing, and thinking. The interface should not compete with the content.

Impact on design:
- Navigation should be light and unobtrusive.
- Decorative surfaces should be minimized.
- Visual emphasis should follow the user’s current task.

Practical examples:
- The reading surface should feel spacious and calm.
- Secondary UI should remain visually quiet.

### 2.2 Typography before decoration

Why it exists:
- Typography is the primary expressive layer of the product.

Impact on design:
- Hierarchy, rhythm, and line length matter more than ornamental effects.
- The system should favor strong type scale and careful spacing over heavy visual effects.

Practical examples:
- Headlines should be clear and confident.
- Paragraphs should feel legible and unforced.

### 2.3 Whitespace is intentional

Why it exists:
- Whitespace is a core part of calm, premium, and readable design.

Impact on design:
- Padding and spacing should be deliberate rather than arbitrary.
- Empty space should create focus and breathing room.

Practical examples:
- Dense layouts should be avoided for reading surfaces.
- Key content should have room to breathe.

### 2.4 One focal point per screen

Why it exists:
- The product should avoid visual overload.

Impact on design:
- Each screen should have a primary concern and a clear visual hierarchy.
- Secondary elements should not compete with the primary action or content.

Practical examples:
- A reading page should center attention on the article.
- A homepage should center the product promise rather than a collection of cards.

### 2.5 Reading comes first

Why it exists:
- The user’s primary task is often consuming and understanding long-form material.

Impact on design:
- Reading surfaces should prioritize legibility, pacing, and comfort.
- The interface should support scanning and flow without distraction.

Practical examples:
- Paragraph widths should be comfortable.
- Navigation should not interrupt a reading flow.

### 2.6 Motion supports understanding

Why it exists:
- Motion should make the experience easier to follow, not noisier.

Impact on design:
- Motion should be subtle, purposeful, and low-frequency.
- Transitions should reinforce context rather than create spectacle.

Practical examples:
- State changes should feel smooth and calm.
- Hover and focus states should be gentle and readable.

### 2.7 Simplicity over ornamentation

Why it exists:
- Ornamentation weakens clarity and reduces trust.

Impact on design:
- Decorative effects should be avoided unless they clearly support user understanding.
- Visual complexity should be treated as a cost, not a benefit.

Practical examples:
- Avoid heavy gradients, excessive shadows, and over-styled containers.

### 2.8 Consistency over novelty

Why it exists:
- A consistent system makes the product feel mature and dependable.

Impact on design:
- New components should align with the existing visual grammar.
- Repeated patterns should be reused rather than reinvented.

Practical examples:
- Spacing scales should be reused across cards, sections, and forms.
- Color roles should stay consistent across surfaces.

---

## 3. Design Tokens

The visual system must be token-driven. Hardcoded values should not become the default approach.

### 3.1 Token philosophy

Design tokens are the single source of truth for visual decisions. They should govern:

- color
- typography
- spacing
- radius
- shadows
- motion
- borders
- layout dimensions
- breakpoints

The design system should make it possible to redesign the product or support a new theme without rewriting individual components.

### 3.2 Token categories

#### Colors

The system should define semantic color tokens rather than only raw color values.

Recommended categories:

- background
- surface
- elevated-surface
- border
- text-primary
- text-secondary
- text-muted
- accent
- success
- warning
- error
- focus
- interactive
- interactive-hover
- interactive-active

#### Typography

The system should define:

- font-family-sans
- font-family-serif
- font-size-xs
- font-size-sm
- font-size-md
- font-size-lg
- font-size-xl
- font-size-2xl
- font-size-3xl
- font-size-4xl
- font-weight-regular
- font-weight-medium
- font-weight-semibold
- font-weight-bold
- line-height-tight
- line-height-normal
- line-height-relaxed
- letter-spacing-tight
- letter-spacing-normal
- letter-spacing-wide

#### Spacing

The system should define spacing tokens for all layout decisions.

Recommended scale:

- space-1
- space-2
- space-3
- space-4
- space-5
- space-6
- space-8
- space-10
- space-12
- space-16
- space-20
- space-24
- space-32

#### Border radius

Recommended categories:

- radius-sm
- radius-md
- radius-lg
- radius-xl
- radius-full

#### Shadows

Recommended categories:

- shadow-sm
- shadow-md
- shadow-lg

#### Opacity

Recommended categories:

- opacity-disabled
- opacity-muted
- opacity-overlay

#### Blur

Recommended categories:

- blur-sm
- blur-md
- blur-lg

#### Transitions

Recommended categories:

- duration-fast
- duration-normal
- duration-slow
- ease-standard
- ease-emphasize

#### Z-index

Recommended categories:

- z-base
- z-raised
- z-overlay
- z-modal
- z-tooltip

#### Breakpoints

Recommended categories:

- breakpoints-sm
- breakpoints-md
- breakpoints-lg
- breakpoints-xl

#### Container widths

Recommended categories:

- container-sm
- container-md
- container-lg
- container-xl

#### Maximum reading width

Recommended category:

- max-reading-width

This should be a core token because reading comfort is essential to the product.

### 3.3 Token naming convention

The system should favor semantic naming over raw color names.

Examples:

- --color-background
- --color-surface
- --color-text-primary
- --color-text-secondary
- --color-border
- --space-md
- --font-size-body
- --font-size-h1
- --radius-lg
- --shadow-sm
- --duration-normal

This enables future theming and accessibility work without individual component rewrites.

---

## 4. Design System Architecture

This section translates the design philosophy into an implementation model that can be adopted inside the existing repository without turning the system into a disconnected design artifact.

### 4.1 Architecture strategy

The design system should be layered and token-driven. Product decisions should live in documentation and design tokens, while implementation should consume those tokens through semantic CSS variables and component primitives. The goal is to keep the visual language coherent without forcing every screen into a bespoke styling approach.

### 4.2 Token layers

The system should be organized into three layers:

- Primitive tokens: raw values for color, typography, spacing, radius, motion, and borders.
- Semantic tokens: named roles such as background, surface, text-primary, text-secondary, border, accent, and focus.
- Component tokens: localized values that map a component family to the semantic layer without hardcoding raw values inside the component.

This structure makes theming, accessibility work, and future redesigns significantly easier.

### 4.3 Repository structure

The architecture should map cleanly onto the current repository structure:

- Global theme and Tailwind configuration should remain centered in the app entry and stylesheet layer.
- Shared UI primitives should live in the component UI layer, where foundational elements such as buttons, separators, and layout wrappers are defined.
- Content surfaces should remain composition-oriented and should rely on shared primitives rather than custom styling scattered across page files.
- Utility functions should remain helpers for composition and class management, not a place for visual policy decisions.

This keeps visual language centralized while preserving the existing component organization.

### 4.4 Theming model

The design system should support light and dark mode through the same semantic token model. The theme should alter values behind the token layer, not require different component implementations for each mode. This is especially important for a calm editorial product where visual continuity matters.

### 4.5 Component hierarchy

The component layer should be arranged in a clear hierarchy:

- Foundation layer: tokens, global styles, and shared utilities.
- Primitive layer: buttons, links, inputs, separators, containers, and basic surfaces.
- Composite layer: page sections, article surfaces, hero compositions, empty states, and reading layouts.
- Experience layer: full page compositions that combine primitives into coherent product experiences.

This approach ensures that new screens inherit the system by composition rather than by ad hoc styling.

### 4.6 Ownership and governance

The design system should be governed by clear ownership rules:

- Product and design own the principles, voice, and token vocabulary.
- Frontend engineering owns implementation fidelity, accessibility, and maintainability.
- Any change to a shared token or shared primitive should be reviewed as a system change, not as a local styling fix.
- New components should be introduced only when a pattern is genuinely repeated and worth standardizing.

### 4.7 Consumption rules

Every new interface decision should follow the same rules:

- Prefer semantic tokens over hardcoded values.
- Favor composition over one-off custom styling.
- Keep component variants limited and purposeful.
- Avoid introducing surface-specific styles that bypass the system.
- Match the calm editorial tone even when the UI is functional rather than decorative.

### 4.8 Evolution strategy

The design system should grow incrementally. Early work should focus on token discipline, shared primitives, and reading surfaces. Only after those foundations are stable should more specialized patterns be introduced. This protects the product from visual drift while keeping implementation practical.

### 4.9 Review checklist

A design pattern should not be considered complete until it is reviewed against the following:

- It uses semantic tokens rather than raw values.
- It respects contrast, focus states, and accessibility requirements.
- It fits the calm editorial tone of the product.
- It does not introduce a one-off visual solution where a shared pattern would work.
- It is documented clearly enough for another engineer or designer to reuse.

### 4.10 Migration strategy

Migration should be gradual and low-risk. Existing pages can be adapted one surface at a time, beginning with the shared primitives and then moving toward larger compositions. This allows the system to become useful in practice without forcing a costly redesign up front.

---

## 5. Color Philosophy

Color should support hierarchy, not overwhelm it.

### 4.1 Color should attract attention sparingly

The system should use color for clarity and emphasis, not decoration.

Use color when it helps the user:

- understand hierarchy
- understand state
- distinguish interactive affordances
- preserve accessibility and legibility

Use less color when the interface should feel calm and quiet.

### 4.2 Color should disappear when it is not needed

The visual system should keep the majority of the experience neutral and restrained. The product should not feel visually loud.

This means:

- background and surfaces should remain calm and low-contrast by default
- text should remain the primary carrier of meaning
- accent colors should be used sparingly and intentionally

### 4.3 Surface hierarchy should be clear

The interface should communicate depth through subtle surface distinctions rather than heavy contrast.

Recommended hierarchy:

- background: the broadest and quietest surface
- surface: the default content container
- elevated-surface: slightly more pronounced surfaces for important blocks
- border: low-contrast separation between surfaces

### 4.4 Contrast should remain strong and accessible

The system should prioritize readable text and clear states.

The design language should respect:

- strong text contrast
- visible focus states
- accessible interactive states
- sufficient distinction between primary and secondary content

### 4.5 Accent usage should be restrained

Accent color should be used for:

- primary interactive affordances
- important state indicators
- subtle emphasis in a calm environment

Accent color should not be used everywhere.

### 4.6 Border philosophy

Borders should be subtle and helpful. They should define structure without creating visual clutter.

The system should avoid heavy outlines for ordinary content.

### 4.7 Interactive states should be visible but quiet

Hover, focus, and active states should feel deliberate rather than flashy.

### 4.8 Dark mode should preserve the same hierarchy

Dark mode should not invert the system into a radically different aesthetic. It should preserve the same calm editorial structure with adjusted contrast.

---

## 6. Typography System

Typography is the core visual language of Repeat.

### 5.1 Typography goal

The system should feel refined, readable, and confident. It should support long-form reading without feeling overly literary or overly corporate.

### 5.2 Hero typography

Hero text should feel calm and authoritative.

It should be:

- clear and direct
- not overly decorative
- easy to scan quickly
- strong enough to introduce the product without sounding promotional

### 5.3 Heading hierarchy

The system should define a clear visual hierarchy for:

- page titles
- section headings
- subheadings
- labels
- metadata

Headings should feel intentional and consistent rather than arbitrary.

### 5.4 Paragraph rhythm

Paragraphs should be designed around comfortable reading density.

The system should define:

- paragraph size
- line height
- paragraph spacing
- list spacing

### 5.5 Reading width

Reading width should be a central part of the design system. The product should not force readers into narrow or overly wide text blocks.

The reading experience should be shaped around a maximum content width that feels comfortable and sustained.

### 5.6 Font combinations

The system should be selective and purposeful.

Recommended approach:

- one primary sans-serif family for UI and body text
- optionally one editorial serif family for special emphasis, but only if it remains secondary and restrained

The product should avoid overly trendy or overly ornamental typography choices.

### 5.7 Responsive scaling

Typography should scale gracefully across devices.

The system should define how heading sizes and body sizes adapt from mobile to desktop without breaking rhythm.

---

## 7. Layout Philosophy

Repeat should feel editorial, not dashboard-like.

### 6.1 The default layout should feel calm and spacious

The product should not be built from crowded cards and dense panels by default. It should be built around clarity, breathing room, and focus.

### 6.2 The system should favor content-first composition

The primary composition model should be:

- content centered or well-balanced
- generous vertical rhythm
- light structural framing
- limited visual clutter

### 6.3 Containers should be restrained

The system should avoid turning every screen into a card collection.

Large pages should feel like a respected reading surface, not a feature dashboard.

### 6.4 Whitespace should create hierarchy

Spacing should be used to establish relationships between content blocks.

Examples:

- more space before primary content blocks
- moderate spacing around supporting text
- careful spacing between grouped controls

### 6.5 Responsive behavior should prioritize reading comfort

The system should ensure that content remains readable and uncluttered across devices.

### 6.6 Alignment should feel deliberate

Text, blocks, lists, and controls should align with a consistent rhythm.

### 6.7 Should layouts feel like dashboards?

No.

Repeat should not feel like a dashboard. It should feel like an environment for sustained attention and thoughtful reading.

### 6.8 Should content span the entire screen?

Sometimes, but not always.

The system should support both:

- full-bleed editorial moments
- contained reading experiences

The decision should follow purpose, not default habit.

### 6.9 Should everything be inside cards?

No.

Cards should be used sparingly. The product should not default to card-based surfaces for every type of content.

---

## 8. Component Philosophy

Components should feel calm, legible, and reusable.

### 7.1 Navigation

Purpose:
- help the user orient and move through the experience

Visual hierarchy:
- quiet, minimal, and unobtrusive

Use when:
- orientation is needed
- a user needs to move between major surfaces

Do not use when:
- the page should be purely focused on reading or writing

### 7.2 Buttons

Purpose:
- communicate a primary action clearly

Visual hierarchy:
- one primary action per clear task
- secondary actions should be visually subordinate

Use when:
- a user needs to continue, confirm, or proceed

Do not use when:
- the action is unclear or the UI is already visually busy

### 7.3 Cards

Purpose:
- group related content or create a contained information unit

Visual hierarchy:
- subdued, slightly elevated, and restrained

Use when:
- compact grouping is helpful
- a small unit of content needs structure

Do not use when:
- the interface should feel editorial or continuous
- the content is better expressed as a simple text block or section

### 7.4 Inputs

Purpose:
- collect clear, direct user input

Visual hierarchy:
- calm, legible, and low-friction

Use when:
- the field is essential and the task is simple

Do not use when:
- the field should not interrupt the reading or writing flow

### 7.5 Dialogs

Purpose:
- focus the user on a single decision or task

Visual hierarchy:
- clear structure, limited noise, strong spacing

Use when:
- confirmation or focused interaction is needed

Do not use when:
- the task can be handled inline or without interruption

### 7.6 Dropdowns

Purpose:
- present a compact set of choices

Visual hierarchy:
- subtle and well-spaced

Use when:
- the choice is secondary or contextual

Do not use when:
- the interaction would create unnecessary visual complexity

### 7.7 Lists

Purpose:
- structure content clearly

Visual hierarchy:
- vertical rhythm and strong spacing matter more than decorative styling

Use when:
- content needs scanning and grouping

Do not use when:
- the layout should feel more open and editorial

### 7.8 Tables

Purpose:
- present structured information clearly

Visual hierarchy:
- calm, legible, and restrained

Use when:
- the content is highly structured and comparison-based

Do not use when:
- the content is primarily narrative or reading-oriented

### 7.9 Empty states

Purpose:
- communicate absence clearly and respectfully

Visual hierarchy:
- simple, calm, and helpful

Use when:
- there is no content yet or nothing is available

Do not use when:
- the empty state feels like a failure or a placeholder for unfinished work

### 7.10 Loading states

Purpose:
- communicate progress without creating anxiety

Visual hierarchy:
- understated and reliable

Use when:
- content or UI is in transition

Do not use when:
- loading is so frequent that it becomes a dominant experience

### 7.11 Error states

Purpose:
- communicate problems with clarity and calm

Visual hierarchy:
- direct, honest, and non-dramatic

Use when:
- the product must communicate failure clearly without feeling punitive

Do not use when:
- the error experience becomes overly alarming or overdesigned

---

## 9. Motion System

Motion should support understanding, not distract from it.

### 8.1 Motion philosophy

Motion should be:

- subtle
- purposeful
- low-frequency
- calm and readable

It should help the user understand state changes, transitions, and focus shifts without feeling flashy.

### 8.2 Transition principles

- Use short, controlled transitions.
- Favor ease and clarity over dramatic movement.
- Keep movement consistent with the product’s calm tone.

### 8.3 Hover behavior

Hover should be gentle and informational, not theatrical.

### 8.4 Focus behavior

Focus states should be clear and accessible, but not loud.

### 8.5 Page transitions

Page transitions should be restrained. The experience should feel coherent rather than animated for its own sake.

### 8.6 Scroll behavior

Scroll behavior should not create excessive visual disruption. It should support reading flow and navigation continuity.

---

## 10. Iconography & Imagery

Repeat should favor a restrained visual language.

### 9.1 Icon philosophy

Icons should be clear, simple, and quietly expressive. They should not dominate the page.

Use icons when they help with recognition or orientation.

Avoid decorative icon overload.

### 9.2 Illustration philosophy

Illustrations should be minimal and intentional. They should support meaning, not replace it.

### 9.3 Photography philosophy

Photography should be used sparingly and carefully. If used at all, it should feel editorial and calm rather than promotional.

### 9.4 Decorative graphics

Decorative graphics should be avoided unless they clearly support the experience.

### 9.5 AI-generated imagery

AI-generated imagery should be used cautiously. If introduced, it should feel coherent with the product’s visual language rather than visually synthetic or novelty-driven.

### 9.6 Editorial imagery

Editorial imagery can be appropriate for a premium reading environment, but only when it serves the experience rather than competes with it.

---

## 11. Anti Patterns

Repeat should not become these things.

### 10.1 Bootstrap-style dashboards

Why harmful:
- They feel generic, dense, and utility-first rather than thoughtful.
- They are not aligned with the product’s reading-first purpose.

### 10.2 Generic SaaS landing pages

Why harmful:
- They overemphasize marketing language and feature showcases.
- They create the wrong emotional tone for a calm knowledge product.

### 10.3 Heavy glassmorphism

Why harmful:
- It can feel trendy and visually noisy.
- It weakens the product’s seriousness and clarity.

### 10.4 Random gradients

Why harmful:
- They create unnecessary visual noise.
- They undermine the calm, restrained identity.

### 10.5 Overly rounded interfaces everywhere

Why harmful:
- They can feel playful or generic rather than editorial.
- The system should use shape deliberately rather than uniformly.

### 10.6 Giant marketing hero sections

Why harmful:
- They shift the product toward promotion rather than product understanding.
- They are not aligned with Repeat’s calm, thoughtful identity.

### 10.7 Feature-card overload

Why harmful:
- It turns the interface into a list of marketing claims rather than a coherent experience.
- It weakens focus and creates visual fatigue.

### 10.8 Excessive shadows

Why harmful:
- They create visual noise and fake depth.
- A premium visual system should derive depth from space, contrast, and structure rather than heavy shadowing.

### 10.9 Inconsistent spacing

Why harmful:
- It undermines the product’s professional feel.
- It makes the interface feel unfinished or ad hoc.

### 10.10 Hardcoded colors and typography

Why harmful:
- They make the system difficult to evolve and theme.
- They create drift across screens and components.

---

## 12. Homepage Review

The current homepage implementation shows the product is still at an early visual stage. It is functional, but it does not yet feel like the visual foundation for Repeat.

### 11.1 Layout

Score: 4/10

Why:
- The layout is generic and centered around a single card rather than an intentional reading-first composition.
- It does not yet establish a strong sense of product identity.
- The experience feels temporary rather than enduring.

### 11.2 Typography

Score: 4/10

Why:
- The hierarchy is simple but not yet expressive.
- It does not yet use typography as the primary visual language.
- The text feels more like placeholder UI than a deliberate editorial system.

### 11.3 Color

Score: 5/10

Why:
- The color treatment is neutral, but it is not yet meaningfully rooted in a durable visual identity.
- The current palette does not yet distinguish the product from a generic neutral app template.

### 11.4 Hierarchy

Score: 4/10

Why:
- The page has a basic structure, but the hierarchy is not yet compelling enough to guide attention.
- The visual emphasis is not sufficiently aligned with the product’s purpose.

### 11.5 Components

Score: 4/10

Why:
- The visible controls are functional but not yet shaped by a clear component language.
- The page does not yet demonstrate a consistent system for buttons, container surfaces, or spacing.

### 11.6 Visual identity

Score: 3/10

Why:
- There is no cohesive identity beyond a neutral layout and a basic headline.
- The product does not yet feel like it belongs to a distinct visual world.

### 11.7 Product identity

Score: 5/10

Why:
- The page communicates the idea of a calm product somewhat, but it does not fully express Repeat’s deeper intent.
- The current surface does not yet feel like a thoughtful knowledge environment.

### 11.8 Reading experience

Score: 3/10

Why:
- The homepage is not a reading experience; it is a simple presentation surface.
- That is acceptable for a foundation, but it shows that the system still needs an editorial framework.

### 11.9 Premium feel

Score: 4/10

Why:
- The current experience is clean but not yet elevated.
- Premium feel in this product should come from restraint, hierarchy, and quality of typography rather than decorative effects.

### 11.10 Root cause of the issue

The current homepage does not yet reflect the product’s identity because the visual system has not been defined as a first-class foundation. The interface is still using generic, low-commitment patterns rather than a deliberate design language.

---

## 12. Future Homepage Direction

This RFC does not require a redesign of the homepage now. It defines the direction the homepage should eventually take.

The intended homepage experience should feel like:

- a calm introduction to the product
- a restrained entry into the reading experience
- a clear expression of the product’s purpose
- a quiet, editorial surface rather than a feature showcase

### Intended structure

Header
- minimal and unobtrusive
- oriented around clarity and continuity

Hero
- clear product positioning
- calm and restrained headline
- supporting text that reflects the product definition
- one primary action that leads into reading or exploration

Body
- modest content rhythm
- no heavy marketing sections
- no dashboard-like grids
- no unnecessary feature cards

Footer
- quiet and minimal
- oriented around trust and continuity rather than conversion pressure

### CTA philosophy

The homepage should not rely on multiple competing actions. It should have one clear primary direction that leads to the core experience.

### Reading flow

The homepage should gently bridge the user into the product’s reading and writing world. It should not feel like a marketing page that stops the user at the threshold.

### Overall visual rhythm

The homepage should feel paced and editorial. It should be calm, readable, and deliberate.

---

## 13. Scalability Strategy

The design system must be flexible enough to grow without becoming inconsistent.

### 13.1 New pages

Every new page should inherit the same token system, spacing scale, and type rhythm. New pages should not invent their own visual vocabulary.

### 13.2 New themes

The system should support light and dark themes with the same semantic structure. Theme changes should be done by altering tokens, not by rewriting components.

### 13.3 Accessibility improvements

Accessibility should remain a design requirement, not an afterthought. The system should support:

- contrast-safe text
- visible focus states
- clear interactive states
- readable spacing and size relationships

### 13.4 Component evolution

Components should evolve through token and system updates rather than isolated visual fixes.

### 13.5 Design token versioning

As the system grows, token changes should be managed intentionally. Token evolution should be documented so that visual changes remain predictable and reviewable.

### 13.6 Maintaining consistency

Consistency should be preserved through:

- documented tokens
- shared component philosophy
- review of new UI against the system
- clear rules for when a new visual pattern is justified

---

## Final Recommendation

The current direction should be approved as a design foundation, but it requires a deliberate design rework at the system level.

The product does not yet have a sufficiently strong visual foundation to support its intended premium, reading-first identity. That is not a failure of the homepage alone; it is a failure of the underlying design system.

This RFC should be treated as the starting point for the visual architecture of Repeat.

It should guide:

- future UI work
- future component design
- future theming
- future accessibility improvements
- future visual consistency across the application

---

## Closing Note

The design system should make Repeat feel like a place where ideas are taken seriously. That means the interface should be quiet, clear, and thoughtful. It should not chase novelty. It should not imitate generic startup interfaces. It should not feel like a dashboard or marketing template. It should feel like an environment for reading and thinking well.
