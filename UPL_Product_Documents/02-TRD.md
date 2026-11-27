# Technical Requirements Document (TRD)
## Uganda Premier League Digital Platform
**Status:** Proposed architecture; decisions requiring validation are marked **TBD**  
**Version:** 1.0  
**Date:** 12 November 2026

## 1. Technical objectives
- Deliver web, Android and iOS clients backed by one platform API and database.
- Reuse domain logic, types, validation and API client code.
- Keep data-provider integrations replaceable.
- Protect secrets and administrative operations.
- Support reliable data imports, manual corrections and traceability.
- Start with a modular monolith rather than premature microservices.

## 2. Proposed technology decisions
| Area | Proposed technology | Reason / notes |
|---|---|---|
| Web client | React + Vite + TypeScript | Strong fit for content-rich responsive web app |
| Mobile clients | React Native + Expo + TypeScript | Shared Android/iOS code and managed native build workflow |
| Navigation | React Router (web); Expo Router (mobile) | Platform-appropriate routing |
| Styling | CSS Modules or Tailwind-compatible web styling; NativeWind or StyleSheet on mobile | Keep design tokens consistent; avoid forcing identical UI primitives |
| Server | Node.js LTS + Express + TypeScript | Aligns with developer's MERN experience |
| API style | REST, versioned under `/api/v1` | Simple and cacheable; document with OpenAPI |
| Database | PostgreSQL via Supabase | Relational data fits competitions, seasons, clubs, fixtures and events |
| Authentication | Supabase Auth initially | Avoid building password storage and token lifecycle from scratch |
| Authorization | Server-side role and resource checks | Never trust client-supplied roles |
| ORM/query layer | Prisma or Drizzle (choose one before implementation) | Migrations and typed access; do not mix ORMs |
| Validation | Zod shared schemas | Validate requests and imported records |
| Background jobs | Separate Node worker + scheduler (e.g. node-cron initially) | Sync imports outside request lifecycle |
| Cache/rate limiting | Redis-compatible service if justified; database/cache headers initially | Add only when measured need exists |
| File storage | Supabase Storage or equivalent | Club assets, approved player images and editorial media |
| Push notifications | Expo Notifications with APNs/FCM configuration | Requires user opt-in and platform credentials |
| Testing | Vitest, React Testing Library, Playwright; mobile device testing | Unit, integration and end-to-end coverage |
| Monitoring | Structured logs, error tracking and uptime checks | Select providers after budget/privacy review |
| Hosting | Managed web hosting + managed Node host + Supabase | Keep deployment simple; evaluate region, latency and pricing |
| Repository | GitHub monorepo with workspaces | Shared packages and coordinated releases |

These are proposals, not proof that a vendor supports the required UPL data or Ugandan payment flows. Confirm pricing, availability, data rights and service regions before committing.

## 3. Monorepo structure
```text
upl-platform/
  apps/
    web/                 # React + Vite
    mobile/              # React Native + Expo
    admin/               # Optional separate admin web app; can begin as protected web routes
  packages/
    api-client/          # Typed REST client
    types/               # Shared domain types
    validation/          # Zod schemas
    football-logic/      # Standings/form/probability calculations
    design-tokens/       # Colours, spacing, typography tokens
  server/
    src/
      config/
      middleware/
      modules/
        auth/
        competitions/
        seasons/
        clubs/
        players/
        fixtures/
        matches/
        statistics/
        news/
        favourites/
        notifications/
        sponsors/
        admin/
      integrations/
        football-data/
      jobs/
      observability/
    tests/
  docs/
  package.json
  pnpm-workspace.yaml
```

Use `pnpm` workspaces or npm workspaces; choose one and document it. Do not create separate copies of the same business logic in each client.

## 4. Architecture and data flow
1. External provider, authorized official feed or approved editor supplies source data.
2. Ingestion worker fetches/imports data using server-only credentials.
3. Raw response or import metadata is retained where contract and storage policy permit.
4. Normalization maps provider identifiers into internal canonical records.
5. Validation checks required fields, duplicates, season consistency and impossible values.
6. Records are inserted/updated with source, import timestamp and verification status.
7. Authorized editor reviews exceptions and corrects records.
8. REST API exposes approved records to web/mobile clients.
9. Clients cache appropriate public responses and display freshness where useful.

The frontend must never call a paid football data provider directly with a secret key.

## 5. API conventions
- Base path: `/api/v1`.
- JSON request/response bodies.
- ISO 8601 timestamps stored in UTC; display match times in `Africa/Kampala` unless user explicitly selects another timezone.
- Use stable internal UUIDs; keep external provider IDs in integration mapping fields/tables.
- Pagination: cursor-based for long feeds; page/limit acceptable for small admin lists.
- Consistent error shape: `code`, `message`, optional `details`, `requestId`.
- Validate all inputs and enforce authorization server-side.
- Use OpenAPI as the API contract.
- Public GET endpoints should support appropriate cache headers/ETags.
- Use idempotency for import jobs and payment/webhook operations where applicable.

### Initial endpoint inventory
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/seasons` | List available seasons |
| GET | `/api/v1/seasons/:seasonId/standings` | Season standings |
| GET | `/api/v1/fixtures` | Filter fixtures by season/date/club/status |
| GET | `/api/v1/fixtures/:fixtureId` | Match centre |
| GET | `/api/v1/clubs` | List/search clubs |
| GET | `/api/v1/clubs/:clubId` | Club profile |
| GET | `/api/v1/clubs/:clubId/fixtures` | Club fixtures/results |
| GET | `/api/v1/players` | Search/list players |
| GET | `/api/v1/players/:playerId` | Player profile |
| GET | `/api/v1/news` | Published articles |
| GET | `/api/v1/news/:slug` | Article detail |
| GET | `/api/v1/me` | Current authenticated user |
| GET/POST/DELETE | `/api/v1/me/favourites/clubs` | Manage followed clubs |
| GET/PATCH | `/api/v1/me/notification-preferences` | Notification preferences |
| POST | `/api/v1/admin/imports/:source` | Trigger authorized import |
| CRUD | `/api/v1/admin/...` | Protected administration |

## 6. External integrations and data-source policy
Candidate sources to evaluate:
- Official UPL/FUFA publications and direct agreements.
- Commercial football data APIs (candidate evaluation only; not selected until UPL field coverage and commercial rights are confirmed).
- Authorized manual match reporting and editorial entry.

For each provider, record:
- UPL coverage by season and competition.
- Fixture/result accuracy and update frequency.
- Live event availability and delay.
- Player/squad/statistics fields.
- Historical data depth.
- API limits, uptime and support.
- Contractual rights to store, display, cache, derive and commercially monetize data.
- Attribution requirements, termination/export terms and cost.

Do not scrape, bypass access controls or assume public visibility grants redistribution rights.

## 7. Authentication and authorization
- Public browsing of fixtures, results, standings, clubs, players and published news does not require an account.
- Supabase Auth is the proposed identity provider.
- Clients use supported SDK/session handling; server validates access tokens and obtains trusted user identity.
- Roles: `user`, `editor`, `data_operator`, `admin`, `super_admin`.
- Role assignment is restricted to trusted server-side admin workflows.
- Admin endpoints require explicit role checks and audit logging.
- Row Level Security (RLS) is enabled for user-owned data where Supabase client access is used.
- Prefer server API access for privileged and sensitive writes.
- Password reset, email verification and account deletion flows must be implemented and tested.
- Social login/phone OTP are optional future choices, not MVP assumptions.

## 8. Security requirements
- HTTPS everywhere in production.
- Secrets only in environment/secret manager; never commit `.env`.
- Validate and sanitize input; use parameterized database access.
- Rate-limit authentication, search and administrative endpoints.
- CORS allowlist per environment.
- Secure cookies where cookie-based web sessions are used; protect against CSRF as applicable.
- Prevent IDOR by checking ownership/permissions for every protected record.
- Audit admin actions and data corrections.
- Restrict upload type, size and access; scan uploads where feasible.
- Backups and tested restore procedure.
- Dependency scanning and regular updates.
- No sensitive personal information in logs.
- Privacy policy, retention schedule and applicable Uganda data protection compliance review.

## 9. Performance and reliability requirements
Initial targets:
- Public API p95 response under 500 ms for cached/simple reads under expected MVP load (measure and revise).
- Avoid N+1 queries; index common filters.
- Cache public standings, fixture lists and club profiles with invalidation on approved data changes.
- Mobile app should show cached recent public content where practical and indicate stale data.
- Background jobs must retry safely and alert on repeated failure.
- API and worker health checks.
- Monthly uptime target 99.5% after stabilization.
- Design for low bandwidth: compressed images, pagination, minimal payloads and sensible caching.

## 10. Data ingestion and synchronization
- Each provider has an adapter that maps provider-specific data into canonical internal records.
- Imports must be idempotent.
- Store `source`, `source_record_id`, `last_synced_at`, `verification_status` and provenance metadata.
- Never overwrite a verified manual correction with unreviewed provider data without a defined conflict policy.
- Keep import run logs, counts, errors and duration.
- Support replay/reconciliation where provider terms permit.
- Schedule frequency based on contract, rate limits and actual data update cadence.
- Live polling is not included until licensed coverage and product need are confirmed.

## 11. Notifications
- Obtain explicit opt-in.
- Store device push tokens securely and associate them with user/device.
- Respect user category preferences and quiet settings if introduced.
- Deduplicate events and notification jobs.
- Remove invalid tokens based on provider responses.
- Do not send unverified goal/result alerts.

## 12. Analytics and advertising
- Use privacy-conscious product analytics.
- Consent and cookie controls where required.
- Sponsored content and ads must be clearly labelled.
- Do not expose personal user data to sponsors.
- Ad/analytics vendors must be reviewed for privacy, data location and contractual terms.

## 13. Environments and deployment
Environments: local, staging and production.
- Separate database projects/credentials for staging and production.
- CI checks: lint, typecheck, tests, build and migration validation.
- Migrations are version-controlled and reviewed.
- Deploy backend and worker independently if needed.
- Mobile builds use environment-specific API base URLs and signing credentials.
- Keep secrets out of mobile bundles; mobile apps contain only public configuration.
- Rollback procedure for backend and web; mobile rollback may require a store release, so use backward-compatible APIs.

## 14. Testing strategy
- Unit: standings calculations, form, date/time handling, validation and prediction math.
- Integration: database repositories, API routes, auth and role checks, ingestion adapters.
- Contract: API response schemas shared with clients.
- End-to-end: browse fixtures, view match, follow club, sign in/out, editor correction.
- Cross-platform: current supported Android/iOS devices and major browsers.
- Accessibility: keyboard navigation, contrast, labels and screen-reader semantics.
- Data QA: compare sample records with authoritative verified sources.

## 15. Technical decisions still requiring approval
1. Final ORM: Prisma or Drizzle.
2. Exact data provider and license.
3. Hosting provider and region.
4. Image/media storage provider.
5. Analytics and error-monitoring vendors.
6. Payment provider for Uganda and supported recurring billing.
7. Whether admin is a separate app or protected section of web.
8. Whether public account authentication is needed in MVP or introduced in P1.
