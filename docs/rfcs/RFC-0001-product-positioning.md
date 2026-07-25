# RFC-0001: Product Positioning

## Status

Draft

## Authors

Founder, Product Manager, Product Strategist, UX Lead, Technical Writer, Staff Engineer

## Summary

Repeat is a calm, durable knowledge environment for reading, writing, and returning to ideas over time. Its purpose is to help people turn information into understanding and make that understanding easier to preserve, revisit, and build upon.

This RFC defines Repeat at the product level. It is intended to become the highest-level positioning document in the repository and the source of truth from which future messaging, UX, design, engineering, and AI decisions should derive.

---

## 1. Executive Summary

Repeat exists to make thoughtful reading and writing feel more coherent, more durable, and less fragmented.

It is not a generic content feed, a note-taking utility, or a chat interface. It is a product for people who want to engage with ideas seriously and keep their understanding connected over time. Repeat helps users read with focus, write with clarity, and return to knowledge with context.

The product should feel calm rather than loud, useful rather than ornamental, and deliberate rather than reactive. Its value is not in novelty. Its value is in helping people preserve understanding in an environment that is otherwise too noisy, too temporary, and too fragmented.

A person should be able to understand Repeat in a short paragraph by reading this section alone: Repeat is a knowledge environment for thoughtful reading, writing, and returning to ideas with context.

---

## 2. Problem Statement

The modern information environment is crowded, fragmented, and weak at preserving understanding.

People encounter large amounts of content, but much of it is consumed passively and forgotten quickly. Long-form reading is often interrupted by poor structure, weak continuity, and interfaces that reward speed over comprehension. Writing is frequently disconnected from the thoughts that precede it, and the result is work that feels difficult to refine or revisit.

This creates several recurring frustrations:

- Content is abundant, but understanding is hard to keep.
- Reading experiences often feel optimized for consumption rather than comprehension.
- Writing tools often feel transactional rather than reflective.
- Valuable ideas are scattered across too many places and are hard to reconnect.
- People need continuity, but current tools rarely preserve it well.

Existing solutions only partially address these problems:

- Blogging platforms are good at publishing but weak at helping people preserve meaning over time.
- Note-taking applications are useful for capture but often poor at sustaining a coherent reading and writing experience.
- AI writing assistants are helpful for generation but often lack a deeper product identity and a durable relationship to the user’s thinking.
- Document editors are strong for manipulation of text but weak for helping people think and return to context.
- Knowledge bases often focus on storage rather than understanding.

Repeat exists because the problem is not simply access to information. The problem is how to make information useful over time.

---

## 3. Vision

Repeat aims to become the place where thoughtful people read deeply, write clearly, and return to ideas with less friction and more continuity.

Its long-term vision is timeless and simple: to help people build durable understanding from the information they encounter and to make that understanding easier to keep, revisit, and extend.

This vision is not defined by a particular feature set, interface trend, or technology. It is defined by a relationship between the user and their ideas: one that is calm, coherent, and enduring.

---

## 4. Product Definition

### 4.1 The question to answer

The central question is: What is Repeat?

The answer must be strong enough to guide product decisions, design decisions, and future documentation. It must be specific enough to be useful and broad enough to remain true as the product evolves.

### 4.2 Candidate definitions

Candidate A: Repeat is a publishing platform.

- Strength: It captures the public and content-oriented dimension of the product.
- Weakness: It is too narrow and too easily confused with blogging or content distribution.

Candidate B: Repeat is a knowledge platform.

- Strength: It captures the idea of preserving and connecting understanding.
- Weakness: It is too abstract and can sound like a database, wiki, or enterprise infrastructure product.

Candidate C: Repeat is a reading and writing environment.

- Strength: It centers the core human activities that matter most.
- Weakness: It may not fully convey the depth of continuity, retention, and knowledge work.

Candidate D: Repeat is a calm knowledge environment for reading, writing, and returning to ideas over time.

- Strength: It is specific, human, and durable. It expresses the core experience without relying on product-category jargon.
- Weakness: It is slightly broader than a simple feature description, but that breadth is also its strength.

### 4.3 Recommendation

The strongest definition is:

Repeat is a calm knowledge environment for reading, writing, and returning to ideas over time.

### 4.4 Why this definition is strongest

This definition is strong because it does four things well:

1. It is clear.
   - It says what kind of product Repeat is without overexplaining it.

2. It is implementation-independent.
   - It does not depend on a specific feature set, interface style, or AI model.

3. It is distinctive.
   - It emphasizes continuity and return, which are not central to most publishing or writing tools.

4. It is durable.
   - It can support future capabilities without needing to be rewritten.

This definition is not meant to be a slogan. It is meant to be a stable product identity.

---

## 5. What Repeat Is NOT

Repeat is not defined by being a single existing category. It is better understood by what it is not.

### 5.1 Not a blogging platform

Similarity:
- Both involve reading and publishing long-form content.

Difference:
- Blogging platforms are primarily oriented around publication, distribution, and content presentation.
- Repeat is oriented around understanding, continuity, and return.

Boundary:
- Repeat may support publishing, but publishing is not the primary purpose.

### 5.2 Not a note-taking application

Similarity:
- Both support capturing and organizing ideas.

Difference:
- Note-taking applications are often built around capture, lists, and fragmentation.
- Repeat is built around a more coherent experience of reading, writing, and revisiting thought.

Boundary:
- Repeat may include note-like functionality in the future, but it should not be reduced to note capture.

### 5.3 Not an AI writing assistant

Similarity:
- Both may assist with writing and expression.

Difference:
- AI writing assistants often center the assistant as the main experience.
- Repeat centers the user’s thinking, reading, and writing process.

Boundary:
- AI may support the experience, but it should not become the identity of the product.

### 5.4 Not a document editor

Similarity:
- Both are concerned with text and composition.

Difference:
- Document editors are primarily tools for manipulating content.
- Repeat is a product for sustained understanding and long-form thinking.

Boundary:
- Repeat may include document-like surfaces, but those are means, not the defining form.

### 5.5 Not a knowledge base in the traditional sense

Similarity:
- Both preserve information and support retrieval.

Difference:
- Knowledge bases are often structured around storage and navigation of facts.
- Repeat is more concerned with the experience of understanding and revisiting ideas.

Boundary:
- Repeat may organize knowledge, but its aim is not just archiving information.

### 5.6 Not a social platform

Similarity:
- Both may support sharing, discovery, and community over time.

Difference:
- Social platforms are centered on presence, engagement, and interaction loops.
- Repeat is centered on thoughtful engagement with ideas.

Boundary:
- Community features may exist later, but they should not define the product’s core identity.

### 5.7 Not a personal wiki

Similarity:
- Both can organize knowledge over time.

Difference:
- Wikis are usually structured around explicit organization and linked references.
- Repeat is designed to preserve the experience of reading, writing, and returning to ideas in a more fluid and human way.

Boundary:
- Repeat may eventually support structured knowledge organization, but it should remain readable and humane first.

### 5.8 The boundary statement

Repeat is a product for durable understanding. It is not primarily a publishing channel, a capture tool, a chatbot, or a social feed. It is a space for continuing thought.

---

## 6. Core User Problems

Repeat is designed to solve a defined set of user problems. These are the problems that should shape product decisions.

### 6.1 Problem 1: Information is abundant but understanding is fragile

People consume far more content than they can retain. They often need a better way to move from reading to understanding.

Why it matters:
- Understanding is more valuable than consumption.
- Durable understanding creates long-term value for users.

Out of scope:
- Pure content volume
- Attention harvesting
- Endless feeds

### 6.2 Problem 2: Thought is fragmented across tools

Users often collect ideas in multiple places: articles, notes, drafts, bookmarks, documents, and messages. The result is fragmentation.

Why it matters:
- Fragmentation increases cognitive load.
- Continuity reduces friction.

Out of scope:
- Replacing every existing productivity tool
- Forcing all work into one system

### 6.3 Problem 3: Writing is harder than it should be when context is missing

Writing often requires people to reconstruct context they no longer have. The work becomes harder and less clear than the underlying thinking.

Why it matters:
- Writing quality depends on continuity.
- Better context improves clarity and confidence.

Out of scope:
- Full autonomous writing
- Replacing the user’s voice

### 6.4 Problem 4: Return visits are weak

People often want to revisit an idea, article, or line of thought later but lack a meaningful way to do so.

Why it matters:
- Return is central to learning, decision-making, and long-term thinking.
- A product that supports return creates recurring value.

Out of scope:
- Passive reminders or notification-driven engagement

### 6.5 Problem 5: Helpful assistance is often too intrusive

Many products either overwhelm the user with automation or leave them without any support at all.

Why it matters:
- Users want assistance that respects their intent and attention.
- Assistance should feel contextual and restrained.

Out of scope:
- Constant AI presence
- Conversation-driven interfaces as the main experience

---

## 7. Target Users

### 7.1 Primary users

Primary users are people who read deeply, write regularly, and want their thinking to remain connected over time.

Examples:
- thoughtful readers
- writers and authors
- researchers
- students
- founders and builders
- knowledge workers

Goals:
- understand more clearly
- write with confidence
- preserve meaning over time

Pain points:
- fragmented tools
- weak continuity
- noisy information environments
- writing friction

Why Repeat is valuable:
- It provides a place to think and return to ideas without constant disruption.

### 7.2 Secondary users

Secondary users are people who interact with the product indirectly, such as collaborators, editors, reviewers, or teams that benefit from clearer content and better context.

Goals:
- improve readability
- improve clarity
- maintain continuity of knowledge

Pain points:
- scattered context
- inconsistent drafts
- weak review flow

Why Repeat is valuable:
- It makes shared thinking easier to follow and refine.

### 7.3 Future users

Future users may include people who use the product for discovery, organization, collaboration, and more structured knowledge work.

Goals:
- explore ideas more effectively
- build connected understanding
- extend their thinking over time

Pain points:
- too much fragmentation
- weak retrieval
- poor support for long-form thinking

Why Repeat is valuable:
- The product’s core model is already aligned to these needs.

### 7.4 Out-of-scope users

Repeat is not primarily designed for users who want:
- a loud social feed
- a purely transactional publishing tool
- a generic AI chat app
- a high-volume content machine
- a highly transactional productivity suite

These groups may interact with the product in the future, but they are not the core definition of the product.

---

## 8. Product Principles

These principles should guide all product, design, engineering, and AI decisions.

### 8.1 Preserve attention

Why it exists:
- Attention is a scarce resource and a core part of understanding.

How it affects decisions:
- Interfaces should reduce friction and avoid unnecessary interruption.
- Features should support concentration rather than fragment it.

Example implications:
- Avoid aggressive prompts, noisy notifications, and overly decorative interactions.

### 8.2 Make understanding durable

Why it exists:
- The product is not only about reading or writing; it is about helping understanding persist.

How it affects decisions:
- Features should support continuity, return, and context preservation.

Example implications:
- Make it easy to revisit prior context and reconnect ideas.

### 8.3 Keep the experience calm

Why it exists:
- Calmness is core to the product’s identity and trust.

How it affects decisions:
- The product should feel ordered, legible, and restrained.

Example implications:
- Favor clarity over novelty and simplicity over complexity.

### 8.4 Support thinking, not replace it

Why it exists:
- The product should help people think better, not substitute for their judgment.

How it affects decisions:
- AI and other assistance should support the user’s own agency.

Example implications:
- Assist with summarization, refinement, and retrieval without overpowering the user’s voice.

### 8.5 Treat continuity as a first-class feature

Why it exists:
- Return and context are central to the product’s purpose.

How it affects decisions:
- The product should make it easy to continue where the user left off.

Example implications:
- Prioritize contextual continuity over isolated one-off actions.

### 8.6 Be useful before being clever

Why it exists:
- The product should earn trust through usefulness, not spectacle.

How it affects decisions:
- Prioritize clarity, reliability, and restraint over gimmicks.

Example implications:
- Reject features that add novelty but weaken the core experience.

### 8.7 Build for depth, not just volume

Why it exists:
- Repeat is concerned with quality of understanding, not scale of output.

How it affects decisions:
- Favor experiences that support depth, nuance, and reflection.

Example implications:
- Avoid prioritizing quantity over quality of content or interaction.

### 8.8 Respect user agency and trust

Why it exists:
- A product that helps people think must be trustworthy.

How it affects decisions:
- Preserve clarity about what the system does and does not do.

Example implications:
- Make AI assistance transparent, predictable, and helpful rather than opaque or overconfident.

---

## 9. Differentiation

Repeat’s differentiating value is not a feature checklist. It is a structural and philosophical difference from the products it resembles.

### 9.1 It treats reading and writing as part of one continuing process

Most tools treat reading and writing as separate activities. Repeat is built around the idea that understanding often grows through the movement between the two.

### 9.2 It values continuity over novelty

Many products are designed to optimize engagement through constant novelty. Repeat is designed to preserve continuity and make return visits meaningful.

### 9.3 It is oriented around durable understanding, not ephemeral content

The product is not primarily about publishing more content. It is about making ideas easier to hold onto and revisit.

### 9.4 It treats intelligence as support, not spectacle

Intelligence in Repeat should feel useful, contextual, and quiet. It should help the user think, not dominate the experience.

### 9.5 It is intentionally calm

The product’s restraint is not a stylistic choice alone. It is part of the whole experience: focus, clarity, and trust.

---

## 10. Future Compatibility

This positioning is broad enough to support a wide range of future capabilities without needing to be rewritten.

### 10.1 Reading

Repeat can support better reading experiences because its core model centers attention and understanding.

### 10.2 Writing

Repeat can support writing because it treats writing as part of ongoing thought rather than a standalone activity.

### 10.3 Discovery

Repeat can support discovery because ideas and content can be connected over time rather than presented as isolated fragments.

### 10.4 Search

Search fits naturally because the product is concerned with retrieval of meaning, not just lookup of artifacts.

### 10.5 AI assistance

AI fits naturally because the product needs support in summarization, clarification, retrieval, and refinement without taking over the experience.

### 10.6 Collaboration

Collaboration fits because the product can support shared understanding, review, and continuity of thought.

### 10.7 Knowledge organization

Knowledge organization fits because the product is fundamentally about preserving and connecting understanding over time.

The important rule is that future features should reinforce the same core promise: help people read, write, and return to ideas with context.

---

## 11. Decision Record

### 11.1 Alternatives considered

Alternative 1: Position Repeat as a publishing platform.

- Rejected because it overemphasizes publication and distribution.
- It does not capture the product’s emphasis on understanding and continuity.

Alternative 2: Position Repeat as a knowledge base.

- Rejected because it sounds too archival and too structured.
- It does not capture the product’s human, reading-and-writing experience.

Alternative 3: Position Repeat as an AI-first product.

- Rejected because it makes the assistant the center of the experience.
- This would weaken the product’s identity and misalign with the calm, thoughtful experience.

Alternative 4: Position Repeat as a note-taking system.

- Rejected because it narrows the product too much.
- It misses the importance of reading, long-form thought, and return.

Alternative 5: Position Repeat as a social knowledge platform.

- Rejected because it introduces social dynamics that are not essential to the core product.

### 11.2 Trade-offs

The recommended positioning favors clarity, durability, and calmness over broad category signals. This means the product may initially feel less obviously “marketed” than more category-driven alternatives. That trade-off is deliberate.

### 11.3 Design philosophy behind the recommendation

The final design philosophy is simple:

- start with the human experience
- preserve continuity
- keep the product calm and useful
- make intelligence supporting rather than dominant
- let the product grow without changing its core meaning

---

## 12. Open Questions

These questions should be resolved by human product decision-making before the product is treated as fully defined.

1. How public should the product be at launch?
2. How much of the experience should be centered on personal use versus shared or collaborative use?
3. How much AI assistance should be surfaced by default versus revealed only when requested?
4. What balance should the product strike between reading, writing, and knowledge organization?
5. What level of structure should the product impose on content versus leave fluid and human?
6. What is the desired relationship between content publishing and personal knowledge work?
7. How should Repeat handle identity, authorship, and ownership as it grows?

---

## Self-Review

### Is this specific enough to guide future decisions?
Score: 9/10

Reason:
- The RFC is specific about the product’s purpose, boundaries, principles, and differentiators.
- It gives enough direction to evaluate future ideas without over-prescribing implementation.

### Is this timeless?
Score: 8/10

Reason:
- The definition is broad and durable.
- It is less tied to fashions or technology than most positioning documents.

### Is it implementation-independent?
Score: 10/10

Reason:
- The RFC does not depend on specific interfaces, models, or product features.

### Can engineers build from this?
Score: 8/10

Reason:
- Engineers can use the principles and boundaries to make architecture and feature decisions.
- More implementation-oriented guidance will still be needed later.

### Can designers design from this?
Score: 9/10

Reason:
- The principles are directly useful for interface and interaction decisions.

### Can writers derive messaging from this?
Score: 9/10

Reason:
- The RFC gives enough substance for tone and positioning work, though messaging docs will still need to operationalize it.

### Can AI behavior derive from this?
Score: 8/10

Reason:
- The RFC gives clear boundaries for AI support and restraint.
- It does not yet define response style or interaction rules in full detail.

---

## Impact Analysis

This RFC should influence the existing documentation set. It does not require immediate changes to all of them, but it should become the conceptual anchor for future revisions.

### Homepage messaging
File: [docs/product/content/homepage.md](../content/homepage.md)

- What should change: The homepage messaging should be rewritten to reflect the RFC’s more precise definition of Repeat.
- Why it should change: The current messaging still leans too much on broad, abstract phrasing and risks conflicting with the stronger product definition in this RFC.
- Severity: Major

### Brand voice
File: [docs/product/content/brand-voice.md](../content/brand-voice.md)

- What should change: The voice should remain calm and restrained, but it should be anchored more directly in the RFC’s emphasis on continuity, understanding, and dignity of thought.
- Why it should change: The RFC clarifies the product’s deeper identity, which should shape how the voice is interpreted.
- Severity: Minor

### Terminology
File: [docs/product/content/terminology.md](../content/terminology.md)

- What should change: The terminology set should be aligned to the RFC’s preferred framing of reading, writing, context, and continuity.
- Why it should change: The RFC provides a stronger, more stable vocabulary frame for future naming and copy decisions.
- Severity: Major

### Copy guidelines
File: [docs/product/content/copy-guidelines.md](../content/copy-guidelines.md)

- What should change: The guidance should become more grounded in the RFC’s principles, especially around calmness, support over spectacle, and continuity.
- Why it should change: The current guidance is useful, but it should derive more explicitly from the product definition.
- Severity: Major

### Messaging principles
File: [docs/product/content/messaging-principles.md](../content/messaging-principles.md)

- What should change: These principles should be updated to reflect the RFC’s stronger definition of Repeat as a knowledge environment for durable understanding.
- Why it should change: The RFC gives the messaging system a more durable strategic foundation.
- Severity: Major

### Other affected documents

- [docs/vision.md](../vision.md)
  - What should change: The vision should be made more explicitly aligned with the idea of durable understanding and continuity of thought.
  - Severity: Minor

- [docs/product/overview.md](../product/overview.md)
  - What should change: The product overview should be tightened around the RFC’s definition and boundaries.
  - Severity: Major

- [docs/project-understanding.md](../project-understanding.md)
  - What should change: The project understanding document should reflect the more precise product definition and the boundaries between Repeat and adjacent products.
  - Severity: Minor

- [docs/product/philosophy.md](../product/philosophy.md)
  - What should change: The philosophy should be harmonized with the RFC’s emphasis on continuity, calmness, and durable understanding.
  - Severity: Minor

- [docs/product/principles.md](../product/principles.md)
  - What should change: The principles should remain consistent, but they should be framed in a way that more clearly reflects the RFC.
  - Severity: Minor

---

## Closing Note

This RFC is intended to be stable and durable. Its purpose is not to describe every feature. Its purpose is to define what Repeat is, what it is for, and what it should never become.
