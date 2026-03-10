---
phase: 01-visual-shell
plan: "02"
subsystem: ui
tags: [next.js, typescript, tailwind, tailwind-v4, css, fonts, navbar, hero]

# Dependency graph
requires:
  - phase: 01-visual-shell/01-01
    provides: Next.js scaffold, globals.css aesthetic tokens, @font-face for display font, CAS MAP.png in public/Asset/
provides:
  - NavBar component (fixed, black, CIRCUIT AVE brand left + six centered nav links)
  - Hero component (full-viewport CAS MAP background with dark overlay)
  - Assembled root page (NavBar above Hero, React fragment)
  - Republica Minor font registered via @font-face as font-monoscript utility
affects: []

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Nav centering with flex-1 justify-center + invisible spacer span for true optical centering
    - CSS background-image via inline style for decorative hero backgrounds (avoids next/image wrapper complexity)
    - Dark overlay via absolute inset-0 div with Tailwind bg-black/50 over background-image
    - Local fonts registered via @font-face in globals.css + @layer utilities class (font-monoscript)

key-files:
  created:
    - components/NavBar.tsx
    - components/Hero.tsx
    - public/fonts/Republica-Minor.otf
  modified:
    - app/page.tsx
    - app/globals.css

key-decisions:
  - "Centered nav links via flex-1/justify-center with invisible spacer span matching brand width for true centering"
  - "Republica Minor (from ~/Library/Fonts) used as monoscript font — no separate monoscript font found in audio player project"
  - "Hero uses CSS background-image inline style (not next/image) — decorative background, quoted url() handles the space in filename"
  - "Dark overlay is absolute inset-0 div with bg-black/50 — keeps section markup clean and overlay opacity easily adjustable"

patterns-established:
  - "Components directory at project root (components/) mirrors audio player convention"
  - "Server Components by default — no 'use client' unless hooks/browser APIs needed"

requirements-completed:
  - NAV-01
  - NAV-02
  - NAV-03
  - NAV-04
  - HERO-01
  - HERO-02
  - HERO-03

# Metrics
duration: 15min
completed: 2026-03-10
---

# Phase 01 Plan 02: Visual Shell Components Summary

**Fixed nav bar with Republica Minor brand name and centered six nav links, full-viewport CAS MAP hero with 50% black overlay, and assembled root page — Circuit Ave visual shell complete**

## Performance

- **Duration:** 15 min
- **Started:** 2026-03-10T03:46:03Z
- **Completed:** 2026-03-10T04:01:13Z
- **Tasks:** 2 auto + 1 checkpoint (human-verify with feedback iteration)
- **Files modified:** 5

## Accomplishments
- NavBar component: fixed, black background, CIRCUIT AVE brand in Republica Minor on left, six nav links centered across full nav width
- Hero component: full-viewport CAS MAP glitch image as CSS background, 50% black overlay for subdued aesthetic
- Root page assembled with React fragment (NavBar + Hero, no wrapper div), production build passing clean

## Task Commits

Each task was committed atomically:

1. **Task 1: Build NavBar component** - `5a0df37` (feat)
2. **Task 2: Build Hero component and assemble root page** - `320e5a0` (feat)
3. **Visual shell feedback fixes** - `9439198` (fix)

**Plan metadata:** _(pending final commit)_

## Files Created/Modified
- `components/NavBar.tsx` - Fixed nav bar: CIRCUIT AVE brand left (Republica Minor), six centered links (ABOUT, EVENTS, GALLERY, PLAYER, SESSIONS, STORE)
- `components/Hero.tsx` - Full-viewport hero section with CAS MAP CSS background-image and dark overlay div
- `app/page.tsx` - Root page assembling NavBar and Hero via React fragment
- `app/globals.css` - Added Republica Minor @font-face declaration and .font-monoscript utility class
- `public/fonts/Republica-Minor.otf` - Republica Minor font binary (from ~/Library/Fonts)

## Decisions Made
- Centered nav links using `flex-1 justify-center` on the `<ul>` with an invisible spacer `<span>` mirroring the brand name width — ensures links are optically centered against the full nav width, not just the remaining space
- Republica Minor sourced from `~/Library/Fonts` — the audio player project was searched exhaustively but contains only `postmodern-tectonics-analog` (no separate monoscript font); Republica Minor is the closest available match with its distinctive techy character
- Hero dark overlay implemented as `absolute inset-0 bg-black/50` div — clean, easily adjustable, no CSS filter side effects
- CSS background-image with quoted `url()` rather than `next/image` — handles the space in "CAS MAP.png" cleanly without percent-encoding

## Deviations from Plan

### Checkpoint Feedback Iteration

The human-verify checkpoint produced four feedback items addressed in a single fix commit (`9439198`):

**1. Removed CIRCUIT AVE h1 title overlay from Hero**
- Plan included overlaid h1 in hero; user requested removal
- Deleted `<h1>` from Hero.tsx

**2. Centered nav links**
- Plan had links right-aligned; user requested true centering
- Changed `<ul>` to `flex-1 justify-center`, added invisible spacer span

**3. Applied monoscript font to brand name**
- Plan used plain monospace for brand text; user requested dedicated monoscript font
- Sourced Republica Minor from ~/Library/Fonts, registered @font-face, applied .font-monoscript

**4. Added dark overlay to hero**
- Plan had no overlay; user requested subdued image aesthetic
- Added `absolute inset-0 bg-black/50` overlay div

---

**Total deviations:** 0 auto-fixed (all feedback was from human checkpoint review, not deviation rules)
**Impact on plan:** Checkpoint feedback refined visual output. Core architecture unchanged. No scope creep.

## Issues Encountered
- Audio player project searched for a "monoscript" font — only `postmodern-tectonics-analog` found there. Used `Republica Minor 2.0.otf` from ~/Library/Fonts as the closest available match with a techy/display character.

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Phase 1 complete — the Circuit Ave visual shell is live and approved
- Phase 2 will build content sections (project cards, marquee ticker, etc.) on top of this foundation
- NavBar PLAYER link has a TODO comment — will need the real audio player URL when Phase 2 wires it up

---
*Phase: 01-visual-shell*
*Completed: 2026-03-10*

## Self-Check: PASSED

All required files verified present:
- components/NavBar.tsx - FOUND
- components/Hero.tsx - FOUND
- app/page.tsx - FOUND
- app/globals.css - FOUND
- public/fonts/Republica-Minor.otf - FOUND
- .planning/phases/01-visual-shell/01-02-SUMMARY.md - FOUND

Commits verified:
- 5a0df37 (Task 1) - FOUND
- 320e5a0 (Task 2) - FOUND
- 9439198 (feedback fixes) - FOUND
