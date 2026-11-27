const sampleData = {
  goals: {
    label: "Goals",
    rows: [
      ["Sample Player 01", "Club A · Forward", "P1", 14],
      ["Sample Player 02", "Club B · Forward", "P2", 11],
      ["Sample Player 03", "Club C · Midfielder", "P3", 9],
      ["Sample Player 04", "Club A · Forward", "P4", 8],
      ["Sample Player 05", "Club D · Forward", "P5", 7]
    ]
  },
  assists: {
    label: "Assists",
    rows: [
      ["Sample Player 03", "Club C · Midfielder", "P3", 10],
      ["Sample Player 06", "Club B · Midfielder", "P6", 8],
      ["Sample Player 01", "Club A · Forward", "P1", 7],
      ["Sample Player 07", "Club D · Midfielder", "P7", 6],
      ["Sample Player 02", "Club B · Forward", "P2", 5]
    ]
  },
  cleanSheets: {
    label: "Clean sheets",
    rows: [
      ["Sample Player 08", "Club C · Goalkeeper", "P8", 12],
      ["Sample Player 09", "Club A · Goalkeeper", "P9", 10],
      ["Sample Player 10", "Club D · Goalkeeper", "P0", 9],
      ["Sample Player 11", "Club B · Goalkeeper", "P11", 8],
      ["Sample Player 12", "Club E · Goalkeeper", "P12", 7]
    ]
  },
  yellowCards: {
    label: "Yellow cards",
    rows: [
      ["Sample Player 13", "Club E · Midfielder", "P13", 8],
      ["Sample Player 14", "Club C · Defender", "P14", 7],
      ["Sample Player 15", "Club A · Midfielder", "P15", 6],
      ["Sample Player 16", "Club D · Defender", "P16", 6],
      ["Sample Player 17", "Club B · Midfielder", "P17", 5]
    ]
  }
};

const unitLabels = { goals: "Goals", assists: "Assists", cleanSheets: "Clean sheets", yellowCards: "Yellow cards" };
const standingsData = [
  { club: "Vipers SC", short: "VIP", full: [20, 24, 46, "WWDWW"], home: [10, 15, 25, "WWWWW"], away: [10, 9, 21, "WWDWW"] },
  { club: "SC Villa", short: "VIL", full: [21, 18, 44, "WWWDW"], home: [11, 11, 25, "WWWDW"], away: [10, 7, 19, "WWDWW"] },
  { club: "KCCA FC", short: "KCC", full: [20, 16, 41, "DWWLW"], home: [10, 11, 24, "WWDWW"], away: [10, 5, 17, "DWWLW"] },
  { club: "Kitara FC", short: "KIT", full: [20, 12, 37, "LWWDW"], home: [10, 8, 22, "WWDWW"], away: [10, 4, 15, "LWWDW"] },
  { club: "BUL FC", short: "BUL", full: [20, 9, 36, "DDWWL"], home: [10, 6, 21, "DWWWW"], away: [10, 3, 15, "DDWWL"] },
  { club: "NEC FC", short: "NEC", full: [20, 5, 32, "WLDWD"], home: [10, 4, 19, "WWDWD"], away: [10, 1, 13, "WLDWD"] },
  { club: "Express FC", short: "EXP", full: [20, 2, 30, "LDWWL"], home: [10, 3, 17, "DWWLW"], away: [10, -1, 13, "LDWWL"] },
  { club: "URA FC", short: "URA", full: [20, 3, 29, "DDDWW"], home: [10, 2, 15, "DDWWD"], away: [10, 1, 14, "DDDWW"] },
  { club: "Maroons FC", short: "MAR", full: [20, -2, 25, "LLDWD"], home: [10, -1, 14, "LDWDW"], away: [10, -1, 11, "LLDWD"] },
  { club: "Wakiso Giants", short: "WAK", full: [20, -8, 21, "LWLDL"], home: [10, -4, 13, "WLWDL"], away: [10, -4, 8, "LWLDL"] },
  { club: "Sample Club 11", short: "C11", full: [20, -10, 20, "WDLWL"], home: [10, -5, 12, "WDWLW"], away: [10, -5, 8, "DLWLL"], placeholder: true },
  { club: "Sample Club 12", short: "C12", full: [20, -12, 18, "LDWLL"], home: [10, -6, 11, "LDWWL"], away: [10, -6, 7, "DLLWL"], placeholder: true },
  { club: "Sample Club 13", short: "C13", full: [20, -18, 16, "DLLDW"], home: [10, -9, 10, "DLDWW"], away: [10, -9, 6, "LLDLW"], placeholder: true },
  { club: "Sample Club 14", short: "C14", full: [20, -20, 14, "LLDLD"], home: [10, -10, 9, "LDWLL"], away: [10, -10, 5, "LLDLD"], placeholder: true },
  { club: "Sample Club 15", short: "C15", full: [20, -25, 12, "DLLLL"], home: [10, -12, 7, "LDLLL"], away: [10, -13, 5, "DLLLL"], placeholder: true },
  { club: "Sample Club 16", short: "C16", full: [20, -30, 10, "LLLLL"], home: [10, -15, 6, "DLLLL"], away: [10, -15, 4, "LLLLL"], placeholder: true }
];
const featuredStory = {
  category: "Match preview",
  title: "The lights are on: a big matchday is coming",
  summary: "The build-up, the supporters and the moments to watch as two rivals prepare for a meeting under the lights.",
  body: "This is a sample editorial preview for the UPL Digital design. In a live product, an editor or an authorized club representative would provide the verified match details, source attribution and approved media before publication."
};
const newsStories = [
  {
    id: "award-shortlist",
    category: "Awards",
    title: "Sample player award shortlist announced",
    summary: "A look at the nominees selected for this illustrative monthly award feature.",
    published: "3 hours ago",
    readTime: "2 min read",
    art: "",
    body: "This sample story demonstrates how award coverage could appear. Replace it with approved editorial copy and verified nomination details before publishing."
  },
  {
    id: "transfer-window",
    category: "Transfers",
    title: "Club C add depth ahead of the next campaign",
    summary: "A sample squad update from the club communications desk.",
    published: "5 hours ago",
    readTime: "3 min read",
    art: "latest-thumb--transfer",
    body: "This is illustrative transfer coverage only. No real transfer or player registration is being reported."
  },
  {
    id: "officials-round",
    category: "Match reports",
    title: "Match officials confirmed for the next round",
    summary: "Fixture and appointment information will be shown here after verification.",
    published: "7 hours ago",
    readTime: "2 min read",
    art: "latest-thumb--officials",
    body: "This sample item shows the layout for official matchday information. Appointment details should be sourced from an authorized announcement."
  },
  {
    id: "tactical-sample",
    category: "Analysis",
    title: "Tactical preview: what to watch this weekend",
    summary: "A sample breakdown of the formations and matchups supporters can follow.",
    published: "10 hours ago",
    readTime: "5 min read",
    art: "latest-thumb--analysis",
    body: "This sample analysis is a layout placeholder. Tactical information and team selections must be confirmed before being presented as fact."
  },
  {
    id: "manager-interview",
    category: "Interviews",
    title: "The manager's matchday notebook",
    summary: "A sample interview format for conversations with clubs and coaches.",
    published: "Yesterday",
    readTime: "4 min read",
    art: "latest-thumb--press",
    body: "This sample interview demonstrates an editorial detail view. It is not a real interview or quotation."
  },
  {
    id: "sample-report",
    category: "Match reports",
    title: "Match report: a late moment changes the story",
    summary: "A sample match report layout with room for verified score and event details.",
    published: "Yesterday",
    readTime: "3 min read",
    art: "latest-thumb--pitch",
    body: "This is an illustrative match-report template. A real report should only be published after the result and events are verified."
  }
];
const list = document.querySelector("#leader-list");
const toast = document.querySelector("#toast");
let activeScope = "Players";
let toastTimer;
let activeNewsFilter = "All news";
let selectedPollOption = "Player A";

function renderLeaderboard(stat) {
  const selected = sampleData[stat];
  const [leader, ...runnersUp] = selected.rows;

  document.querySelector("#leaderboard-subtitle").textContent = `${activeScope} · ${selected.label}`;
  document.querySelector("#leader-name").textContent = leader[0];
  document.querySelector("#leader-detail").textContent = leader[1];
  document.querySelector("#leader-avatar").textContent = leader[2];
  document.querySelector("#leader-value").textContent = leader[3];
  document.querySelector("#leader-unit").textContent = unitLabels[stat];
  document.querySelector("#leader-tag").textContent = `★ ${selected.label} leader`;

  list.replaceChildren(...runnersUp.map((player, index) => {
    const row = document.createElement("article");
    row.className = "leader-row";

    const rank = document.createElement("span");
    rank.className = "row-rank";
    rank.textContent = String(index + 2).padStart(2, "0");

    const avatar = document.createElement("span");
    avatar.className = "avatar row-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = player[2];

    const identity = document.createElement("span");
    const name = document.createElement("span");
    name.className = "row-name";
    name.textContent = player[0];
    const detail = document.createElement("span");
    detail.className = "row-detail";
    detail.textContent = player[1];
    identity.append(name, detail);

    const statValue = document.createElement("span");
    statValue.className = "row-stat";
    const value = document.createElement("span");
    value.className = "row-value";
    value.textContent = player[3];
    const label = document.createElement("span");
    label.className = "row-label";
    label.textContent = unitLabels[stat];
    statValue.append(value, label);

    row.append(rank, avatar, identity, statValue);
    return row;
  }));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

document.querySelectorAll("[data-stat]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-stat]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderLeaderboard(button.dataset.stat);
  });
});

document.querySelectorAll("[data-scope]").forEach((button) => {
  button.addEventListener("click", () => {
    activeScope = button.dataset.scope;
    document.querySelectorAll("[data-scope]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderLeaderboard(document.querySelector('[data-stat][aria-pressed="true"]').dataset.stat);
    showToast(`${activeScope} view selected · Demo content only`);
  });
});

document.querySelectorAll("[data-nav]").forEach((button) => {
  button.addEventListener("click", () => {
    const destination = button.dataset.nav;
    if (destination === "Fixtures" || destination === "Table" || destination === "News" || destination === "Stats") {
      showPage(destination);
    } else {
      showToast(`${destination} is a preview destination`);
    }
  });
});

document.querySelector("#season").addEventListener("change", (event) => {
  showToast(`${event.target.value} selected · Demo content only`);
});

renderLeaderboard("goals");
let activeTableMode = "full";
let showFullStandings = false;
let followedClubTimer;
renderStandings();

function showPage(destination) {
  const isFixtures = destination === "Fixtures";
  const isStandings = destination === "Table";
  const isNews = destination === "News";
  document.body.classList.toggle("is-standings", isStandings);
  document.querySelector("#fixture-page").hidden = !isFixtures;
  document.querySelector("#standings-page").hidden = !isStandings;
  document.querySelector("#news-page").hidden = !isNews;
  document.querySelector("#stats-page").hidden = isNews || isFixtures || isStandings;
  document.title = `${isFixtures ? "Fixtures" : isStandings ? "Table" : isNews ? "News" : "Stats & Analytics"} | UPL Digital`;
  document.querySelectorAll("[data-nav]").forEach((button) => {
    const active = button.dataset.nav === destination;
    if (button.classList.contains("nav-link") || button.classList.contains("bottom-link")) {
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  });
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
}

function renderStandings(mode = activeTableMode) {
  const table = document.querySelector("#standings-table");
  const rows = document.querySelector("#standings-rows");
  const rankByForm = (form) => [...form].reduce((score, result) => score + (result === "W" ? 3 : result === "D" ? 1 : 0), 0);
  const ordered = [...standingsData];
  if (mode === "home" || mode === "away") {
    ordered.sort((first, second) => second[mode][2] - first[mode][2] || second[mode][1] - first[mode][1]);
  } else if (mode === "form") {
    ordered.sort((first, second) => rankByForm(second.full[3]) - rankByForm(first.full[3]) || second.full[2] - first.full[2]);
  }
  const visible = showFullStandings ? ordered : ordered.slice(0, 10);
  table.dataset.mode = mode;
  rows.replaceChildren(...visible.map((team, index) => {
    const values = mode === "home" || mode === "away" ? team[mode] : team.full;
    const [played, difference, points, form] = values;
    const row = document.createElement("div");
    row.className = "standings-row";
    row.setAttribute("role", "row");
    row.dataset.club = team.club;
    if (team.club === "SC Villa") row.id = "sc-villa-row";
    if (team.placeholder) row.classList.add("is-placeholder");
    if (mode === "full" && !team.placeholder && index === 0) row.classList.add("zone-champions");
    else if (mode === "full" && !team.placeholder && index === 1) row.classList.add("zone-confederation");
    else if (mode === "full" && index >= 13) row.classList.add("zone-relegation");

    const addCell = (className, text) => {
      const cell = document.createElement("span");
      cell.className = className;
      cell.setAttribute("role", "cell");
      cell.textContent = text;
      row.append(cell);
      return cell;
    };
    addCell("stand-pos", String(index + 1));

    const clubCell = document.createElement("span");
    clubCell.className = "stand-club";
    clubCell.setAttribute("role", "cell");
    const crest = document.createElement("span");
    crest.className = "stand-crest";
    crest.setAttribute("aria-hidden", "true");
    crest.textContent = team.short;
    const clubName = document.createElement("span");
    clubName.className = "stand-club-name";
    clubName.textContent = team.club;
    clubCell.append(crest, clubName);
    if (team.club === "SC Villa") {
      const favorite = document.createElement("span");
      favorite.className = "stand-favorite";
      favorite.setAttribute("aria-label", "Followed club");
      favorite.textContent = "★";
      clubCell.append(favorite);
    }
    row.append(clubCell);

    addCell("stand-played", String(played));
    addCell("stand-difference", difference > 0 ? `+${difference}` : String(difference));
    addCell("stand-points", String(points));
    const formCell = addCell("stand-form", "");
    formCell.setAttribute("aria-label", `Recent form: ${[...form].join(", ")}`);
    [...form].forEach((result) => {
      const marker = document.createElement("span");
      marker.className = `form-result form-result--${result.toLowerCase()}`;
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = result;
      formCell.append(marker);
    });
    return row;
  }));
  const expandButton = document.querySelector('[data-action="expand-standings"]');
  expandButton.setAttribute("aria-expanded", String(showFullStandings));
  expandButton.querySelector("span").textContent = showFullStandings ? "Show Top 10" : "View Full 16-Team Table";
  expandButton.querySelector(".expand-arrow").textContent = showFullStandings ? "⌃" : "⌄";
}

document.querySelectorAll("[data-table-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    activeTableMode = button.dataset.tableMode;
    document.querySelectorAll("[data-table-mode]").forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    renderStandings();
  });
});

document.querySelector('[data-action="expand-standings"]').addEventListener("click", () => {
  showFullStandings = !showFullStandings;
  renderStandings();
});

document.querySelector('[data-action="follow-club"]').addEventListener("click", () => {
  const row = document.querySelector("#sc-villa-row");
  if (!row) {
    showFullStandings = true;
    activeTableMode = "full";
    document.querySelectorAll("[data-table-mode]").forEach((tab) => {
      const selected = tab.dataset.tableMode === "full";
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    renderStandings();
  }
  const followedRow = document.querySelector("#sc-villa-row");
  followedRow.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  followedRow.classList.add("is-followed");
  window.clearTimeout(followedClubTimer);
  followedClubTimer = window.setTimeout(() => followedRow.classList.remove("is-followed"), 1800);
});

document.querySelector('[data-action="standings-season"]').addEventListener("click", () => {
  showToast("Only the supplied 2024/25 standings sample is available.");
});

let selectedFixtureDay = "today";
let selectedFixtureClub = "all";

function updateFixtureView() {
  const showSchedule = selectedFixtureDay !== "yesterday";
  const livePulse = document.querySelector("#live-pulse");
  const liveClubMatches = selectedFixtureClub === "all" || ["SC Villa", "Vipers SC"].includes(selectedFixtureClub);
  livePulse.hidden = selectedFixtureDay !== "today" || !liveClubMatches;

  let visibleMatches = 0;
  document.querySelectorAll(".fixture-card").forEach((card) => {
    const hasClub = selectedFixtureClub === "all"
      || card.dataset.home === selectedFixtureClub
      || card.dataset.away === selectedFixtureClub;
    const visible = showSchedule && hasClub;
    card.hidden = !visible;
    if (visible) visibleMatches += 1;
  });

  const emptyState = document.querySelector("#fixture-empty");
  emptyState.hidden = visibleMatches > 0;
  emptyState.textContent = selectedFixtureDay === "yesterday"
    ? "No sample fixtures are listed for yesterday."
    : "No sample fixtures are listed for this club.";
  document.querySelector("#match-count").textContent = `${visibleMatches} ${visibleMatches === 1 ? "Match" : "Matches"}`;
  document.querySelector("#fixture-list-title").innerHTML = selectedFixtureDay === "yesterday"
    ? "THURSDAY 20<br>FEBRUARY"
    : "SATURDAY 22<br>FEBRUARY";
}

document.querySelectorAll("[data-fixture-day]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedFixtureDay = button.dataset.fixtureDay;
    document.querySelectorAll("[data-fixture-day]").forEach((dayButton) => {
      const selected = dayButton === button;
      dayButton.classList.toggle("is-active", selected);
      dayButton.setAttribute("aria-pressed", String(selected));
    });
    updateFixtureView();
  });
});

document.querySelector("#club-filter").addEventListener("change", (event) => {
  selectedFixtureClub = event.currentTarget.value;
  updateFixtureView();
});

document.querySelectorAll("[data-matchday-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const number = document.querySelector("#matchday-number");
    const next = Math.min(30, Math.max(1, Number(number.textContent) + Number(button.dataset.matchdayStep)));
    number.textContent = next;
    showToast(`Matchday ${next} selected · Fixture data is a preview`);
  });
});

document.querySelectorAll("[data-fixture-action], [data-preview-match]").forEach((button) => {
  button.addEventListener("click", () => {
    const match = button.dataset.previewMatch;
    showToast(match
      ? `${match} · Match preview is not connected yet.`
      : "Broadcast links will be available when fixture data is connected.");
  });
});

function renderLatestNews(category = activeNewsFilter) {
  const stories = category === "All news"
    ? newsStories
    : newsStories.filter((story) => story.category === category);
  const latestList = document.querySelector("#latest-list");
  if (!stories.length) {
    latestList.innerHTML = `<div class="empty-state"><strong>No ${category.toLowerCase()} yet</strong>Approved stories in this category will appear here.</div>`;
    return;
  }
  latestList.innerHTML = stories.map((story) => `
    <article class="latest-story" data-story-id="${story.id}" tabindex="0" aria-label="Read sample story: ${story.title}">
      <div class="latest-thumb ${story.art}" role="img" aria-label="Illustrative editorial artwork">
        <span class="thumb-tag">${story.category}</span>
      </div>
      <div class="latest-info">
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
        <small>${story.published} · ${story.readTime} · Sample content</small>
      </div>
      <button class="bookmark-button" type="button" aria-label="Bookmark ${story.title}" aria-pressed="false" data-bookmark-story="${story.id}">♧</button>
    </article>`).join("");
}

function openArticle(story, category = story.category) {
  const dialog = document.querySelector("#article-dialog");
  document.querySelector("#dialog-category").textContent = category.toUpperCase();
  document.querySelector("#dialog-title").textContent = story.title;
  document.querySelector("#dialog-body").textContent = story.body;
  dialog.showModal();
}

document.querySelectorAll("[data-news-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    activeNewsFilter = button.dataset.newsFilter;
    document.querySelectorAll("[data-news-filter]").forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderLatestNews();
    updateFixtureView();
  });
});

document.querySelector("#featured-story").addEventListener("click", (event) => {
  if (event.target.closest("[data-bookmark], [data-share]")) return;
  openArticle(featuredStory, featuredStory.category);
});
document.querySelector("#featured-story").addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && !event.target.closest("[data-bookmark], [data-share]")) {
    event.preventDefault();
    openArticle(featuredStory, featuredStory.category);
  }
});

document.querySelector("#latest-list").addEventListener("click", (event) => {
  const bookmark = event.target.closest("[data-bookmark-story]");
  if (bookmark) {
    const saved = bookmark.classList.toggle("is-saved");
    bookmark.setAttribute("aria-pressed", String(saved));
    showToast(saved ? "Story bookmarked in this preview." : "Bookmark removed.");
    return;
  }
  const storyCard = event.target.closest("[data-story-id]");
  if (storyCard) {
    const story = newsStories.find((item) => item.id === storyCard.dataset.storyId);
    if (story) openArticle(story);
  }
});

document.querySelector("#latest-list").addEventListener("keydown", (event) => {
  if ((event.key !== "Enter" && event.key !== " ") || event.target.closest("[data-bookmark-story]")) return;
  const storyCard = event.target.closest("[data-story-id]");
  if (!storyCard) return;
  event.preventDefault();
  const story = newsStories.find((item) => item.id === storyCard.dataset.storyId);
  if (story) openArticle(story);
});

document.querySelectorAll("[data-share]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    showToast("Sharing will be available when articles have public links.");
  });
});

document.querySelectorAll('[data-action="radio"], [data-action="highlight-play"], [data-action="highlights"]').forEach((button) => {
  button.addEventListener("click", () => showToast("Audio and video playback are preview-only in this design."));
});

document.querySelectorAll("[data-poll-option]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPollOption = button.dataset.pollOption;
    document.querySelectorAll("[data-poll-option]").forEach((option) => {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
  });
});

document.querySelector('[data-action="vote"]').addEventListener("click", () => {
  showToast(`Demo choice selected: ${selectedPollOption}. No real vote was recorded.`);
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Thanks! Newsletter signup is a demo and no email was saved.");
  event.currentTarget.reset();
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  document.querySelector("#article-dialog").close();
});
document.querySelector("#article-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

renderLatestNews();
