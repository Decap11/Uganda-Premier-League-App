# UI/UX Design Brief
## Uganda Premier League Digital Platform
**Version:** 1.0 | **Date:** 12 November 2026

## 1. Design direction
Create a confident, modern football product that feels energetic and distinctly connected to Ugandan football without copying the Premier League brand, logo, visual identity or proprietary interface. The product should feel trustworthy, fast, clear and content-led.

Design for:
- Mobile-first use, especially Android devices.
- Users on variable or limited mobile data.
- Fast scanning of scores, dates, tables and statistics.
- Accessibility and readable typography.
- Consistency across web, Android and iOS, with native platform conventions respected.

## 2. Brand personality
- Passionate, not noisy.
- Confident, not arrogant.
- Statistical, but understandable to casual fans.
- Local and authentic, not a generic European-club imitation.
- Clear and trustworthy about what is confirmed and what is unavailable.

Working brand name “UPL Digital” is a placeholder. Final name, logo and brand assets require owner approval and legal/brand checks.

## 3. Colour system
Proposed palette (not official UPL colours):
| Token | Hex | Use |
|---|---|---|
| Primary / deep pitch | `#102A24` | Main brand surfaces, navigation |
| Primary accent / vivid green | `#20B978` | Primary actions, selected states |
| Secondary / warm gold | `#F4B942` | Highlights, featured moments |
| Background | `#F5F7F6` | Light page background |
| Surface | `#FFFFFF` | Cards and panels |
| Text primary | `#17211E` | Main text |
| Text secondary | `#66736D` | Metadata and supporting text |
| Border | `#E1E8E4` | Dividers and outlines |
| Error | `#C83D4D` | Errors |
| Warning | `#A96C13` | Warnings |
| Success | `#16865B` | Confirmed/success states |

Dark mode may use a near-black green background, elevated charcoal-green surfaces and adjusted text contrast. Do not simply invert the light palette.

Use design tokens rather than hard-coded colours in individual components. Validate contrast against WCAG AA where applicable.

## 4. Typography
Suggested pairing:
- Headings: Manrope or Inter.
- Body/UI: Inter or system font.
- Numeric scores and table figures: use tabular numerals.
- Use a clear type scale: display, page title, section title, body, small metadata and caption.
- Avoid overly condensed type for long-form articles.
- Confirm font licensing and mobile loading performance before bundling.

## 5. Layout and spacing
- 4px base spacing unit.
- Consistent 8/12/16/24/32px spacing rhythm.
- Rounded cards with restrained shadows; avoid excessive glassmorphism.
- Strong alignment and whitespace.
- Content width limits on desktop for readability.
- Responsive breakpoints should be defined in the design system and tested, not assumed.
- On mobile, prioritize one-column content and compact, scannable cards.

## 6. Navigation
### Web
- Top navigation with brand mark, Home, Matches, Table, Clubs, News and Search.
- Account action at the right.
- On smaller screens, collapse into accessible menu.
- Sticky header only if it does not reduce usable viewport excessively.

### Mobile
- Bottom tabs: Home, Matches, Table, News, More.
- Stack navigation for detail pages.
- Respect iOS safe areas and Android system navigation.
- Use platform-native back behaviour.
- Keep primary tap targets comfortable and accessible.

## 7. Core screen design guidance

### 7.1 Home
Suggested hierarchy:
1. Compact header with logo/name and account/search.
2. Featured live/upcoming match module only when verified match data exists.
3. Next fixtures carousel/list.
4. Compact league table preview.
5. Latest UPL news.
6. Followed-club content if user has favourites.
7. Clearly labelled sponsor placement with reserved space.

Avoid turning the home page into a crowded dashboard. Prioritize the next relevant match and fresh content.

### 7.2 Fixtures and results
- Date selector or segmented tabs: Upcoming / Results.
- Filter controls for season and club.
- Group matches by date or matchweek.
- Each match row: club badges, names, kickoff or score, match status.
- Make the whole row clickable with accessible semantics.
- Use clear labels for postponed, abandoned and cancelled fixtures.
- On narrow screens, avoid tiny club names or compressed score columns.

### 7.3 Standings
- Clear season selector.
- Table columns: position, club, played, won, drawn, lost, goals for, goals against, goal difference, points.
- Mobile may use horizontal scroll or a condensed view with a club detail expansion; never hide essential meaning without an affordance.
- Use a text label and/or legend for qualification/relegation zones if officially applicable.
- Show last updated metadata.

### 7.4 Match centre
- Header with match status, date, venue and teams.
- Score is the dominant element for completed/live matches.
- Tabs/sections: Overview, Events, Statistics, Head-to-head (only show tabs with supported data).
- Timeline uses clear minute markers and event icons with text labels.
- Statistics use paired values and simple bars; avoid implying precision when values are estimates.
- Show data freshness and unavailable-data messages.

### 7.5 Club profile
- Authorized badge, club name and key details.
- Current-season position and recent form.
- Tabs: Overview, Fixtures, Squad, Statistics.
- Player list rows with name, position and image only if authorized.
- Follow button with clear selected state.

### 7.6 Player profile
- Authorized portrait or neutral placeholder.
- Name, position, current club and season.
- Key statistic cards only for available verified values.
- Season selector and appearances/goals/assists/cards when supported.
- Avoid invented biographies or unsupported player attributes.

### 7.7 News listing and article
- Editorial card with image (if licensed), category, headline, summary and date.
- Article page prioritizes headline, byline/source, date and readable body.
- Clearly label sponsored content.
- Share action is easy to find.
- Avoid copying third-party publication layouts or content.

### 7.8 Search
- Prominent search field.
- Results grouped by Clubs, Players and News.
- Recent searches only if useful and privacy appropriate.
- Helpful no-results state.

### 7.9 Account and settings
- Simple profile and sign-out.
- Favourite clubs.
- Notification categories and permission state.
- Privacy and account deletion options.
- Premium status only when subscriptions are actually implemented.

### 7.10 Admin interface
- Desktop-first data tables and forms.
- Clear status labels: Draft, Pending review, Verified, Rejected, Published.
- Search/filter and bulk actions only where safe.
- Destructive actions require confirmation.
- Audit history visible for corrections.
- Separate admin visual hierarchy from fan-facing pages.

## 8. Component inventory
Reusable components should include:
- AppHeader, WebNav, MobileTabBar
- MatchCard, FixtureRow, ScoreDisplay, MatchStatus
- ClubBadge, ClubIdentity, PlayerAvatar
- StandingsTable, CompactStandings
- FormIndicator
- StatCard, StatComparisonBar
- MatchTimeline, EventItem
- NewsCard, ArticleHeader
- SearchInput, FilterChips, SeasonSelector
- FavouriteButton, ShareButton
- NotificationPreferenceRow
- SponsorPlacement (clearly labelled)
- LoadingSkeleton, EmptyState, ErrorState, OfflineNotice
- AdminDataTable, StatusBadge, AuditLogList

Use platform-specific implementations when native behaviour differs, while sharing design tokens and component contracts.

## 9. Iconography and imagery
- Use one consistent icon family (e.g. Lucide) and consistent stroke weight.
- Do not use club crests, league marks, player portraits or match photographs without appropriate permission/licensing.
- Use neutral placeholders until authorized assets are available.
- Optimize image size and format; use responsive sizes and lazy loading on web.
- Provide alt text for meaningful images; decorative images should not add noise to screen readers.

## 10. Motion and interaction
- Use short, purposeful transitions for tab changes, favourite toggles and match state changes.
- Avoid excessive animations and motion-heavy backgrounds.
- Respect reduced-motion preferences.
- Do not animate scores as if live unless data source confirms a live event.
- Provide visible pressed, focus, selected, disabled and loading states.

## 11. Responsive and platform behaviour
- Web: support small phones through large desktop screens; public article/club/player pages should be shareable and search-friendly.
- Android: test on modest hardware, support system back and status/navigation bars.
- iOS: respect safe areas, native navigation expectations and dynamic text.
- Keep core flows usable on slow connections.
- Avoid platform-specific features that block core functionality on another platform.

## 12. Accessibility checklist
- WCAG AA contrast target for web.
- Keyboard-operable web controls and visible focus.
- Semantic headings and landmarks.
- Form labels and actionable validation messages.
- Screen-reader labels for icons and controls.
- Do not use colour alone for state.
- Support text scaling where possible.
- Adequate touch target sizes.
- Captions/transcripts for any future audio/video content.

## 13. Design deliverables
Before implementation:
1. Brand moodboard and approved logo direction.
2. Colour, typography, spacing and icon tokens.
3. Responsive web wireframes.
4. Android/iOS mobile wireframes.
5. High-fidelity screens for core MVP flows.
6. Clickable prototype.
7. Component library with variants and interaction states.
8. Exported assets with usage/licensing notes.

## 14. Design approval criteria
- Every MVP screen in the App Flow is represented.
- Loading, empty, error and populated states are designed.
- Web, Android and iOS differences are documented.
- No unlicensed brand or player imagery is assumed.
- Typography and contrast are readable on mobile.
- Designs are consistent with PRD and Backend Schema.




//FROM STITCH
---
name: Premier Athletic Broadcast
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daef'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e1e8fd'
  surface-container-highest: '#dce2f7'
  on-surface: '#141b2b'
  on-surface-variant: '#424751'
  inverse-surface: '#293040'
  inverse-on-surface: '#edf0ff'
  outline: '#727782'
  outline-variant: '#c2c6d3'
  surface-tint: '#185eac'
  primary: '#004587'
  on-primary: '#ffffff'
  primary-container: '#165dab'
  on-primary-container: '#c2d7ff'
  inverse-primary: '#a7c8ff'
  secondary: '#954a00'
  on-secondary: '#ffffff'
  secondary-container: '#fe8a28'
  on-secondary-container: '#642f00'
  tertiary: '#2e4669'
  on-tertiary: '#ffffff'
  tertiary-container: '#465e82'
  on-tertiary-container: '#c1d8ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#a7c8ff'
  on-primary-fixed: '#001b3c'
  on-primary-fixed-variant: '#004689'
  secondary-fixed: '#ffdcc6'
  secondary-fixed-dim: '#ffb785'
  on-secondary-fixed: '#301400'
  on-secondary-fixed-variant: '#723700'
  tertiary-fixed: '#d5e3ff'
  tertiary-fixed-dim: '#afc8f1'
  on-tertiary-fixed: '#001c3b'
  on-tertiary-fixed-variant: '#2f486a'
  background: '#f9f9ff'
  on-background: '#141b2b'
  surface-variant: '#dce2f7'
typography:
  display-score:
    fontFamily: Barlow Condensed
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-score-mobile:
    fontFamily: Barlow Condensed
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 42px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Barlow Condensed
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: 0.01em
  headline-lg-mobile:
    fontFamily: Barlow Condensed
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Barlow Condensed
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-stat:
    fontFamily: Barlow Condensed
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-badge:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-sm: 0.5rem
  margin: 1rem
  margin-lg: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

This design system channels the electrifying energy, precision, and high-production prestige of top-flight international football leagues into the Uganda Premier League ecosystem. It establishes an authoritative, broadcast-grade digital matchday experience tailored for mobile-first sports consumption.

The visual direction blends **Modern Corporate Sports Architecture** with **Broadcast Kineticism**:
- **Pace and Dynamism**: High-contrast match tickers, punchy typographic scores, and immediate live status alerts.
- **Editorial Authority**: Premium club crest badging, structured league standings tables, and high-impact hero match photography framed by deep navy substrates.
- **Atmospheric Clarity**: Crisp stadium-neutral surfaces anchored by rich royal and deep navy tones, ignited by glowing marigold matchday highlights.

## Colors

The color system mirrors the electric presence of elite football broadcasting. Deep navy shades deliver structural weight and stadium presence, while vibrant marigold drives match momentum and live game feedback.

### Core Hierarchy
- **Primary (`#165DAB`)**: Royal Blue for primary navigation headers, active state accents, section banners, and verified league credentials.
- **Secondary (`#F58320`)**: Vibrant Marigold Orange for primary CTA buttons, live pulsing badges, matchday highlight pills, and leading goalscorer accents.
- **Tertiary / Structural Dark (`#092647`)**: Deep Midnight Navy for hero scorecards, broadcast overlays, and bottom tab background fill.
- **Neutral Core (`#111827`)**: Crisp charcoal-black for core team titles, table positions, and high-contrast numerical metrics.

### Contextual Pitch Utilities
- **Form Guide Win**: Pitch Green (`#10B981`)
- **Form Guide Draw**: Amber Yellow (`#F59E0B`)
- **Form Guide Loss / Live Incident**: Crimson Red (`#EF4444`)
- **Base Canvas**: Athletic Off-White (`#F4F6F9`) with pure surface cards (`#FFFFFF`).

## Typography

Typography establishes tension between rapid, condensed data parsing and friendly, accessible editorial reading.

- **Barlow Condensed** conveys broadcast sports urgency. Used for match clocks, dynamic live scorelines, player squad numbers, league table point totals, and uppercase stadium section titles.
- **Plus Jakarta Sans** provides structural legibility for club names, match articles, tactical analysis, commentary live feeds, and navigational menus.
- All live scores and stat figures must use tabular numerals (`tnum`) to eliminate width flutter during real-time game clock and score adjustments.

## Layout & Spacing

The layout model is optimized for rapid one-handed mobile navigation with zero wasted vertical pitch real estate:
- **Mobile Foundation**: Fluid 4-column structure with fixed `1rem` outer canvas padding. Full-bleed edge scrolling is enabled exclusively for horizontal match round pickers and carousel editorial cards.
- **Table Density**: Dense, fixed-width metric columns (`PTS`, `MP`, `GD`) coupled with fluid team identification columns ensures standings fit comfortably on 360px viewports without horizontal table drift.
- **Safe Area Anchoring**: Bottom navigation bar retains fixed elevation with explicit device bottom inset buffering.

## Elevation & Depth

Hierarchy combines crisp physical boundaries with subtle stadium light diffusion:
- **Flat Broadcast Baseline**: Tables, round switchers, and standard list items use hairline `1px` structural borders (`rgba(17, 24, 39, 0.08)`) with zero blur shadows to maintain rapid data scanning.
- **Matchday Featured Depth**: Active live match cards and featured fixture containers employ ambient stadium drop shadows (`0 8px 24px -4px rgba(9, 38, 71, 0.12)`) on top of a sharp border.
- **Midnight Immersion Cards**: Deep night cards (`#092647`) utilize inner glows (`inset 0 1px 0 rgba(255, 255, 255, 0.12)`) paired with vibrant marigold rim highlights on interactive triggers.

## Shapes

The design uses balanced, modern sports curvatures (`8px` base):
- **Core Cards & Containers**: `0.5rem` (`8px`) maintains a structured, editorial magazine feel.
- **Club Crest Wrappers & Badges**: `0.25rem` (`4px`) inner containment for crests and micro stats.
- **Status Pills & Live Indicators**: Full pill curvature (`9999px`) reserved strictly for match state badges (`LIVE 74'`, `FT`, `HT`) and W/D/L form indicators to visually separate them from structural layout cards.

## Components

### Matchday Round Selector
- Horizontal scroll strip displaying "Matchweek 14", "Matchweek 15", etc.
- Inactive tabs rendered in semi-transparent muted blue; active round rendered in solid royal blue with a vibrant marigold bottom edge underline indicator.

### Match Cards (Fixtures & Results)
- **Upcoming**: Team names, high-resolution crests (40x40px), stadium location, and kickoff time framed in a crisp white container.
- **Live Match Card**: Inverted `#092647` navy background. Barlow Condensed scoreline (`2 - 1`), ticking red/orange live time pill (`78'`) with a subtle pulse animation, and key event icons (red cards, goalscorers) nested beneath.

### League Table & Form Guide
- Compact rows alternating with ultra-faint zebra striping (`#F9FAFB`).
- Left column: Rank position number with top 2 (continental qualifiers) marked with a left-edge royal blue indicator bar; bottom 3 (relegation) with a red indicator bar.
- Form Guide: A sequence of five compact circular/rounded pills (20x20px): Green `W`, Amber `D`, Red `L`.

### Buttons & Interaction Points
- **Primary Action**: Bold marigold `#F58320` pill or 8px rounded container with dark `#092647` text for high-contrast accessibility.
- **Secondary Action**: Translucent navy surface with royal blue border.

### Bottom Navigation Bar
- Grounded in `#092647` with translucent blur backdrop (`backdrop-filter: blur(12px)`).
- 5 items: Matches, Table, News, Stats, More.
- Active item uses glowing Marigold tint `#F58320` for both icon and label, accompanied by an upper 2px indicator bar.