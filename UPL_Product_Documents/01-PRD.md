# Product Requirements Document (PRD)
## Uganda Premier League Digital Platform
**Status:** Draft for review  
**Version:** 1.0  
**Date:** 12 November 2026  
**Working product name:** UPL Digital (placeholder)

## 1. Product overview
UPL Digital is a football information and engagement platform focused initially on the Uganda Premier League (UPL). It gives supporters one dependable place to follow fixtures, results, standings, clubs, players, match information and league news. The product will be delivered as:
- A responsive web application.
- An Android application.
- An iOS application.

The three clients share a backend, database, domain logic and API. The web and mobile interfaces may use platform-appropriate layouts while maintaining one coherent product identity.

The product is not a fantasy football game. Fantasy contests, transfers, virtual squads and fantasy points are explicitly outside the initial scope.

## 2. Problem and opportunity
UPL supporters often need to consult several sources for fixtures, scores, standings, player information and news. Coverage and detail can be inconsistent, scattered or difficult to find on mobile devices. The product aims to make UPL information easier to discover, understand and follow.

The main product risk is not interface development; it is the availability, accuracy, freshness and lawful use of football data and media assets. Data coverage must be validated before the team promises a statistic or live feature.

## 3. Product vision
Become a trusted digital destination for Ugandan domestic football, starting with the UPL and building a foundation that can later support additional Ugandan competitions.

## 4. Goals
1. Make accurate UPL fixtures, results and standings easy to access.
2. Provide useful club and player profiles.
3. Publish or curate timely UPL news with appropriate permissions and attribution.
4. Give users ways to follow clubs and receive relevant updates.
5. Establish a reliable data pipeline and an editorial/admin workflow.
6. Build a product that can be monetized sustainably through sponsorships, advertising, subscriptions and business services, without compromising core information.
7. Ship web, Android and iOS clients using shared backend services and reusable code.

## 5. Non-goals for the initial release
- Fantasy football.
- Betting, odds comparison or wagering.
- Live video streaming or redistribution of broadcast footage.
- Computer-vision player tracking or automated on-pitch tracking.
- Guaranteed real-time event coverage unless a licensed source supports it.
- Advanced heat maps, touch maps or passing networks until verified event/tracking data exists.
- Multi-league support beyond designing the schema to allow it.
- Public user-generated comments or chat in MVP.
- Selling tickets or merchandise without authorized commercial partnerships.

## 6. Target users
### Primary: UPL supporters
Want quick access to fixtures, scores, standings, club information and news, particularly on mobile devices and variable network connections.

### Secondary: Dedicated club supporters
Want to follow one or more clubs, see their upcoming matches, results, squad and related news.

### Secondary: Journalists and football content creators
Need reliable reference information, historical context and shareable statistics. Any commercial data product for this group is a later opportunity.

### Secondary: League/club administrators and editors
Need controlled tools to correct data, manage content and maintain trusted information.

### Internal: Platform administrator
Manages access, data sources, system configuration, sponsorship placements and operational monitoring.

## 7. Platforms and product principles
- Web: responsive, accessible, indexable public pages and shareable URLs.
- Android: native-feeling mobile navigation, notifications and share actions.
- iOS: native-feeling mobile navigation, notifications and share actions.
- Shared services: common API, data model, authentication rules and football calculations.
- Mobile-first: optimize for affordable devices, limited data bundles and slower connections.
- Trust-first: show data freshness/source context where useful; never invent missing statistics.
- Editorial integrity: distinguish confirmed facts, editorial opinion and model predictions.
- Graceful degradation: core pages should remain useful if optional statistics or third-party services fail.

## 8. MVP feature requirements
Priority definitions: **P0** required for first public release; **P1** important follow-up; **P2** later enhancement.

### 8.1 Competition and season
- P0: Show the current UPL season and competition details.
- P0: Support season selection where historical data is available.
- P0: Associate clubs, fixtures and standings with the correct season.
- P1: Archive previous seasons and compare season performance.

### 8.2 Fixtures and results
- P0: List upcoming fixtures by date and round/matchweek when available.
- P0: List completed results.
- P0: Show home club, away club, kickoff time, venue when verified, match status and score.
- P0: Filter by date, club and competition/season.
- P0: Display a clear empty state when no fixtures are scheduled.
- P0: Display data source/update time where relevant.
- P1: Calendar view and shareable fixture links.
- P1: Match reminders and push notifications.

### 8.3 League standings
- P0: Display position, club, played, won, drawn, lost, goals for, goals against, goal difference and points when the official competition rules/data support them.
- P0: Apply the official UPL tie-break rules for the selected season; do not assume rules without verification.
- P0: Indicate qualification/relegation zones only if officially applicable and correctly configured.
- P1: Show home/away tables and recent form.
- P1: Show standings movement over time when historical snapshots exist.

### 8.4 Match centre
- P0: Match overview with fixture details and final/current score.
- P0: Show verified goals, cards and substitutions if supplied or entered and approved.
- P0: Clearly label unavailable event/stat sections rather than showing fabricated values.
- P1: Match statistics such as possession, shots, shots on target and passing accuracy, only when reliable data exists.
- P1: Head-to-head history.
- P2: Live event timeline and live match centre, dependent on data rights and operational coverage.

### 8.5 Club profiles
- P0: Club name, badge/logo (licensed or otherwise authorized), home venue and basic profile.
- P0: Current-season fixtures, results and standings position.
- P0: Squad list when verified.
- P1: Club statistics, recent form and historical seasons.
- P1: Follow/favourite club action.

### 8.6 Player profiles
- P0: Player name, club, position and profile image only where data and image rights permit.
- P0: Display only verified profile fields.
- P1: Appearances, goals, assists, cards and minutes where available.
- P1: Player season selector and career history when supported.
- P2: Advanced player analytics and visualizations, dependent on data availability.

### 8.7 News and editorial content
- P0: News listing with headline, summary, author/source, date and image where permitted.
- P0: Article detail page.
- P0: Admin/editor workflow to create, edit, publish and unpublish content.
- P0: Record source attribution and media rights/permission information.
- P1: Club-specific news feeds, tags and search.
- P1: Newsletter or social sharing integrations.
- Do not scrape and republish third-party articles or images without permission. Linking and short factual summaries must still respect applicable terms and rights.

### 8.8 Search and discovery
- P1: Search clubs, players and published articles.
- P1: Recent searches and useful empty states.

### 8.9 User accounts and preferences
- P0: Optional account creation; public fixtures/results/standings should not require sign-in.
- P1: Sign in and sign out.
- P1: Save favourite clubs and notification preferences across devices.
- P1: Account deletion/request workflow and privacy controls.
- P2: Premium membership and paid features.

### 8.10 Notifications
- P1: Opt-in notifications for followed clubs, fixture reminders and match results.
- P1: Users can configure notification categories and disable them.
- Notifications must not be sent for unverified events or duplicate updates.

### 8.11 Admin and editorial console
- P0: Secure role-based admin access.
- P0: Manage seasons, clubs, players, fixtures, match results and news.
- P0: Correct imported records with an audit trail.
- P0: Mark records as draft, pending verification, verified or rejected where appropriate.
- P0: View data import failures and last successful synchronization.
- P1: Manage sponsors, placements and campaign dates.
- P1: Manage user reports and content takedowns.

## 9. Win probability and analytics
Win probability is a P1/P2 feature, not a launch dependency.
- Initial model: pre-match probabilities for home win, draw and away win using historical results, team strength, goals for/against and home advantage.
- Candidate methods: Elo rating and a Poisson score model.
- Show probabilities that sum to approximately 100%, a model timestamp and an explanatory note.
- Do not imply certainty or provide betting advice.
- Evaluate using out-of-sample historical matches, calibration and baseline comparisons.
- Do not release predictions until enough reliable historical data exists.
- Live win probability is out of scope until reliable live event data is licensed and available.

## 10. Monetization requirements
Monetization must be introduced without making essential league information inaccessible.
- P1: Direct sponsorship inventory: clearly labelled sponsor of matchday, league table, newsletter or editorial feature.
- P1: Display advertising after audience and usability validation; ads must not obscure core content.
- P2: Premium membership for demonstrably valuable advanced features and ad-free use.
- P2: B2B club/media dashboards, reports or branded services.
- P2: Affiliate/ticketing/merchandise referrals only with legitimate partner agreements.
- Admin must be able to manage sponsor name, creative, destination URL, placement, campaign dates and reporting metadata.
- Clearly label paid placements and sponsored editorial content.

## 11. User stories and acceptance criteria
### Fixtures
As a supporter, I can view upcoming UPL fixtures so I know when my club plays.
- A fixture shows the correct season, home/away club, kickoff time and status.
- Time is displayed in East Africa Time (Africa/Kampala) with an unambiguous date.
- A missing/unknown venue is not guessed.

### Standings
As a supporter, I can view the current table.
- Table values match verified source data.
- Sorting follows the official season rules.
- A test suite covers points, goal difference and tie-break handling.

### Club following
As a supporter, I can follow a club.
- The selection persists across sessions and signed-in devices.
- A user can unfollow at any time.
- No account is required to browse public information.

### News
As a reader, I can open a news article.
- Published articles have a headline, publication date and source/author attribution.
- Draft and unpublished articles are not publicly accessible.
- Images are used only with appropriate rights.

### Admin correction
As an authorized editor, I can correct a result.
- The change is validated, logged with actor and timestamp, and reflected through the API.
- Sensitive actions require appropriate role permissions.

## 12. Success metrics
Initial targets are hypotheses to validate, not guarantees:
- Data correctness: 99%+ of published fixture/result fields match the verified source during a defined audit sample.
- Reliability: 99.5% monthly service availability target after launch.
- Performance: key public pages render quickly on mid-range Android devices and constrained networks.
- Engagement: measure weekly active users, returning users, favourite-club usage and matchday sessions.
- Content: measure article reads, shares and return visits.
- Commercial: measure sponsor leads, signed campaigns, revenue per active user and paid conversion only after monetization begins.
- Quality: crash-free mobile sessions and support issue resolution time.

## 13. Analytics and instrumentation
Track privacy-conscious events such as:
- `view_fixture_list`, `view_match`, `view_standings`, `view_club`, `view_player`, `view_article`
- `follow_club`, `unfollow_club`
- `notification_opt_in`, `notification_opt_out`
- `search_submitted`
- `ad_impression` and `sponsor_click` where legally and technically appropriate

Do not collect sensitive personal information without a clear purpose and lawful basis. Publish a privacy notice and apply applicable Ugandan data protection requirements.

## 14. Risks and dependencies
1. UPL data coverage may be incomplete or unavailable from commercial APIs.
2. Commercial display rights for data, logos, photos and articles may require agreements.
3. Live data entry and verification may require matchday staff.
4. Third-party provider outages and rate limits can affect freshness.
5. A small audience may not support advertising revenue initially.
6. App store approval, payment-provider requirements and ongoing maintenance require time and budget.

Mitigations: validate data before committing, design provider-independent ingestion, maintain manual correction tools, cache public data, and launch with a modest, clearly scoped MVP.

## 15. Release definition
MVP is ready for public launch when:
- P0 requirements are implemented and tested.
- Fixture, result and standings data has been audited against an authoritative source.
- Admin corrections and audit logs work.
- Privacy policy, terms and data/asset permissions are reviewed.
- Web is deployed over HTTPS.
- Android and iOS builds pass device testing and store requirements.
- Monitoring, backups, error reporting and a support contact are in place.
- Known limitations are documented and visible to users where relevant.

## 16. Open decisions requiring owner approval
- Final product name, domain and brand identity.
- Authoritative data provider and UPL data partnership status.
- Which UPL seasons and exact statistics are available under license.
- Whether accounts are email/password, magic link, phone OTP or a combination.
- Whether the first mobile release includes push notifications.
- Advertising and payment providers available to a Uganda-registered business.
- Exact official tie-break rules for each season.
