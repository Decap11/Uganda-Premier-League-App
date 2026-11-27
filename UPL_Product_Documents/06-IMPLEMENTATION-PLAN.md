# Implementation Plan
## Uganda Premier League Digital Platform
**Version:** 1.0 | **Date:** 12 November 2026

## 1. Delivery strategy
Build a reliable web-first MVP and ship Android/iOS clients from the same platform foundation. Use a monorepo and shared packages, but allow platform-specific UI where needed.

Do not start feature coding until the six planning documents have been reviewed and approved. This plan is the build order; scope changes require an explicit decision and corresponding document updates.

## 2. Milestones
| Milestone | Indicative timing | Outcome |
|---|---|---|
| M0: Discovery and approval | Week 1 | Validated scope, data-source decision, approved docs |
| M1: Foundation | Weeks 2–3 | Monorepo, environments, database and CI |
| M2: Data and API | Weeks 3–5 | Verified core data and public API |
| M3: Web MVP | Weeks 5–8 | Responsive public web experience |
| M4: Mobile MVP | Weeks 7–10 | Android/iOS feature parity for core flows |
| M5: Admin and quality | Weeks 9–11 | Correction/editorial tools and QA |
| M6: Beta and launch | Weeks 12–16 | Tested production releases |

Timing is indicative for a solo developer; data agreements, app-store review and data operations can extend it.

## 3. Phase 0 — Discovery and product approval
Tasks:
1. Confirm product name/working name and intended audience.
2. Interview 15–25 UPL supporters and a small number of journalists/club representatives.
3. Inventory all required MVP screens and user stories.
4. Evaluate official and commercial data sources against actual UPL seasons and required fields.
5. Confirm licensing for data, crests, player photos, news and any other media.
6. Establish whether live updates are possible and what latency is contractually permitted.
7. Confirm MVP monetization experiments; do not build payment flows yet.
8. Approve PRD, TRD, App Flow, UI/UX Brief, Backend Schema and this plan.
Exit criteria:
- MVP scope signed off.
- Data source/collection strategy documented.
- Major rights blockers identified.
- Open technical decisions assigned owners and due dates.

## 4. Phase 1 — Repository and development foundation
Tasks:
1. Create GitHub repository.
2. Initialize pnpm/npm workspace and monorepo.
3. Create `apps/web`, `apps/mobile`, `server` and shared package directories.
4. Configure TypeScript, linting, formatting and path aliases.
5. Add environment variable examples; ensure secrets are excluded.
6. Configure local development instructions and README.
7. Add CI pipeline for lint, typecheck, tests and builds.
8. Create local/staging/production environment strategy.
9. Add basic logging and health endpoint.
Exit criteria:
- All apps and server start locally.
- CI passes on pull requests.
- No secrets committed.
- A new developer/agent can follow README to run the project.

## 5. Phase 2 — Database and authentication foundation
Tasks:
1. Create Supabase project(s) for development and staging.
2. Implement migrations for core tables: leagues, seasons, clubs, club_seasons, players, player_registrations, fixtures.
3. Add data source/provenance tables and verification fields.
4. Add news, media and user preference tables as needed for MVP.
5. Add foreign keys, unique constraints and indexes.
6. Configure RLS and test access boundaries.
7. Integrate Supabase Auth.
8. Implement profile creation and role lookup.
9. Create seed data for local development clearly labelled as test data.
Exit criteria:
- Migrations apply from an empty database.
- RLS tests prove users cannot access another user's private data.
- Public verified data can be read without signing in.
- Privileged roles cannot be self-assigned.

## 6. Phase 3 — Data ingestion and quality
Tasks:
1. Implement a provider adapter interface.
2. Implement the selected authorized provider or official/manual import path.
3. Normalize provider IDs and internal entities.
4. Import clubs, seasons and fixtures.
5. Add idempotency and duplicate detection.
6. Add import run logging, retries and failure alerts.
7. Implement conflict policy for verified manual corrections.
8. Build an admin review queue for incomplete/ambiguous records.
9. Compare a representative sample against authoritative records.
10. Document update frequency and known missing fields.
Exit criteria:
- No duplicate fixture imports in repeat-run tests.
- Required fixture fields are validated.
- Data source and last-sync metadata are recorded.
- Unverified data is not presented as confirmed.
- Data quality sample passes owner-defined threshold.

## 7. Phase 4 — Backend API
Tasks:
1. Define OpenAPI contract for public endpoints.
2. Implement seasons and standings endpoints.
3. Implement fixtures list/detail endpoints and filters.
4. Implement clubs list/detail/fixtures endpoints.
5. Implement players list/detail endpoints.
6. Implement news list/detail endpoints.
7. Implement authentication middleware and role checks.
8. Add pagination, validation, consistent errors and request IDs.
9. Add caching and invalidation for high-traffic public reads.
10. Add unit and integration tests.
Exit criteria:
- API contract is documented.
- Core endpoints return verified data only.
- Auth/role tests pass.
- Error and empty responses are consistent.

## 8. Phase 5 — Shared client packages and design system
Tasks:
1. Create shared domain types.
2. Create typed API client.
3. Create shared validation schemas.
4. Implement shared football calculations only where deterministic and appropriate.
5. Define design tokens for colour, typography, spacing and status.
6. Build web and mobile component primitives separately where platform behaviour differs.
7. Add API error, loading, empty and offline states.
Exit criteria:
- Web and mobile consume the same API contract.
- No duplicated competing definitions of core entities.
- Shared calculations have unit tests.

## 9. Phase 6 — Web MVP
Build in this order:
1. App shell, header and responsive navigation.
2. Home page with latest fixtures and news.
3. Fixtures and results with filters.
4. Standings with correct season rules.
5. Match centre overview.
6. Club list and club profile.
7. Player list/profile where verified data exists.
8. News listing and article detail.
9. Search.
10. Optional sign-in, favourites and settings if included in MVP release scope.
11. SEO metadata, canonical URLs, sitemap and social sharing metadata.
12. Analytics and consent controls where required.
Exit criteria:
- All P0 web user stories pass.
- Public pages are responsive and keyboard accessible.
- Search engines can discover public content.
- No secrets are exposed in client bundle.

## 10. Phase 7 — Mobile MVP (Android and iOS)
Build in this order:
1. Expo project, navigation and app shell.
2. API client and environment configuration.
3. Home screen.
4. Fixtures/results.
5. Standings.
6. Match centre.
7. Club profiles.
8. Player profiles.
9. News and article detail.
10. Search.
11. Authentication and cross-device favourites if in scope.
12. Notification registration/preferences if in scope.
13. Deep links and share sheet.
14. Offline/stale cache behaviour for selected public data.
15. App icons, splash screen, permissions and store metadata.
Exit criteria:
- Core P0 flows work on supported Android and iOS devices.
- Platform back navigation and safe areas work.
- No privileged secrets are bundled.
- App handles network loss and API errors gracefully.

## 11. Phase 8 — Admin and editorial tools
Tasks:
1. Protected admin shell and role checks.
2. Dashboard with data freshness and import status.
3. Club/player/season management.
4. Fixture/result correction forms.
5. Event/statistics editing only for supported fields.
6. News draft, preview, publish and unpublish.
7. Asset rights metadata and upload restrictions.
8. Audit log viewer.
9. Sponsor campaign management only if launch sponsor is secured.
Exit criteria:
- Only authorized roles can access admin functions.
- Corrections are audited.
- Draft content is not publicly exposed.
- Import failures can be identified and resolved.

## 12. Phase 9 — Testing and beta
Testing checklist:
- Unit tests for standings, form, time-zone display and validation.
- Integration tests for API, database, authentication and imports.
- End-to-end tests for major fan and admin journeys.
- Data audit against authoritative UPL records.
- Android tests on a modest device and current supported OS versions.
- iOS tests on simulator and real device where available.
- Web tests across major browsers and viewport sizes.
- Accessibility checks and screen-reader spot checks.
- Slow-network and offline tests.
- Security checks for RLS, IDOR, role escalation, uploads and rate limits.
- Backup restore rehearsal.
- Load test expected matchday traffic.
Beta:
1. Recruit 30–50 supporters across different clubs.
2. Observe use during real matchdays.
3. Collect issues and prioritize by severity.
4. Fix data and usability defects before adding new features.
Exit criteria:
- No unresolved critical security/data integrity defects.
- P0 acceptance criteria pass.
- Data correction workflow has been rehearsed.
- Support and incident process exists.

## 13. Phase 10 — Production launch
Tasks:
1. Provision production services and domain.
2. Configure HTTPS, secrets, backups and monitoring.
3. Run production database migrations.
4. Run initial verified data import and audit.
5. Publish privacy policy, terms and support contact.
6. Confirm data and media rights.
7. Deploy web application.
8. Build signed Android and iOS applications.
9. Complete Google Play and Apple App Store listings and review submissions.
10. Run smoke tests on production.
11. Announce launch through club communities, creators and social channels.
12. Monitor crashes, API errors, data freshness and user feedback.
Exit criteria:
- Production web is reachable and secure.
- Mobile store releases are approved and available.
- Monitoring and backup restore path are operational.
- Support contact and correction process are published.

## 14. Post-launch roadmap
### Release 1.1
- Favourite-club improvements.
- Push notifications and match reminders.
- Better search and historical season pages.
- Editorial tags and club-specific feeds.

### Release 1.2
- Match statistics and player season rankings where data is reliable.
- Head-to-head and form comparisons.
- First sponsor placements and reporting.

### Release 1.3
- Pre-match win probability after model evaluation.
- Premium analytics experiment.
- Club/media dashboards pilot.

### Later
- Live match centre subject to data rights and staffing.
- Advanced player analytics and heat maps subject to event/tracking data.
- Additional Ugandan competitions.
- Subscription and payment integration after commercial validation.

## 15. AI coding-agent operating rules
The coding agent must:
1. Read all six documents before making implementation changes.
2. Treat the PRD as product scope, TRD as technical constraints, App Flow as behaviour, UI/UX Brief as design direction, Backend Schema as data contract and this plan as build order.
3. Never invent data-provider capabilities, API keys, licenses, club facts or player statistics.
4. Ask for a decision when a critical open item is unresolved; do not silently choose a paid vendor or legal assumption.
5. Implement one milestone at a time and report changed files, tests and remaining risks.
6. Run lint, typecheck, tests and build before declaring a task complete.
7. Update relevant docs when an approved decision changes.
8. Avoid broad rewrites unrelated to the current milestone.
9. Keep secrets out of source control and client bundles.
10. Use migrations for schema changes and preserve existing data.
11. Do not mark a feature complete unless its acceptance criteria and tests pass.
12. Prefer small, reviewable commits.

## 16. Definition of done for every feature
- Requirement and user journey are documented.
- UI includes loading, success, empty and error states.
- API validation and authorization are implemented.
- Database migration and constraints are included if needed.
- Tests cover normal, edge and failure cases.
- Accessibility and responsive behaviour are checked.
- Logging/analytics are privacy appropriate.
- Documentation is updated.
- Feature is reviewed and accepted by product owner.
