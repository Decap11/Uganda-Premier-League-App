const state = {
  page: "dashboard",
  careerPlayerId: null,
  submissionTab: "onboarding",
  submissionClubId: "new",
  selectedFixtureId: "",
  seasons: [
    { id: "s1", name: "2025/26 Season", dates: "Aug 2025 – May 2026", status: "Active" },
    { id: "s2", name: "2024/25 Season", dates: "Aug 2024 – May 2025", status: "Completed" }
  ],
  clubs: [
    { id: "c1", name: "Club A", shortName: "CLA", ground: "Home ground pending", status: "Active" },
    { id: "c2", name: "Club B", shortName: "CLB", ground: "Home ground pending", status: "Active" },
    { id: "c3", name: "Club C", shortName: "CLC", ground: "Home ground pending", status: "Active" },
    { id: "c4", name: "Club D", shortName: "CLD", ground: "Home ground pending", status: "Pending review" }
  ],
  players: [
    {
      id: "p1",
      name: "Sample Player 01",
      position: "Forward",
      nationality: "Uganda",
      currentClubId: "c1",
      career: [{ clubId: "c1", from: "2024-08-01", to: "", type: "Registered", note: "Demo registration record" }]
    },
    {
      id: "p2",
      name: "Sample Player 02",
      position: "Midfielder",
      nationality: "Uganda",
      currentClubId: "c2",
      career: [{ clubId: "c2", from: "2025-01-15", to: "", type: "Registered", note: "Demo registration record" }]
    },
    {
      id: "p3",
      name: "Sample Player 03",
      position: "Goalkeeper",
      nationality: "Uganda",
      currentClubId: "c3",
      career: [
        { clubId: "c1", from: "2022-08-01", to: "2024-06-30", type: "Previous club", note: "Illustrative history" },
        { clubId: "c3", from: "2024-07-01", to: "", type: "Registered", note: "Demo registration record" }
      ]
    }
  ],
  fixtures: [
    { id: "f1", date: "2025-12-06T16:00", homeId: "c1", awayId: "c2", venue: "Venue to be confirmed", status: "Scheduled" },
    { id: "f2", date: "2025-12-07T15:00", homeId: "c3", awayId: "c4", venue: "Venue to be confirmed", status: "Pending review" }
  ],
  articles: [
    { id: "n1", headline: "Sample league update", author: "Editorial team", date: "2025-11-18", status: "Draft" },
    { id: "n2", headline: "Season preview placeholder", author: "Editorial team", date: "2025-11-12", status: "Pending review" }
  ],
  reviews: [
    { id: "r1", type: "Fixture", title: "Club C vs Club D", detail: "Venue confirmation required", status: "Pending review" },
    { id: "r2", type: "Club", title: "Club D registration", detail: "Club details need verification", status: "Pending review" },
    { id: "r3", type: "Player", title: "Sample Player 03", detail: "Career registration record", status: "Pending review" }
  ],
  submissions: [],
  matchSquads: [],
  liveEvents: []
};

const pageTitles = {
  dashboard: "Overview",
  seasons: "Seasons",
  clubs: "Clubs & teams",
  players: "Players & careers",
  fixtures: "Fixtures & results",
  news: "News & media",
  submissions: "Club submissions",
  review: "Data review",
  users: "Users & roles",
  settings: "Settings"
};
const pageDescriptions = {
  dashboard: "A clear view of league records, editorial work, and items waiting for review.",
  seasons: "Set up competition seasons and keep their status and dates current.",
  clubs: "Register clubs and maintain the details linked to each competition season.",
  players: "Manage player profiles, registrations, and verified club-career history.",
  fixtures: "Schedule fixtures and manage results with a reviewable status.",
  news: "Prepare editorial content and track its publication status.",
  submissions: "Review first-time club registrations, matchday and live-event data, and club news awaiting approval.",
  review: "Verify incoming and edited records before they appear in the fan app.",
  users: "Review administrator access and the roles assigned to each account.",
  settings: "Manage data operations and the rules that keep published information trusted."
};

const content = document.querySelector("#main-content");
const modal = document.querySelector("#entry-modal");
const form = document.querySelector("#entry-form");
const formFields = document.querySelector("#form-fields");
const toast = document.querySelector("#toast");
let toastTimer;
let currentFormType = "";
let currentFormPlayerId = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getClub(clubId) {
  return state.clubs.find((club) => club.id === clubId);
}

function clubName(clubId) {
  if (clubId === "new") return "New club registration";
  return getClub(clubId)?.name ?? "Club not set";
}

function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat("en-UG", options).format(date);
}

function statusClass(status) {
  return `status-${String(status).toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`;
}

function statusBadge(status) {
  return `<span class="status ${statusClass(status)}">${escapeHtml(status)}</span>`;
}

function pageHeading(title, description, buttonLabel = "", action = "") {
  const actionMarkup = buttonLabel
    ? `<div class="page-heading-actions"><button class="button button-primary" type="button" data-action="${escapeHtml(action)}"><span aria-hidden="true">＋</span>${escapeHtml(buttonLabel)}</button></div>`
    : "";
  return `<div class="page-heading">
    <div><p class="eyebrow">UPL DIGITAL · ADMIN</p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>
    ${actionMarkup}
  </div>`;
}

function cardHeading(title, subtitle, actionText = "", action = "") {
  return `<div class="card-header"><div><h2 class="card-title">${escapeHtml(title)}</h2>${subtitle ? `<p class="card-subtitle">${escapeHtml(subtitle)}</p>` : ""}</div>${actionText ? `<button class="card-link" type="button" data-action="${escapeHtml(action)}">${escapeHtml(actionText)} →</button>` : ""}</div>`;
}

function metricCard(label, value, note, icon) {
  return `<article class="metric-card"><div class="metric-top"><span>${escapeHtml(label)}</span><span class="metric-icon" aria-hidden="true">${icon}</span></div><p class="metric-value">${escapeHtml(value)}</p><span class="metric-note">${note}</span></article>`;
}

function tableCard(title, subtitle, headers, rows, actionText = "", action = "") {
  const header = `<thead><tr>${headers.map((item) => `<th scope="col">${escapeHtml(item)}</th>`).join("")}</tr></thead>`;
  const body = rows.length
    ? `<tbody>${rows.join("")}</tbody>`
    : `<tbody><tr><td colspan="${headers.length}"><div class="empty-state"><strong>Nothing to show yet</strong>Records will appear here when they are added.</div></td></tr></tbody>`;
  return `<section class="card">${cardHeading(title, subtitle, actionText, action)}<div class="table-wrap"><table class="data-table">${header}${body}</table></div></section>`;
}

function renderDashboard() {
  const activeSeason = state.seasons.find((season) => season.status === "Active");
  const pendingCount = state.reviews.filter((record) => record.status === "Pending review").length;
  const activityItems = [
    ["▦", "Fixtures awaiting venue confirmation", `${state.fixtures.filter((fixture) => fixture.status === "Pending review").length} records need a review`, "Pending review"],
    ["♙", "Player registration records", `${state.players.length} demo player profiles`, "Sample data"],
    ["▤", "Editorial drafts", `${state.articles.filter((article) => article.status === "Draft").length} draft articles`, "Draft"]
  ];
  const activity = activityItems.map(([icon, title, detail, status]) => `<div class="activity-item"><span class="activity-mark" aria-hidden="true">${icon}</span><div class="activity-copy"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small></div>${statusBadge(status)}</div>`).join("");
  const reviewRows = state.reviews.filter((record) => record.status === "Pending review").slice(0, 4).map((record) =>
    `<tr><td><span class="cell-primary">${escapeHtml(record.title)}</span><span class="cell-secondary">${escapeHtml(record.type)}</span></td><td>${escapeHtml(record.detail)}</td><td>${statusBadge(record.status)}</td><td><button class="button button-small" type="button" data-action="review">Review</button></td></tr>`
  );
  content.innerHTML = `${pageHeading("Welcome to the workspace", `${activeSeason?.name ?? "No active season"} · ${pageDescriptions.dashboard}`)}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span><strong>Demo workspace.</strong> Sample records are illustrative and stored only in this page session. This interface is not connected to a database or access-control service.</span></div>
    <section class="metric-grid" aria-label="Administration summary">
      ${metricCard("Competition seasons", state.seasons.length, `<strong>${activeSeason ? "1 active" : "No active season"}</strong>`, "◷")}
      ${metricCard("Registered clubs", state.clubs.length, `${state.clubs.filter((club) => club.status === "Active").length} active in this demo`, "♧")}
      ${metricCard("Player profiles", state.players.length, "Career records available", "♙")}
      ${metricCard("Needs review", pendingCount, `<strong>${pendingCount ? "Requires attention" : "All clear"}</strong>`, "✓")}
    </section>
    <div class="overview-grid">
      <section class="card">${cardHeading("Review queue", "Verify data before it is published", "View all", "review")}
        <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">RECORD</th><th scope="col">DETAIL</th><th scope="col">STATUS</th><th scope="col">ACTION</th></tr></thead>
          ${reviewRows.length ? `<tbody>${reviewRows.join("")}</tbody>` : `<tbody><tr><td colspan="4"><div class="empty-state"><strong>No pending reviews</strong>New records will appear here.</div></td></tr></tbody>`}
        </table></div>
      </section>
      <section class="card">${cardHeading("Recent activity", "A summary of sample workspace records")}
        <div class="activity-list">${activity}</div>
      </section>
    </div>
    <section class="quick-actions" aria-label="Quick actions">
      <button class="quick-action" type="button" data-action="add-season"><span class="quick-action-icon">◷</span><span><strong>Create season</strong><small>Set competition dates</small></span></button>
      <button class="quick-action" type="button" data-action="add-club"><span class="quick-action-icon">♧</span><span><strong>Register a club</strong><small>Add team details</small></span></button>
      <button class="quick-action" type="button" data-action="add-player"><span class="quick-action-icon">♙</span><span><strong>Add a player</strong><small>Start a career record</small></span></button>
      <button class="quick-action" type="button" data-action="add-fixture"><span class="quick-action-icon">▦</span><span><strong>Schedule a fixture</strong><small>Create a match record</small></span></button>
    </section>`;
}

function renderSeasons() {
  const rows = state.seasons.map((season) => `<tr data-search="${escapeHtml(`${season.name} ${season.status} ${season.dates}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(season.name)}</span><span class="cell-secondary">Season record</span></td>
    <td>${escapeHtml(season.dates)}</td><td>${statusBadge(season.status)}</td>
    <td><div class="table-actions"><button class="button button-small" type="button" data-action="toggle-season" data-id="${escapeHtml(season.id)}">${season.status === "Active" ? "Close season" : "Set active"}</button></div></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Seasons", pageDescriptions.seasons, "Create season", "add-season")}
    ${tableCard("Competition seasons", `${state.seasons.length} season records · Season changes should be reviewed before publication`, ["Season", "Dates", "Status", "Actions"], rows)}`;
}

function renderClubs() {
  const rows = state.clubs.map((club) => `<tr data-search="${escapeHtml(`${club.name} ${club.shortName} ${club.ground} ${club.status}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(club.name)}</span><span class="cell-secondary">Short name: ${escapeHtml(club.shortName)}</span></td>
    <td>${escapeHtml(club.ground)}</td><td>${statusBadge(club.status)}</td>
    <td><button class="button button-small" type="button" data-action="edit-club" data-id="${escapeHtml(club.id)}">Edit details</button></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Clubs & teams", pageDescriptions.clubs, "Register club", "add-club")}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Verify each club's official name, competition registration, home ground, and authorized badge before publishing profile details.</span></div>
    <section class="card">${cardHeading("Club registry", `${state.clubs.length} club records`)}
      <div class="toolbar"><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" data-table-search placeholder="Search clubs..." aria-label="Search clubs"></label>
        <button class="button button-small" type="button" data-action="add-club">＋ Register club</button></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">CLUB</th><th scope="col">HOME GROUND</th><th scope="col">STATUS</th><th scope="col">ACTIONS</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
    </section>`;
}

function renderPlayers() {
  const rows = state.players.map((player) => `<tr data-search="${escapeHtml(`${player.name} ${player.position} ${player.nationality} ${clubName(player.currentClubId)}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(player.name)}</span><span class="cell-secondary">${escapeHtml(player.nationality)} · ${escapeHtml(player.position)}</span></td>
    <td>${escapeHtml(clubName(player.currentClubId))}</td><td>${player.career.length} career record${player.career.length === 1 ? "" : "s"}</td>
    <td><div class="table-actions"><button class="button button-small" type="button" data-action="view-career" data-id="${escapeHtml(player.id)}">Career history</button></div></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Players & careers", pageDescriptions.players, "Register player", "add-player")}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Keep each registration and club move dated and sourced. Player profiles and statistics should only be published after verification and rights review.</span></div>
    <section class="card">${cardHeading("Player registry", `${state.players.length} demo profiles · select a career history to review registrations`)}
      <div class="toolbar"><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" data-table-search placeholder="Search players or clubs..." aria-label="Search players or clubs"></label>
        <button class="button button-small" type="button" data-action="add-player">＋ Register player</button></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">PLAYER</th><th scope="col">CURRENT CLUB</th><th scope="col">CAREER HISTORY</th><th scope="col">ACTIONS</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
    </section>`;
}

function renderCareer(playerId) {
  const player = state.players.find((item) => item.id === playerId);
  if (!player) {
    renderPlayers();
    return;
  }
  const timeline = [...player.career].sort((a, b) => b.from.localeCompare(a.from)).map((item) =>
    `<div class="career-event"><time>${escapeHtml(formatDate(item.from))}${item.to ? ` – ${escapeHtml(formatDate(item.to))}` : " – Present"}</time>
      <div><strong>${escapeHtml(clubName(item.clubId))} · ${escapeHtml(item.type)}</strong><small>${escapeHtml(item.note || "No additional notes")}</small></div></div>`
  ).join("");
  content.innerHTML = `${pageHeading("Player career history", "Review verified registrations and dated club movements.", "Add career move", "add-career")}
    <section class="card">
      <div class="career-header"><span class="career-avatar" aria-hidden="true">${escapeHtml(player.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join(""))}</span>
        <div class="career-identity"><h3>${escapeHtml(player.name)}</h3><p>${escapeHtml(player.position)} · ${escapeHtml(player.nationality)}</p></div>
        ${statusBadge("Active")}</div>
      <div class="detail-grid">
        <div class="detail-box"><span>Current club</span><strong>${escapeHtml(clubName(player.currentClubId))}</strong></div>
        <div class="detail-box"><span>Career records</span><strong>${player.career.length}</strong></div>
        <div class="detail-box"><span>Profile state</span><strong>Demo record</strong></div>
      </div>
      ${cardHeading("Registration timeline", "Career records in reverse chronological order")}
      <div class="career-timeline">${timeline || `<p class="empty-state">No career history recorded.</p>`}</div>
    </section>
    <div class="back-actions"><button class="button" type="button" data-action="players">← Back to players</button></div>`;
  state.careerPlayerId = player.id;
}

function renderFixtures() {
  const rows = state.fixtures.map((fixture) => `<tr data-search="${escapeHtml(`${clubName(fixture.homeId)} ${clubName(fixture.awayId)} ${fixture.venue} ${fixture.status}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(formatDate(fixture.date, { day: "numeric", month: "short", year: "numeric" }))}</span><span class="cell-secondary">${escapeHtml(formatDate(fixture.date, { hour: "2-digit", minute: "2-digit" }))} EAT</span></td>
    <td><span class="cell-primary">${escapeHtml(clubName(fixture.homeId))} vs ${escapeHtml(clubName(fixture.awayId))}</span><span class="cell-secondary">${escapeHtml(fixture.venue)}</span></td>
    <td>${statusBadge(fixture.status)}</td><td><button class="button button-small" type="button" data-action="edit-fixture" data-id="${escapeHtml(fixture.id)}">Edit</button></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Fixtures & results", pageDescriptions.fixtures, "Schedule fixture", "add-fixture")}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Fixture times use East Africa Time. Only mark scores and statuses verified when confirmed by an approved source.</span></div>
    <section class="card">${cardHeading("Fixtures", `${state.fixtures.length} demo fixture records`)}
      <div class="toolbar"><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" data-table-search placeholder="Search clubs or venues..." aria-label="Search fixtures"></label>
        <button class="button button-small" type="button" data-action="add-fixture">＋ Add fixture</button></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">DATE &amp; TIME</th><th scope="col">MATCH</th><th scope="col">STATUS</th><th scope="col">ACTIONS</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
    </section>`;
}

function renderNews() {
  const rows = state.articles.map((article) => `<tr data-search="${escapeHtml(`${article.headline} ${article.author} ${article.status}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(article.headline)}</span><span class="cell-secondary">${escapeHtml(article.author)}</span></td>
    <td>${escapeHtml(formatDate(article.date))}</td><td>${statusBadge(article.status)}</td>
    <td><button class="button button-small" type="button" data-action="${article.status === "Pending review" ? "review" : "toggle-article"}" data-id="${escapeHtml(article.id)}">${article.status === "Pending review" ? "Open review queue" : article.status === "Published" ? "Unpublish" : "Send for review"}</button></td>
  </tr>`);
  content.innerHTML = `${pageHeading("News & media", pageDescriptions.news, "Create article", "add-article")}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Record author/source and image-use permissions. Only approved, published content should appear in the public app.</span></div>
    <section class="card">${cardHeading("Editorial desk", `${state.articles.length} sample articles`)}
      <div class="toolbar"><label class="search-box"><span aria-hidden="true">⌕</span><input type="search" data-table-search placeholder="Search headlines..." aria-label="Search articles"></label>
        <button class="button button-small" type="button" data-action="add-article">＋ New article</button></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">ARTICLE</th><th scope="col">DATE</th><th scope="col">STATUS</th><th scope="col">ACTIONS</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
    </section>`;
}

function uploadField(name, label, accept, helpText, required = false) {
  const requiredText = required ? "required" : "";
  const selectedFileId = `selected-${name}`;
  return `<div class="field field-full">
    <label>${escapeHtml(label)}</label>
    <label class="file-drop" for="upload-${escapeHtml(name)}">
      <strong>Choose a file from this device</strong>
      <small>${escapeHtml(helpText)}</small>
      <input class="file-input" id="upload-${escapeHtml(name)}" name="${escapeHtml(name)}" type="file" accept="${escapeHtml(accept)}" ${requiredText}>
      <span class="file-selected" id="${selectedFileId}">No file selected</span>
    </label>
  </div>`;
}

function renderSubmissions() {
  renderClubSubmissionsPage();
}

function renderClubSubmissionsPage() {
  const isOnboarding = state.submissionTab === "onboarding";
  const clubs = state.clubs.map((club) => `<option value="${escapeHtml(club.id)}" ${club.id === state.submissionClubId ? "selected" : ""}>${escapeHtml(club.name)}</option>`).join("");
  const tabLabels = [
    ["onboarding", "1. Initial club registration"],
    ["matchday", "2. Matchday & live data"],
    ["news", "3. Club news"]
  ];
  const tabs = tabLabels.map(([key, label]) => `<button class="submission-tab ${state.submissionTab === key ? "is-active" : ""}" type="button" data-submission-tab="${key}" aria-pressed="${state.submissionTab === key}">${label}</button>`).join("");
  const fixtures = state.fixtures.filter((fixture) =>
    fixture.homeId === state.submissionClubId || fixture.awayId === state.submissionClubId
  );
  const fixtureOptions = fixtures.map((fixture) => ({
    value: fixture.id,
    label: `${formatDate(fixture.date, { day: "numeric", month: "short" })} · ${clubName(fixture.homeId)} vs ${clubName(fixture.awayId)}`
  }));
  const selectedFixtureId = state.selectedFixtureId && fixtures.some((fixture) => fixture.id === state.selectedFixtureId)
    ? state.selectedFixtureId
    : fixtures[0]?.id ?? "";
  state.selectedFixtureId = selectedFixtureId;
  let submissionForm;

  if (state.submissionTab === "onboarding") {
    submissionForm = `<h2>Initial club registration</h2>
      <p class="submission-help">For a club being entered into the system for the first time. Submit verified club particulars and authorized identity assets. An administrator must review and approve the registration before it becomes an active club record.</p>
      <div class="form-grid">
        ${field("officialName", "Official registered club name", "text", { placeholder: "Use the name on the official registration" })}
        ${field("shortName", "Display name / abbreviation", "text", { placeholder: "Common name or short label" })}
        ${field("homeGround", "Home ground (if confirmed)", "text", { required: false, placeholder: "Do not guess an unconfirmed venue" })}
        ${field("district", "District / home area", "text", { required: false })}
        ${field("representativeName", "Authorized representative", "text")}
        ${field("representativeEmail", "Representative email", "email")}
        ${field("website", "Official website (optional)", "url", { required: false, placeholder: "https://..." })}
        ${uploadField("officialLogo", "Official club logo", ".svg,.png,.jpg,.jpeg,.webp", "SVG, PNG, JPG, or WebP · maximum 25 MB", true)}
        ${uploadField("registrationProof", "Registration / authorization document (optional)", ".pdf,.jpg,.jpeg,.png", "PDF or image · maximum 25 MB")}
        <div class="field field-full"><div class="check-field"><input id="onboarding-confirm" name="confirm" type="checkbox" required><label for="onboarding-confirm">I am authorized to represent this club and confirm these details and assets are accurate. I have permission to submit the logo and documents for league review.</label></div></div>
      </div>
      <div class="form-error" data-submission-error></div>
      <button class="button button-primary" type="submit">Submit club for administrator approval</button>`;
  } else if (state.submissionTab === "matchday") {
    submissionForm = `<h2>Matchday squads &amp; live match events</h2>
      <p class="submission-help">Choose a fixture involving this club, submit its starting XI and substitutes, then record match events. Entries update this local preview immediately; real-time delivery to supporters needs a connected, authorized live-data service.</p>
      ${fixtures.length
        ? `<div class="form-grid">
            ${field("formation", "Formation", "select", { choices: ["4-4-2", "4-3-3", "4-2-3-1", "3-5-2", "Other"].map((item) => ({ value: item, label: item })) })}
            ${field("startingXI", "Starting XI (one registered player per line)", "textarea", { full: true, placeholder: "Enter the 11 players selected to start." })}
            ${field("substitutes", "Substitutes (one per line, optional)", "textarea", { full: true, required: false, placeholder: "Enter available substitutes." })}
            ${uploadField("squadSheet", "Official squad sheet (optional)", ".pdf,.jpg,.jpeg,.png", "PDF or image · maximum 25 MB")}
            <div class="field field-full"><div class="check-field"><input id="squad-confirm" name="confirm" type="checkbox" required><label for="squad-confirm">I confirm this is the approved matchday squad submitted by an authorized club representative.</label></div></div>
          </div>
          <div class="form-error" data-submission-error></div>
          <button class="button button-primary" type="submit">Submit matchday squad</button>`
        : `<div class="empty-state"><strong>No fixture found for this club</strong>A league administrator must create or assign a fixture before matchday data can be entered.</div>`}
      ${fixtures.length ? `<div class="live-entry">
        <div class="live-entry-heading"><span class="live-indicator"><i></i> LIVE MATCH DESK</span><span class="local-badge">LOCAL PREVIEW</span></div>
        <p>Capture goals, substitutions, and card events for the selected match.</p>
        <form data-live-event-form>
          <div class="form-grid">
            ${field("eventType", "Event", "select", { choices: [
              { value: "Goal", label: "Goal" },
              { value: "Substitution", label: "Substitution" },
              { value: "Yellow card", label: "Yellow card" },
              { value: "Red card", label: "Red card" },
              { value: "Other", label: "Other" }
            ] })}
            ${field("minute", "Match minute", "number", { placeholder: "e.g. 67" })}
            <div class="field field-full" data-goal-fields>${field("scorer", "Goal scorer / player involved", "text", { placeholder: "Enter registered player name" }).replace('<div class="field field-full">', '<div class="field">')}</div>
            <div class="field field-full is-hidden" data-substitution-fields>
              <div class="form-grid">
                ${field("playerOff", "Player coming off", "text", { placeholder: "Registered player name" })}
                ${field("playerOn", "Player coming on", "text", { placeholder: "Registered player name" })}
              </div>
            </div>
            ${field("eventNote", "Event note (optional)", "text", { required: false, full: true, placeholder: "Optional context for the administrator" })}
          </div>
          <div class="form-error" data-live-error></div>
          <button class="button button-primary" type="submit">Add event to live preview</button>
        </form>
        <div class="live-events" id="live-event-list"></div>
      </div>` : ""}`;
  } else {
    submissionForm = `<h2>Submit club news for approval</h2>
      <p class="submission-help">Club news stays in the editorial queue until an administrator approves it. Approval is required before an item can be published to the public News section.</p>
      <div class="form-grid">
        ${field("headline", "Headline", "text", { full: true, placeholder: "Write a clear, factual headline" })}
        ${field("summary", "Short summary", "textarea", { full: true, placeholder: "A brief preview for the News listing." })}
        ${field("category", "Category", "select", { choices: ["Club update", "Match report", "Squad news", "Community", "Other"].map((item) => ({ value: item, label: item })) })}
        ${field("author", "Author / club source", "text", { placeholder: "Name or club communications office" })}
        ${field("articleBody", "News article", "textarea", { full: true, placeholder: "Enter the full text. Submit only content the club is authorized to publish." })}
        ${uploadField("newsImage", "News image (optional)", ".jpg,.jpeg,.png,.webp", "JPG, PNG, or WebP · maximum 25 MB")}
        <div class="field field-full"><div class="check-field"><input id="news-rights" name="confirm" type="checkbox" required><label for="news-rights">I confirm this news is accurate, authorized by the club, and all submitted image/content rights are cleared for review.</label></div></div>
      </div>
      <div class="form-error" data-submission-error></div>
      <button class="button button-primary" type="submit">Send news to administrator</button>`;
  }

  const currentClub = state.clubs.find((club) => club.id === state.submissionClubId);
  const clubSelector = isOnboarding
    ? `<div class="portal-meta"><label>Submitting as</label><span class="portal-static">New club · first-time registration</span></div>`
    : `<div class="portal-meta"><label for="submission-club">Submitting club</label><select id="submission-club" aria-label="Submitting club">${clubs}</select></div>`;
  const submissionRows = state.submissions.slice().reverse().map((submission) => {
    const displayClub = submission.clubName || clubName(submission.clubId);
    return `<tr data-search="${escapeHtml(`${displayClub} ${submission.type} ${submission.title} ${submission.status}`.toLowerCase())}">
      <td><span class="cell-primary">${escapeHtml(submission.title)}</span><span class="cell-secondary">${escapeHtml(submission.type)} · ${escapeHtml(formatDate(submission.submittedAt))}</span></td>
      <td>${escapeHtml(displayClub)}</td>
      <td>${submission.fileNames.length ? submission.fileNames.map((fileName) => `<span class="cell-secondary">${escapeHtml(fileName)}</span>`).join("") : "—"}</td>
      <td>${statusBadge(submission.status)}</td>
    </tr>`;
  });
  const squad = state.matchSquads.find((item) => item.fixtureId === selectedFixtureId && item.clubId === state.submissionClubId);
  const events = state.liveEvents.filter((item) => item.fixtureId === selectedFixtureId && item.clubId === state.submissionClubId);

  content.innerHTML = `${pageHeading("Club data submissions", "Three distinct club workflows: initial registration, matchday/live match data, and news for administrator approval.")}
    <div class="portal-intro"><span class="portal-intro-icon" aria-hidden="true">⇧</span><div><strong>Club representative portal · Demo workflow.</strong> Initial club details and news require administrator approval. Matchday entries appear immediately in this local preview. No files are uploaded or sent to a live feed.</div></div>
    ${clubSelector}
    <div class="submission-tabs" role="group" aria-label="Three club submission types">${tabs}</div>
    ${state.submissionTab === "matchday" && currentClub && fixtures.length ? `<div class="portal-meta"><label for="match-fixture">Matchday fixture</label><select id="match-fixture" aria-label="Select matchday fixture">${fixtureOptions.map((option) => `<option value="${escapeHtml(option.value)}" ${option.value === selectedFixtureId ? "selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select></div>
      <div class="match-status-banner"><span class="live-indicator"><i></i> MATCHDAY CONTROL</span><span>${escapeHtml(currentClub.name)} · ${fixtures.length ? escapeHtml(fixtureOptions.find((option) => option.value === selectedFixtureId)?.label ?? "") : "No assigned fixture"}</span></div>` : ""}
    <section class="card submission-form">
      ${state.submissionTab === "matchday" && fixtures.length ? `<form data-submission-form="squad">${submissionForm.slice(submissionForm.indexOf("<h2>"), submissionForm.indexOf('<div class="live-entry">'))}</form>
        <div class="squad-preview">
          ${squad ? `<strong>${escapeHtml(squad.formation)} · ${squad.startingXI.length} starters · ${squad.substitutes.length} substitutes</strong><span>Squad submitted ${escapeHtml(formatDate(squad.submittedAt, { hour: "2-digit", minute: "2-digit" }))} · Local preview</span>` : `<span>No squad entered for this fixture yet.</span>`}
        </div>
        ${submissionForm.slice(submissionForm.indexOf('<div class="live-entry">'))}`
        : state.submissionTab === "matchday" ? submissionForm : `<form data-submission-form="${state.submissionTab}">${submissionForm}</form>`}
    </section>
    ${state.submissionTab === "matchday" && events.length ? `<section class="card live-timeline">${cardHeading("Live event preview", `${events.length} local match event${events.length === 1 ? "" : "s"} · not broadcast`)}
      <div class="activity-list">${events.slice().reverse().map((event) => `<div class="activity-item"><span class="activity-mark">${event.type === "Goal" ? "⚽" : event.type === "Substitution" ? "↔" : "!"}</span>
        <div class="activity-copy"><strong>${escapeHtml(event.minute)}′ · ${escapeHtml(event.type)}${event.player ? ` · ${escapeHtml(event.player)}` : ""}${event.playerOn ? ` · ${escapeHtml(event.playerOff)} → ${escapeHtml(event.playerOn)}` : ""}</strong><small>${escapeHtml(event.note || "Club event entry · Live preview only")}</small></div><span class="local-badge">PREVIEW</span></div>`).join("")}</div></section>` : ""}
    <section class="card submission-history">${cardHeading("Club submission history", "Initial registrations and club news wait for administrator review; matchday entries are preview-only.")}
      <div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">SUBMISSION</th><th scope="col">CLUB</th><th scope="col">ATTACHMENTS</th><th scope="col">STATUS</th></tr></thead>
      ${submissionRows.length ? `<tbody>${submissionRows.join("")}</tbody>` : `<tbody><tr><td colspan="4"><div class="empty-state"><strong>No submissions yet</strong>New submissions will appear here in this browser session.</div></td></tr></tbody>`}
      </table></div>
    </section>
    <p class="privacy-footnote">Production requirements: authenticated club accounts; server-side permissions and validation; secure private file storage and malware scanning; explicit data retention and rights records; audited administrator approval; and a licensed real-time event-data service before live updates are shared with fans.</p>`;

  if (state.submissionTab === "matchday" && fixtures.length) {
    const eventType = content.querySelector('[name="eventType"]');
    const syncEventFields = () => {
      const type = eventType.value;
      const goalFields = content.querySelector("[data-goal-fields]");
      const substitutionFields = content.querySelector("[data-substitution-fields]");
      const scorer = content.querySelector('[name="scorer"]');
      const playerOff = content.querySelector('[name="playerOff"]');
      const playerOn = content.querySelector('[name="playerOn"]');
      const isSubstitution = type === "Substitution";
      const needsPlayer = type === "Goal" || type === "Yellow card" || type === "Red card";
      const isGoal = type === "Goal" || type === "Yellow card" || type === "Red card";
      goalFields.classList.toggle("is-hidden", !isGoal);
      substitutionFields.classList.toggle("is-hidden", !isSubstitution);
      scorer.required = needsPlayer;
      goalFields.querySelector("label").textContent = type === "Goal" ? "Goal scorer" : "Player involved";
      playerOff.required = isSubstitution;
      playerOn.required = isSubstitution;
    };
    eventType.addEventListener("change", syncEventFields);
    syncEventFields();
  }
}

function saveClubPortalSubmission(submissionForm) {
  const formError = submissionForm.querySelector("[data-submission-error]");
  formError.textContent = "";
  if (!submissionForm.reportValidity()) return;

  const data = Object.fromEntries(new FormData(submissionForm).entries());
  const selectedFiles = Array.from(submissionForm.querySelectorAll('input[type="file"]'))
    .map((input) => input.files?.[0])
    .filter(Boolean);
  const maxFileSize = 25 * 1024 * 1024;
  const allowedExtensions = {
    onboarding: ["svg", "png", "jpg", "jpeg", "webp", "pdf"],
    squad: ["pdf", "jpg", "jpeg", "png"],
    news: ["jpg", "jpeg", "png", "webp"]
  };
  const allowed = allowedExtensions[submissionForm.dataset.submissionForm];
  if (selectedFiles.some((file) => !allowed.includes(file.name.split(".").pop()?.toLowerCase()))) {
    formError.textContent = "One or more selected files use an unsupported format.";
    return;
  }
  if (selectedFiles.some((file) => file.size > maxFileSize)) {
    formError.textContent = "Each file must be 25 MB or smaller. No files have been uploaded.";
    return;
  }

  const tab = submissionForm.dataset.submissionForm;
  const id = `submission-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
  const fileNames = selectedFiles.map((file) => file.name);
  const submittedAt = new Date().toISOString();
  let submission;

  if (tab === "onboarding") {
    const submittedName = data.officialName.trim().toLowerCase();
    const duplicate = state.clubs.some((club) => club.name.toLowerCase() === submittedName) ||
      state.submissions.some((item) => item.type === "Initial club registration" && item.title.toLowerCase() === submittedName && item.status === "Pending review");
    if (duplicate) {
      formError.textContent = "A club with this name is already in the demo registry.";
      return;
    }
    const clubNameValue = data.officialName.trim();
    const detail = `Initial registration · ${data.representativeName.trim()} · ${data.representativeEmail.trim()}`;
    submission = {
      id,
      clubId: "new",
      clubName: clubNameValue,
      type: "Initial club registration",
      title: clubNameValue,
      detail,
      status: "Pending review",
      submittedAt,
      fileNames,
      payload: {
        officialName: clubNameValue,
        shortName: data.shortName.trim().toUpperCase(),
        homeGround: data.homeGround.trim(),
        district: data.district.trim(),
        website: data.website.trim(),
        representativeName: data.representativeName.trim(),
        representativeEmail: data.representativeEmail.trim()
      }
    };
  } else if (tab === "squad") {
    const startingXI = data.startingXI.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
    const substitutes = (data.substitutes || "").split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
    const allPlayers = [...startingXI, ...substitutes];
    if (startingXI.length !== 11) {
      formError.textContent = "Enter exactly 11 starting players, one name per line.";
      return;
    }
    if (substitutes.length > 12) {
      formError.textContent = "A matchday squad can include no more than 12 substitutes in this form.";
      return;
    }
    if (new Set(allPlayers.map((name) => name.toLocaleLowerCase())).size !== allPlayers.length) {
      formError.textContent = "Remove duplicate names from the starting XI and substitutes.";
      return;
    }
    const fixture = state.fixtures.find((item) => item.id === state.selectedFixtureId);
    if (!fixture || (fixture.homeId !== state.submissionClubId && fixture.awayId !== state.submissionClubId)) {
      formError.textContent = "Choose a fixture involving the selected club.";
      return;
    }
    const squad = {
      fixtureId: fixture.id,
      clubId: state.submissionClubId,
      formation: data.formation,
      startingXI,
      substitutes,
      fileNames,
      submittedAt
    };
    const previousIndex = state.matchSquads.findIndex((item) => item.fixtureId === fixture.id && item.clubId === state.submissionClubId);
    if (previousIndex >= 0) state.matchSquads[previousIndex] = squad;
    else state.matchSquads.push(squad);
    submission = {
      id,
      clubId: state.submissionClubId,
      type: "Matchday squad",
      title: `${clubName(state.submissionClubId)} · ${clubName(fixture.homeId)} vs ${clubName(fixture.awayId)}`,
      detail: `${data.formation} · ${startingXI.length} starters · ${substitutes.length} substitutes`,
      status: "Live preview",
      submittedAt,
      fileNames,
      payload: { fixtureId: fixture.id }
    };
  } else {
    const title = data.headline.trim();
    const articleId = `club-news-${Date.now()}`;
    state.articles.unshift({
      id: articleId,
      headline: title,
      author: data.author.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: "Pending review",
      category: data.category,
      summary: data.summary.trim(),
      body: data.articleBody.trim(),
      clubId: state.submissionClubId,
      imageNames: fileNames
    });
    submission = {
      id,
      clubId: state.submissionClubId,
      type: "Club news",
      title,
      detail: `${data.category} · Submitted by ${data.author.trim()}`,
      status: "Pending review",
      submittedAt,
      fileNames,
      payload: { articleId }
    };
    state.reviews.unshift({
      id,
      type: "Club news",
      title,
      detail: `${clubName(state.submissionClubId)} · ${data.category}`,
      status: "Pending review",
      submissionId: id,
      articleId
    });
  }

  state.submissions.push(submission);
  if (tab === "onboarding") {
    state.reviews.unshift({
      id,
      type: "Initial club registration",
      title: submission.title,
      detail: submission.detail,
      status: "Pending review",
      submissionId: id
    });
  }
  renderPage("submissions");
  showToast(tab === "squad"
    ? "Squad updated in this local matchday preview."
    : "Submission added to the administrator review queue. No files were uploaded.");
}

function handleLiveEvent(event) {
  event.preventDefault();
  const liveForm = event.target;
  const error = liveForm.querySelector("[data-live-error]");
  error.textContent = "";
  if (!liveForm.reportValidity()) return;
  const data = Object.fromEntries(new FormData(liveForm).entries());
  const fixture = state.fixtures.find((item) => item.id === state.selectedFixtureId);
  if (!fixture || (fixture.homeId !== state.submissionClubId && fixture.awayId !== state.submissionClubId)) {
    error.textContent = "Choose a fixture involving the selected club before adding an event.";
    return;
  }

  const minute = Number(data.minute);
  if (!Number.isInteger(minute) || minute < 0 || minute > 130) {
    error.textContent = "Enter a whole match minute from 0 to 130.";
    return;
  }
  state.liveEvents.push({
    id: `live-${Date.now()}`,
    fixtureId: fixture.id,
    clubId: state.submissionClubId,
    type: data.eventType,
    minute,
    player: data.scorer?.trim() || "",
    playerOff: data.playerOff?.trim() || "",
    playerOn: data.playerOn?.trim() || "",
    note: data.eventNote?.trim() || ""
  });
  renderClubSubmissionsPage();
  showToast("Event added immediately to this local match preview—not broadcast to fans.");
}

function handleSubmissionForm(event) {
  event.preventDefault();
  saveClubPortalSubmission(event.target);
}

function renderReview() {
  const rows = state.reviews.map((record) => `<tr data-search="${escapeHtml(`${record.type} ${record.title} ${record.detail} ${record.status}`.toLowerCase())}">
    <td>${escapeHtml(record.type)}</td><td><span class="cell-primary">${escapeHtml(record.title)}</span><span class="cell-secondary">${escapeHtml(record.detail)}</span></td>
    <td>${statusBadge(record.status)}</td><td><div class="table-actions">
      ${record.status === "Pending review" ? `<button class="button button-small button-primary" type="button" data-action="approve-review" data-id="${escapeHtml(record.id)}">Verify</button><button class="button button-small button-danger" type="button" data-action="reject-review" data-id="${escapeHtml(record.id)}">Flag</button>` : `<span class="cell-secondary">${escapeHtml(record.status)} in demo</span>`}
    </div></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Data review", pageDescriptions.review)}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Verification changes in this demo are temporary. In production, each approval should retain its source, reviewer, timestamp, and audit history.</span></div>
    ${tableCard("Verification queue", `${state.reviews.filter((item) => item.status === "Pending review").length} pending · Changes are not published`, ["TYPE", "RECORD", "STATUS", "REVIEW"], rows)}`;
}

function renderUsers() {
  const users = [
    ["Admin User", "admin@example.invalid", "Platform administrator", "Active"],
    ["Data Editor", "editor@example.invalid", "Competition editor", "Active"],
    ["News Editor", "news@example.invalid", "Editorial contributor", "Pending invite"]
  ];
  const rows = users.map(([name, email, role, status]) => `<tr data-search="${escapeHtml(`${name} ${email} ${role} ${status}`.toLowerCase())}">
    <td><span class="cell-primary">${escapeHtml(name)}</span><span class="cell-secondary">${escapeHtml(email)}</span></td>
    <td>${escapeHtml(role)}</td><td>${statusBadge(status)}</td>
    <td><button class="button button-small" type="button" data-action="user-info">View access</button></td>
  </tr>`);
  content.innerHTML = `${pageHeading("Users & roles", pageDescriptions.users, "Invite user", "invite-user")}
    <div class="inline-alert"><span aria-hidden="true">ⓘ</span><span>Role examples only. Real access control must be enforced by the server; hiding a page in the browser is not authorization.</span></div>
    ${tableCard("Workspace access", "Illustrative accounts · No actual users are configured", ["USER", "ROLE", "STATUS", "ACTIONS"], rows)}`;
}

function renderSettings() {
  content.innerHTML = `${pageHeading("Settings", pageDescriptions.settings)}
    <div class="overview-grid">
      <section class="card">${cardHeading("Competition data", "Core settings for official records")}
        <div class="activity-list">
          <div class="activity-item"><span class="activity-mark">◷</span><div class="activity-copy"><strong>Default timezone</strong><small>Africa/Kampala · EAT (UTC+3)</small></div><span class="status status-active">SET</span></div>
          <div class="activity-item"><span class="activity-mark">✓</span><div class="activity-copy"><strong>Publication approval</strong><small>Records should be verified before appearing publicly.</small></div><span class="status status-pending">REVIEW REQUIRED</span></div>
          <div class="activity-item"><span class="activity-mark">▤</span><div class="activity-copy"><strong>Data source registry</strong><small>Record authorized providers and source references.</small></div><button class="button button-small" type="button" data-action="source-info">View guidance</button></div>
        </div>
      </section>
      <section class="card">${cardHeading("Operational checklist", "Items to complete before launch")}
        <div class="activity-list">
          <div class="activity-item"><span class="activity-mark">1</span><div class="activity-copy"><strong>Choose an authorized data source</strong><small>Confirm coverage, update cadence, and data rights.</small></div></div>
          <div class="activity-item"><span class="activity-mark">2</span><div class="activity-copy"><strong>Set up secure role permissions</strong><small>Enforce least privilege on the backend and database.</small></div></div>
          <div class="activity-item"><span class="activity-mark">3</span><div class="activity-copy"><strong>Define audit and correction workflow</strong><small>Keep a record of source, reviewer, and changes.</small></div></div>
        </div>
      </section>
    </div>`;
}

function renderPage(page) {
  state.page = page;
  document.querySelector("#breadcrumb-current").textContent = pageTitles[page] ?? pageTitles.dashboard;
  document.querySelectorAll("[data-page]").forEach((button) => {
    const active = button.dataset.page === page;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  document.querySelector("#review-count").textContent = state.reviews.filter((item) => item.status === "Pending review").length;
  document.querySelector("#submission-count").textContent = state.submissions.filter((item) => item.status === "Pending review").length;
  const views = {
    dashboard: renderDashboard,
    seasons: renderSeasons,
    clubs: renderClubs,
    players: renderPlayers,
    fixtures: renderFixtures,
    news: renderNews,
    submissions: renderSubmissions,
    review: renderReview,
    users: renderUsers,
    settings: renderSettings
  };
  (views[page] ?? renderDashboard)();
}

function field(name, label, type = "text", options = {}) {
  const required = options.required === false ? "" : "required";
  const placeholder = options.placeholder ? `placeholder="${escapeHtml(options.placeholder)}"` : "";
  const full = options.full ? "field-full" : "";
  if (type === "select") {
    const choices = options.choices ?? [];
    return `<div class="field ${full}"><label for="field-${escapeHtml(name)}">${escapeHtml(label)}</label><select id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" ${required}>
      <option value="">Choose ${escapeHtml(label.toLowerCase())}</option>
      ${choices.map((choice) => `<option value="${escapeHtml(choice.value)}">${escapeHtml(choice.label)}</option>`).join("")}
    </select></div>`;
  }
  if (type === "textarea") {
    return `<div class="field ${full}"><label for="field-${escapeHtml(name)}">${escapeHtml(label)}</label><textarea id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" ${required} ${placeholder}></textarea></div>`;
  }
  return `<div class="field ${full}"><label for="field-${escapeHtml(name)}">${escapeHtml(label)}</label><input id="field-${escapeHtml(name)}" name="${escapeHtml(name)}" type="${escapeHtml(type)}" ${required} ${placeholder}></div>`;
}

function openForm(type, record = null) {
  currentFormType = type;
  currentFormPlayerId = null;
  document.querySelector("#form-error").textContent = "";
  const clubChoices = state.clubs.map((club) => ({ value: club.id, label: club.name }));
  const fields = {
    season: {
      title: "Create season",
      fields: field("name", "Season name", "text", { placeholder: "e.g. 2025/26 Season" }) +
        field("startDate", "Start date", "date") +
        field("endDate", "End date", "date") +
        field("status", "Status", "select", { choices: [{ value: "Active", label: "Active" }, { value: "Upcoming", label: "Upcoming" }] })
    },
    club: {
      title: record ? "Edit club details" : "Register a club",
      fields: field("name", "Official club name", "text", { placeholder: "Enter the verified club name" }) +
        field("shortName", "Short name", "text", { placeholder: "Club abbreviation" }) +
        field("ground", "Home ground", "text", { full: true, required: false, placeholder: "Leave blank until confirmed" })
    },
    player: {
      title: "Register a player",
      fields: field("name", "Player name", "text", { placeholder: "Enter the verified registered name" }) +
        field("position", "Position", "select", { choices: ["Goalkeeper", "Defender", "Midfielder", "Forward"].map((item) => ({ value: item, label: item })) }) +
        field("nationality", "Nationality", "text", { placeholder: "Confirm from an approved source" }) +
        field("clubId", "Registered club", "select", { choices: clubChoices }) +
        field("registrationDate", "Registration date", "date") +
        field("source", "Registration source / reference", "text", { full: true, placeholder: "Source record or verification reference" })
    },
    fixture: {
      title: record ? "Edit fixture" : "Schedule a fixture",
      fields: field("homeId", "Home club", "select", { choices: clubChoices }) +
        field("awayId", "Away club", "select", { choices: clubChoices }) +
        field("date", "Kickoff date and time", "datetime-local") +
        field("venue", "Venue", "text", { required: false, full: true, placeholder: "Only enter a verified venue" }) +
        field("status", "Status", "select", { choices: ["Scheduled", "Pending review", "Postponed", "Cancelled"].map((item) => ({ value: item, label: item })) })
    },
    article: {
      title: "Create article",
      fields: field("headline", "Headline", "text", { full: true, placeholder: "Write a clear, factual headline" }) +
        field("author", "Author / source", "text") +
        field("date", "Publication date", "date") +
        field("status", "Editorial status", "select", { choices: [{ value: "Draft", label: "Draft" }, { value: "Pending review", label: "Pending review" }] }) +
        field("rights", "Image and media rights note", "textarea", { full: true, required: false, placeholder: "Record the permission or rights source, if applicable." })
    },
    career: {
      title: "Record a career move",
      fields: field("clubId", "New registered club", "select", { choices: clubChoices }) +
        field("from", "Effective date", "date") +
        field("type", "Registration type", "select", { choices: ["Transfer", "Loan", "New registration", "Contract renewal"].map((item) => ({ value: item, label: item })) }) +
        field("note", "Source / registration note", "textarea", { full: true, placeholder: "Add the approved source or registration reference." })
    },
    "invite-user": {
      title: "Invite administrator",
      fields: field("email", "Email address", "email") +
        field("role", "Suggested role", "select", { choices: ["Competition editor", "Data reviewer", "News editor", "Read-only analyst"].map((item) => ({ value: item, label: item })) })
    }
  };
  const config = fields[type];
  if (!config) return;
  document.querySelector("#modal-title").textContent = config.title;
  document.querySelector("#form-fields").innerHTML = config.fields;
  document.querySelector("#submit-button").textContent = type === "invite-user" ? "Create invite preview" : "Save demo record";
  if (record && type === "club") {
    form.elements.name.value = record.name;
    form.elements.shortName.value = record.shortName;
    form.elements.ground.value = record.ground === "Home ground pending" ? "" : record.ground;
  }
  if (record && type === "fixture") {
    form.elements.homeId.value = record.homeId;
    form.elements.awayId.value = record.awayId;
    form.elements.date.value = record.date;
    form.elements.venue.value = record.venue === "Venue to be confirmed" ? "" : record.venue;
    form.elements.status.value = record.status;
  }
  if (type === "career") {
    const player = state.players.find((item) => item.id === state.careerPlayerId);
    if (!player) return;
    currentFormPlayerId = player.id;
    form.elements.clubId.value = player.currentClubId;
  }
  modal.showModal();
  form.querySelector("input, select, textarea")?.focus();
}

function collectFormData() {
  return Object.fromEntries(new FormData(form).entries());
}

function saveForm(event) {
  event.preventDefault();
  document.querySelector("#form-error").textContent = "";
  if (!form.reportValidity()) return;
  const data = collectFormData();
  const id = () => `demo-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;

  if (currentFormType === "season") {
    if (new Date(data.endDate) < new Date(data.startDate)) {
      document.querySelector("#form-error").textContent = "The season end date must be after its start date.";
      return;
    }
    if (data.status === "Active") state.seasons.forEach((season) => { season.status = "Completed"; });
    state.seasons.unshift({ id: id(), name: data.name.trim(), dates: `${formatDate(data.startDate)} – ${formatDate(data.endDate)}`, status: data.status });
  } else if (currentFormType === "club") {
    const duplicate = state.clubs.some((club) => club.name.toLowerCase() === data.name.trim().toLowerCase() && club.id !== currentFormRecordId);
    if (duplicate) {
      document.querySelector("#form-error").textContent = "A club with this name already exists in the demo registry.";
      return;
    }
    if (currentFormRecordId) {
      const club = getClub(currentFormRecordId);
      club.name = data.name.trim();
      club.shortName = data.shortName.trim().toUpperCase();
      club.ground = data.ground.trim() || "Home ground pending";
      club.status = "Pending review";
    } else {
      state.clubs.unshift({ id: id(), name: data.name.trim(), shortName: data.shortName.trim().toUpperCase(), ground: data.ground.trim() || "Home ground pending", status: "Pending review" });
      state.reviews.unshift({ id: id(), type: "Club", title: data.name.trim(), detail: "New club registration requires verification", status: "Pending review" });
    }
  } else if (currentFormType === "player") {
    state.players.unshift({
      id: id(),
      name: data.name.trim(),
      position: data.position,
      nationality: data.nationality.trim(),
      currentClubId: data.clubId,
      career: [{ clubId: data.clubId, from: data.registrationDate, to: "", type: "Registered", note: data.source.trim() || "Source reference not supplied" }]
    });
    state.reviews.unshift({ id: id(), type: "Player", title: data.name.trim(), detail: "New player registration requires verification", status: "Pending review" });
  } else if (currentFormType === "fixture") {
    if (data.homeId === data.awayId) {
      document.querySelector("#form-error").textContent = "Home and away clubs must be different.";
      return;
    }
    if (currentFormRecordId) {
      const fixture = state.fixtures.find((item) => item.id === currentFormRecordId);
      Object.assign(fixture, { ...data, venue: data.venue.trim() || "Venue to be confirmed", status: "Pending review" });
    } else {
      state.fixtures.unshift({ id: id(), ...data, venue: data.venue.trim() || "Venue to be confirmed", status: data.status || "Pending review" });
    }
  } else if (currentFormType === "article") {
    state.articles.unshift({ id: id(), headline: data.headline.trim(), author: data.author.trim(), date: data.date, status: data.status });
  } else if (currentFormType === "career") {
    const player = state.players.find((item) => item.id === currentFormPlayerId);
    if (!player) {
      document.querySelector("#form-error").textContent = "Select a player before adding a career record.";
      return;
    }
    if (player.currentClubId === data.clubId) {
      document.querySelector("#form-error").textContent = "Choose a different club for this career move.";
      return;
    }
    const currentRegistration = player.career.find((item) => !item.to && item.clubId === player.currentClubId);
    if (currentRegistration && new Date(data.from) < new Date(currentRegistration.from)) {
      document.querySelector("#form-error").textContent = "The move date cannot be earlier than the current registration date.";
      return;
    }
    if (currentRegistration) currentRegistration.to = data.from;
    player.career.push({ clubId: data.clubId, from: data.from, to: "", type: data.type, note: data.note.trim() });
    player.currentClubId = data.clubId;
    state.reviews.unshift({ id: id(), type: "Player", title: player.name, detail: "Career movement requires verification", status: "Pending review" });
  } else if (currentFormType === "invite-user") {
    showToast(`Invite preview for ${data.email}. No email was sent.`);
    modal.close();
    return;
  }

  const nextPage = currentFormType === "career" ? "career-detail" : pageForForm(currentFormType);
  modal.close();
  if (nextPage === "career-detail") renderCareer(currentFormPlayerId);
  else renderPage(nextPage);
  showToast("Demo record added. It is not saved to a server.");
}

let currentFormRecordId = null;

function pageForForm(type) {
  return ({ season: "seasons", club: "clubs", player: "players", fixture: "fixtures", article: "news" })[type] ?? state.page;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function handleAction(button) {
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === "add-season") openForm("season");
  else if (action === "add-club") { currentFormRecordId = null; openForm("club"); }
  else if (action === "add-player") openForm("player");
  else if (action === "add-fixture") { currentFormRecordId = null; openForm("fixture"); }
  else if (action === "add-article") openForm("article");
  else if (action === "invite-user") openForm("invite-user");
  else if (action === "add-career") openForm("career");
  else if (action === "edit-club") { currentFormRecordId = id; openForm("club", getClub(id)); }
  else if (action === "edit-fixture") { currentFormRecordId = id; openForm("fixture", state.fixtures.find((item) => item.id === id)); }
  else if (action === "view-career") renderCareer(id);
  else if (action === "players") renderPage("players");
  else if (action === "review") renderPage("review");
  else if (action === "toggle-season") {
    const season = state.seasons.find((item) => item.id === id);
    if (season.status === "Active") season.status = "Completed";
    else {
      state.seasons.forEach((item) => { if (item.status === "Active") item.status = "Completed"; });
      season.status = "Active";
    }
    renderPage("seasons");
    showToast("Season status updated in this demo.");
  } else if (action === "approve-review" || action === "reject-review") {
    const record = state.reviews.find((item) => item.id === id);
    if (!record) return;
    record.status = action === "approve-review" ? "Verified" : "Needs review";
    if (record.submissionId) {
      const submission = state.submissions.find((item) => item.id === record.submissionId);
      if (submission) submission.status = record.status;
      if (submission?.type === "Initial club registration" && action === "approve-review") {
        const details = submission.payload;
        const newClub = {
          id: `club-${Date.now()}`,
          name: details.officialName,
          shortName: details.shortName,
          ground: details.homeGround || "Home ground pending",
          status: "Active"
        };
        state.clubs.unshift(newClub);
        submission.clubId = newClub.id;
      }
    }
    if (record.articleId) {
      const article = state.articles.find((item) => item.id === record.articleId);
      if (article) article.status = action === "approve-review" ? "Published" : "Needs revision";
    }
    renderPage("review");
    showToast(`${record.title} marked ${record.status.toLowerCase()} in this demo.`);
  } else if (action === "toggle-article") {
    const article = state.articles.find((item) => item.id === id);
    if (article.status === "Published") article.status = "Draft";
    else article.status = "Pending review";
    renderPage("news");
    showToast("Editorial status updated in this demo.");
  } else if (action === "notifications") showToast("No new workspace notifications.");
  else if (action === "user-info") showToast("User roles are examples; secure role enforcement needs a backend.");
  else if (action === "source-info") showToast("Record the approved provider, reference, and verification date for each data import.");
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => {
    state.careerPlayerId = null;
    renderPage(button.dataset.page);
    closeMobileMenu();
  });
});

content.addEventListener("click", (event) => {
  const tabButton = event.target.closest("[data-submission-tab]");
  if (tabButton) {
    state.submissionTab = tabButton.dataset.submissionTab;
    if (state.submissionTab !== "onboarding" && state.submissionClubId === "new") {
      state.submissionClubId = state.clubs[0]?.id ?? "";
    }
    renderClubSubmissionsPage();
    return;
  }
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});

content.addEventListener("change", (event) => {
  if (event.target.id === "submission-club") {
    state.submissionClubId = event.target.value;
    renderClubSubmissionsPage();
    return;
  }
  if (event.target.id === "match-fixture") {
    state.selectedFixtureId = event.target.value;
    renderClubSubmissionsPage();
    return;
  }
  if (event.target.matches(".file-input")) {
    const selectedFile = event.target.files?.[0];
    const display = event.target.closest(".file-drop")?.querySelector(".file-selected");
    if (display) display.textContent = selectedFile ? `${selectedFile.name} · ${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB` : "No file selected";
  }
});

content.addEventListener("submit", (event) => {
  if (event.target.matches("[data-submission-form]")) handleSubmissionForm(event);
  else if (event.target.matches("[data-live-event-form]")) handleLiveEvent(event);
});

content.addEventListener("input", (event) => {
  if (!event.target.matches("[data-table-search]")) return;
  const query = event.target.value.trim().toLowerCase();
  content.querySelectorAll("tbody tr[data-search]").forEach((row) => {
    row.hidden = !row.dataset.search.includes(query);
  });
});

form.addEventListener("submit", saveForm);
document.querySelector("#modal-close").addEventListener("click", () => modal.close());
document.querySelector("#cancel-button").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const sidebar = document.querySelector("#sidebar");
const sidebarScrim = document.querySelector("#sidebar-scrim");
const menuToggle = document.querySelector("#menu-toggle");

function closeMobileMenu() {
  sidebar.classList.remove("is-open");
  sidebarScrim.classList.remove("is-visible");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const open = !sidebar.classList.contains("is-open");
  sidebar.classList.toggle("is-open", open);
  sidebarScrim.classList.toggle("is-visible", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
sidebarScrim.addEventListener("click", closeMobileMenu);

renderPage("dashboard");
