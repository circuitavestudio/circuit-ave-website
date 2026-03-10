# Roadmap: Circuit Ave Website

## Overview

Two phases to deliver the homepage. Phase 1 scaffolds the Next.js project and builds the visual shell — nav bar, full-width hero with CAS MAP artwork, and global aesthetic tokens. Phase 2 adds the projects section beneath the hero and deploys to Vercel. When both phases complete, visitors land on a functioning page that immediately communicates Circuit Ave's identity and provides a path to the Audio Player.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Visual Shell** - Scaffold the Next.js project and render the nav bar and hero with full Circuit Ave aesthetic
- [ ] **Phase 2: Content & Deploy** - Add the projects section and ship to Vercel

## Phase Details

### Phase 1: Visual Shell
**Goal**: The page loads and visitors see Circuit Ave's complete visual identity — thin nav bar, full-width CAS MAP hero with title overlay, correct fonts, black background
**Depends on**: Nothing (first phase)
**Requirements**: TECH-01, NAV-01, NAV-02, NAV-03, NAV-04, HERO-01, HERO-02, HERO-03, STYLE-01, STYLE-02, STYLE-03, STYLE-04
**Success Criteria** (what must be TRUE):
  1. Running `npm run dev` serves a page with a thin top nav bar showing "CIRCUIT AVE" on the left and ABOUT, EVENTS, GALLERY, PLAYER, SESSIONS, STORE right-aligned in small monospace caps
  2. The hero section fills most of the viewport with the CAS MAP glitch image as background and "CIRCUIT AVE" overlaid in the postmodern-tectonics-analog display font
  3. The entire page has a black background with neutral-100 text — no white or off-brand colors visible
  4. Nav links render as `#` placeholders (except PLAYER which links to the audio player URL)
**Plans**: 2 plans

Plans:
- [ ] 01-01-PLAN.md — Next.js 15 + TypeScript + Tailwind CSS v4 scaffold, font @font-face, global styles, static assets in public/
- [ ] 01-02-PLAN.md — NavBar component (thin, fixed, six links) and Hero component (full-viewport CAS MAP background, CIRCUIT AVE title overlay)

### Phase 2: Content & Deploy
**Goal**: The projects section is live below the hero and the site is publicly accessible on Vercel
**Depends on**: Phase 1
**Requirements**: PROJ-01, PROJ-02, TECH-02
**Success Criteria** (what must be TRUE):
  1. Below the hero, a projects section displays at least one card for the Audio Player with its title and a working link
  2. The live Vercel URL loads the complete homepage (nav, hero, projects) matching the local dev appearance
**Plans**: TBD

Plans:
- [ ] 02-01: Projects section and Audio Player card
- [ ] 02-02: Vercel deployment and smoke test

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Visual Shell | 0/2 | Not started | - |
| 2. Content & Deploy | 0/2 | Not started | - |
