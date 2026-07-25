# Project Understanding

## Purpose

This document summarizes the product, audience, architecture posture, release sequencing, and success criteria that define Repeat as a company and product effort. It is intended to make the overall direction understandable before implementation begins.

## Table of Contents

- [What Repeat Is](#what-repeat-is)
- [Who It Is For](#who-it-is-for)
- [What Problems It Solves](#what-problems-it-solves)
- [What Makes It Unique](#what-makes-it-unique)
- [How AI Fits Into the Vision](#how-ai-fits-into-the-vision)
- [Why This Architecture Was Chosen](#why-this-architecture-was-chosen)
- [How the Releases Build on One Another](#how-the-releases-build-on-one-another)
- [What Success Looks Like](#what-success-looks-like)
- [What Should Never Change](#what-should-never-change)

## What Repeat Is

Repeat is an AI-native publishing platform focused on helping people read, understand, remember, write, organize, and discover knowledge. It is not simply a blogging platform. It is designed to feel like a thoughtful environment for knowledge work and long-form publishing.

## Who It Is For

Repeat is intended for readers, writers, researchers, developers, students, and founders who need a better way to engage with information. The product is especially relevant to people who want to learn deeply, write clearly, and preserve understanding over time.

## What Problems It Solves

Repeat addresses the problem that modern information environments are fragmented, noisy, and often weak at helping users retain understanding. It aims to make content easier to read, easier to understand, easier to write, and easier to connect into larger ideas.

## What Makes It Unique

Repeat's uniqueness comes from its combination of reading experience, writing support, knowledge connection, and AI assistance. The product is meant to feel calm and integrated rather than gimmicky. AI should improve the user's experience without overwhelming it.

## How AI Fits Into the Vision

AI is not the product's main identity. It is a supporting layer that improves comprehension, writing, search, and knowledge organization. The AI experience should remain assistive, contextual, and invisible when it is not needed.

## Why This Architecture Was Chosen

The architecture is intended to support a platform that will grow from a focused content experience into a larger knowledge system. The documented architecture favors modularity, clear boundaries, observability, and scalability. This makes it possible to introduce AI, analytics, search, and community capabilities over time without sacrificing clarity.

## How the Releases Build on One Another

The release sequence is deliberate:

```mermaid
flowchart LR
    A[v0.1 Foundation] --> B[v0.2 Premium Reading]
    B --> C[v0.3 AI Reader]
    C --> D[v0.4 AI Writer]
    D --> E[v0.5 Semantic Search]
    E --> F[v0.6 Knowledge Graph]
    F --> G[v0.7 Repeat Copilot]
    G --> H[v0.8 Analytics]
    H --> I[v0.9 Community]
    I --> J[v1.0 Launch]
```

Each release adds a new layer of depth while preserving the core product philosophy.

## What Success Looks Like

Success looks like a product that people return to for reading and thinking, not just for consuming content. It is a product that helps users understand, write, and connect ideas more effectively than existing tools, and that can evolve without losing clarity.

## What Should Never Change

The core principles should remain stable:

- Reading should remain enjoyable.
- Writing should remain effortless.
- AI should remain assistive rather than interruptive.
- Interfaces should remain minimal and purposeful.
- Performance and accessibility should remain non-negotiable.

## Related Documents

- [docs/vision.md](vision.md)
- [docs/roadmap.md](roadmap.md)
- [docs/product/overview.md](product/overview.md)
- [docs/architecture/overview.md](architecture/overview.md)
- [docs/releases/v0.1-foundation.md](releases/v0.1-foundation.md)

## Revision History

- 2026-07-25 — Initial project understanding document created.
