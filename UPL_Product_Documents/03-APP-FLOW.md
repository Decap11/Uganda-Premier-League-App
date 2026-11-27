# Application Flow and Navigation Specification
## Uganda Premier League Digital Platform
**Version:** 1.0 | **Date:** 12 November 2026

## 1. Navigation principles
- Public football information is accessible without registration.
- Keep primary navigation predictable across platforms.
- Web uses a top navigation/header and responsive page layouts.
- Mobile uses a bottom tab bar for the most frequent destinations and stack navigation for details.
- Preserve the user's selected season and relevant filters when navigating back.
- Deep links should open a specific club, player, fixture or article.
- Admin workflows are separate from public fan navigation and require authentication/authorization.

## 2. Main information architecture
### Public sections
1. Home
2. Fixtures
3. Standings
4. News
5. Search
6. Club detail
7. Player detail
8. Match centre
9. Article detail
10. Account/preferences (optional sign-in)

### Mobile bottom navigation
- Home
- Matches
- Table
- News
- More

“More” contains search, clubs, favourite clubs, settings and account. A direct Clubs tab may replace More if usability testing shows it is more useful.

### Web navigation
- Header: brand, Home, Matches, Table, Clubs, News, Search, Account.
- Responsive mobile web menu collapses to a compact menu.
- Public content pages have shareable URLs and meaningful page titles.

### Admin navigation
- Overview
- Data imports
- Seasons and clubs
- Players and squads
- Fixtures and results
- Match events/statistics
- News/content
- Sponsors/placements
- Users and roles
- Audit log
- Settings

## 3. First-time user journey
1. User opens website or installs/opens mobile app.
2. Home page loads current season and latest available fixtures/news.
3. User can browse immediately; no forced registration wall.
4. User may select a favourite club.
5. If not signed in, the app can store a local preference and explain that sign-in enables sync across devices.
6. User chooses sign in/create account if they want cross-device favourites or notifications.
7. User verifies account using the configured authentication method.
8. User selects notification preferences and grants device permission only after an explanatory prompt.
9. User returns to the relevant club or home screen.

## 4. Core user flows

### 4.1 Browse fixtures
1. Tap/click Matches.
2. Default view shows upcoming fixtures for selected/current season.
3. User selects date, club or status filter.
4. Fixture cards update.
5. Select a fixture.
6. Match centre opens.
7. Back returns to the same filter and scroll position where practical.

### 4.2 View a result
1. Open Matches.
2. Select Results or Completed filter.
3. Choose a match.
4. Match centre shows score, date, venue (if verified), match status and available approved events.
5. If detailed statistics are unavailable, show a clear “Statistics unavailable” message rather than empty or fabricated values.

### 4.3 View standings
1. Tap/click Table.
2. Current season table appears.
3. User changes season if available.
4. Selecting a club row opens its club profile.
5. Table is sorted using configured official tie-break rules for that season.
6. Show last-updated timestamp/source note when appropriate.

### 4.4 View club profile
1. User selects a club from standings, search or Clubs.
2. Club profile opens with overview, current position, recent results and upcoming fixtures.
3. User selects Fixtures/Results, Squad or Statistics section.
4. User selects a player to open the player profile.
5. User taps Follow.
6. If signed in, persist preference on account; otherwise save locally and offer sign-in for sync.
7. User can unfollow from the same control or preferences page.

### 4.5 View player profile
1. User selects player from club squad, search or leaderboards.
2. Player profile shows verified identity, position, club and season statistics where available.
3. User changes season if historical records exist.
4. User can navigate to the player's current club.
5. Missing profile fields are omitted or clearly marked unavailable; do not infer biographical information.

### 4.6 Read news
1. User opens News.
2. News list shows published articles only, ordered by publication time.
3. User selects an article.
4. Article detail displays headline, image if authorized, author/source, date and article body.
5. User can share the article using platform share capability.
6. Related articles may be shown if editorially tagged.

### 4.7 Search
1. User opens Search.
2. User enters a club, player or article query.
3. Results are grouped by type.
4. Selecting a result opens its detail page.
5. No-results state suggests checking spelling or browsing clubs/news.

### 4.8 Sign in / register
1. User selects Account or a feature that requires an account.
2. Choose sign in or create account.
3. Enter the configured identifier and credential or use an approved sign-in method.
4. Client submits to authentication provider.
5. On success, retrieve profile and preferences.
6. On failure, show a useful non-sensitive error and retry option.
7. Password reset/account recovery is available if password authentication is enabled.
8. Sign out clears local session and protected cached data.

### 4.9 Notification opt-in
1. User follows a club or enables match alerts.
2. Explain what notifications will be sent.
3. User enables desired categories.
4. Ask operating-system permission at a contextually appropriate moment.
5. If permission denied, preserve in-app preferences and provide instructions to enable later.
6. User can disable categories or all notifications in settings.

## 5. Match centre screen states
- Scheduled: kickoff date/time, teams, venue if verified, preview information if available.
- Live: score/status and verified events; live state only if source supports it.
- Half-time: current score and verified first-half events.
- Full-time: final score and match summary.
- Postponed/cancelled/abandoned: show exact verified status and any official rescheduling details.
- Delayed data: show last update and stale-data indicator.
- No event feed: show score and fixture details without implying events are complete.

## 6. Admin workflows

### 6.1 Admin sign-in
1. Admin opens protected admin URL/app.
2. Authentication is checked.
3. Server verifies role.
4. Unauthorized users see access denied; no admin data is returned.
5. Successful users land on dashboard.

### 6.2 Import and review data
1. Data operator selects source and season or runs scheduled import.
2. Worker creates an import run record.
3. Imported records are normalized and validated.
4. Clean records are inserted/updated according to conflict policy.
5. Exceptions appear in review queue.
6. Operator reviews source and proposed changes.
7. Authorized operator approves/rejects/corrects.
8. Audit log records action and actor.
9. Public API serves approved records.

### 6.3 Correct a fixture/result
1. Editor searches fixture by season/date/clubs.
2. Opens edit form.
3. Changes permitted fields and enters correction reason/source.
4. Server validates permissions and values.
5. Save creates audit record and updates canonical record.
6. Cache is invalidated.
7. Public clients display corrected data and updated timestamp.

### 6.4 Publish news
1. Editor creates draft.
2. Adds headline, slug, summary, body, author/source, tags and image rights details.
3. Preview article.
4. Publish now or schedule if scheduling is implemented.
5. Public API returns published content only.
6. Editor may unpublish/correct article; changes are audited.

### 6.5 Manage sponsor campaign
1. Admin creates sponsor record.
2. Defines placement, creative, destination, start/end dates and campaign label.
3. Preview and approve.
4. Placement appears only during active campaign dates.
5. Track aggregate impressions/clicks without exposing personal user data.

## 7. Screen inventory
| Screen | Web route | Mobile route (illustrative) |
|---|---|---|
| Home | `/` | `/(tabs)/home` |
| Fixtures | `/matches` | `/(tabs)/matches` |
| Standings | `/table` | `/(tabs)/table` |
| News | `/news` | `/(tabs)/news` |
| Club list | `/clubs` | `/clubs` |
| Club detail | `/clubs/:slug` | `/clubs/:clubId` |
| Player detail | `/players/:id` | `/players/:playerId` |
| Match centre | `/matches/:id` | `/matches/:fixtureId` |
| Article | `/news/:slug` | `/news/:slug` |
| Search | `/search` | `/search` |
| Settings | `/account/settings` | `/settings` |
| Admin | `/admin/*` | Admin web preferred |

Mobile route names are examples; final route conventions should be aligned with Expo Router implementation.

## 8. Deep links and sharing
- Public web URLs should be canonical and stable.
- Mobile app should support verified deep links to match, club, player and article pages.
- If app is not installed, link should open the web page.
- Share action uses native share sheet on mobile and copy/share link on web.
- Do not expose draft/admin URLs through public share controls.

## 9. Global interaction states
Every data-driven screen must define:
- Loading/skeleton state.
- Successful populated state.
- Empty state.
- Error state with retry where appropriate.
- Offline/stale cached state on mobile where supported.
- Permission-denied state for protected functions.
- Not-found state for invalid/deleted IDs.

## 10. Accessibility and usability
- All controls have accessible names and focus states.
- Keyboard navigation works on web.
- Support dynamic text sizing where practical on mobile.
- Maintain readable contrast and touch targets.
- Do not rely on colour alone to communicate match status or table zones.
