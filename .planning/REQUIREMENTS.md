# Requirements: Circuit Ave Website

**Defined:** 2026-03-09
**Core Value:** Visitors immediately understand who Circuit Ave is through strong visual identity, with clear paths to projects and content.

## v1 Requirements

### Layout & Navigation

- [ ] **NAV-01**: Page displays a thin top nav bar with "CIRCUIT AVE" on the left
- [ ] **NAV-02**: Nav bar includes links: ABOUT, EVENTS, GALLERY, PLAYER, SESSIONS, STORE (all caps)
- [ ] **NAV-03**: Nav links are right-aligned, small monospace text (Lot Radio style)
- [ ] **NAV-04**: Nav bar links use `#` placeholders for unbuilt pages; PLAYER links to the audio player

### Hero

- [ ] **HERO-01**: Full-width hero section occupies most of the viewport height
- [ ] **HERO-02**: CAS MAP glitch artwork (`/Asset/CAS MAP.png`) is used as the hero background image
- [ ] **HERO-03**: "CIRCUIT AVE" title text is overlaid on the hero image (postmodern-tectonics-analog font)

### Projects

- [ ] **PROJ-01**: A projects section below the hero lists at least one project card
- [ ] **PROJ-02**: Audio Player project card displays with title and a link to the player

### Aesthetic & Tech

- [ ] **STYLE-01**: Black background (`#000000`) across the entire page
- [ ] **STYLE-02**: Body text uses monospace font stack (matching audio player)
- [ ] **STYLE-03**: Display/heading text uses postmodern-tectonics-analog font
- [ ] **STYLE-04**: Text color is neutral-100 / `#e5e5e5`
- [ ] **TECH-01**: Built with Next.js 15 App Router + TypeScript + Tailwind CSS v4
- [ ] **TECH-02**: Deploys to Vercel

## v2 Requirements

### Content Pages

- **PAGE-01**: ABOUT page with bio content
- **PAGE-02**: EVENTS page with event listings
- **PAGE-03**: GALLERY page with image/media grid
- **PAGE-04**: SESSIONS page
- **PAGE-05**: STORE page

### Enhancements

- **ENH-01**: Scrolling marquee text element (Lot Radio style ticker)
- **ENH-02**: More project cards as new projects ship
- **ENH-03**: Mobile-responsive layout

## Out of Scope

| Feature | Reason |
|---------|--------|
| Auth / login | Static public page |
| CMS / dynamic content | Static HTML for v1 |
| Inner page content | Homepage only in v1 — nav links are placeholders |
| Mobile-specific breakpoints | Desktop-first for v1 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| NAV-01 | Phase 1 | Pending |
| NAV-02 | Phase 1 | Pending |
| NAV-03 | Phase 1 | Pending |
| NAV-04 | Phase 1 | Pending |
| HERO-01 | Phase 1 | Pending |
| HERO-02 | Phase 1 | Pending |
| HERO-03 | Phase 1 | Pending |
| PROJ-01 | Phase 2 | Pending |
| PROJ-02 | Phase 2 | Pending |
| STYLE-01 | Phase 1 | Pending |
| STYLE-02 | Phase 1 | Pending |
| STYLE-03 | Phase 1 | Pending |
| STYLE-04 | Phase 1 | Pending |
| TECH-01 | Phase 1 | Pending |
| TECH-02 | Phase 2 | Pending |

**Coverage:**
- v1 requirements: 15 total
- Mapped to phases: 15
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-09*
*Last updated: 2026-03-09 after roadmap creation*
