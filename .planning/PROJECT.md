# Circuit Ave Website

## What This Is

A personal homepage for Circuit Ave — a creative presence page that establishes identity and links to projects. The aesthetic is dark, glitchy, and minimal, inspired by The Lot Radio's stripped-down layout (thin nav bar, full-width hero, marquee) fused with Circuit Ave's own visual identity (black background, RGB glitch distortion, circuit board imagery).

## Core Value

Visitors immediately understand who Circuit Ave is through strong visual identity, with clear paths to projects and content.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Full-width hero section using the CAS MAP glitch artwork as background
- [ ] "CIRCUIT AVE" title overlaid on hero (Lot Radio style)
- [ ] Thin top nav bar: "CIRCUIT AVE" on left, nav links on right
- [ ] Nav links: ABOUT, EVENTS, GALLERY, PLAYER, SESSIONS, STORE (all caps, monospace)
- [ ] Project card linking to the Audio Player
- [ ] Site is built on Next.js 15 + TypeScript + Tailwind CSS v4 (same stack as audio player)
- [ ] Matches audio player aesthetic: black bg, neutral-100 text, monospace body font, postmodern-tectonics-analog display font

### Out of Scope

- Auth / login — static public page
- CMS / dynamic content — static for v1
- Mobile-specific breakpoints — desktop-first for now
- Filled-out inner pages (ABOUT, EVENTS, etc.) — just homepage in v1

## Context

- Inspo reference: The Lot Radio homepage (thin nav, full-width video/image hero, marquee text ticker)
- Brand asset: `Asset/CAS MAP.png` — black background, glitch/circuit imagery with RGB distortion, "CIRCUIT AVE" text repeating across the image
- Font already in use: `postmodern-tectonics-analog.otf` (from audio player project)
- Audio Player is already built at a separate URL — this homepage will link to it
- Nav items EVENTS, GALLERY, SESSIONS, STORE are future pages — v1 can use placeholder `#` links

## Constraints

- **Tech stack**: Next.js 15 App Router + TypeScript + Tailwind CSS v4 — must match audio player project conventions
- **Font**: postmodern-tectonics-analog must be used for display/heading text
- **Aesthetic**: Must match audio player visual language (black, monospace, minimal)
- **Asset**: Hero background must use `/Asset/CAS MAP.png` from this repo

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------:|
| Lot Radio layout as reference | Provides a proven minimal layout pattern that matches the desired vibe | — Pending |
| CAS MAP as hero background | Establishes Circuit Ave identity immediately on load | — Pending |
| Nav links as placeholders for v1 | Keeps scope tight — homepage only, inner pages are future work | — Pending |

---
*Last updated: 2026-03-09 after initialization*
