const T = DATA.terms,
  C = DATA.chapters,
  Q = C.flatMap((c) => c.questions.map((q) => ({ ...q, chapter: c.n }))),
  TE = DATA.teacher;
const $ = (s) => document.getElementById(s),
  E = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (x) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[x],
    ),
  sh = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  uniq = (a) => {
    let set = new Set();
    return a.filter((x) => !set.has(x.root) && set.add(x.root));
  };
const KEY = "psykologi-svenska-72-v1",
  def = () => ({
    version: 1,
    points: 0,
    attempts: 0,
    right: 0,
    seen: {},
    records: {},
    explained: {},
    pending: {},
    usage: {},
    calm: false,
    clock: 0,
  });
let S = def();
function valid(s) {
  return (
    !!s &&
    s.version === 1 &&
    Number.isFinite(s.points) &&
    ["seen", "records", "explained", "pending", "usage"].every(
      (k) => s[k] && typeof s[k] === "object" && !Array.isArray(s[k]),
    )
  );
}
try {
  let s = JSON.parse(localStorage.getItem(KEY) || "null");
  if (valid(s)) S = { ...def(), ...s };
} catch (e) {}
let storageOK = true;
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    storageOK = true;
  } catch (e) {
    storageOK = false;
  }
}
function calm() {
  document.body.classList.toggle("calm", !!S.calm);
  $("calm").setAttribute("aria-pressed", String(!!S.calm));
  $("calm").textContent = S.calm ? "Rörelse av" : "Lugn";
}
calm();
const MODES = [
  [
    "quick",
    "⚡",
    "Snabbspår",
    "3 steg: känna igen, förklara, repetera",
    "Börja här",
  ],
  [
    "flash",
    "▤",
    "Vändkort",
    "Försök minnas definitionen innan du vänder kortet",
    "Lätt repetition",
  ],
  [
    "review",
    "↻",
    "Repetition av förklarade begrepp",
    "Testa det du redan har förklarat",
    "Befäst kunskapen",
  ],
  [
    "chapter",
    "▥",
    "Kapitelträning",
    "18 kapitel, frågor och längre svar",
    "Förstå teorierna",
  ],
  [
    "flight",
    "✈",
    "Flygskolan",
    "Styr planet till rätt definition",
    "När du vill ha variation",
  ],
  [
    "pairs",
    "◈",
    "Begreppspar",
    "Para ihop begrepp med deras definitioner",
    "Spela en stund",
  ],
  [
    "deep",
    "✦",
    "Fördjupningsspår",
    "5 steg från igenkänning till repetition",
    "Träna på tillämpning",
  ],
  [
    "exam",
    "✓",
    "Övningsprov",
    "Flervalsfrågor, facit först efter provet",
    "Mät kunskapen",
  ],
  [
    "library",
    "☰",
    "Alla begrepp",
    "Sök, filtrera och läs alla 251 begrepp",
    "Slå upp",
  ],
  [
    "teacherMC",
    "★",
    "Provfokus: flervalsfrågor",
    "39 frågor från de viktigaste anteckningarna",
    "P0",
  ],
  [
    "teacherOpen",
    "✎",
    "Provfokus: öppna frågor",
    "15 frågor med modellsvar",
    "P0",
  ],
  [
    "chapterRead",
    "▣",
    "Kapitelöversikt",
    "Läs sammanfattningar och modellsvar",
    "Alla 18 kapitel",
  ],
  [
    "recognize",
    "?",
    "Begreppstest",
    "Välj rätt begrepp utifrån definitionen",
    "Snabbtest",
  ],
  [
    "type",
    "⌨",
    "Skriv begreppet",
    "Skriv rätt term utan alternativ",
    "Aktiv återkallning",
  ],
  [
    "explain",
    "✎",
    "Förklara begrepp",
    "Svara med egna ord och jämför med modellsvaret",
    "Aktiv återkallning",
  ],
];
MODES.push(
  [
    "apply",
    "✧",
    "Tillämpa begrepp",
    "Förklara och ge ett konkret exempel",
    "Tillämpning",
  ],
  [
    "compare",
    "⇄",
    "Jämför begrepp",
    "Skilj närliggande begrepp åt",
    "Förstå skillnader",
  ],
  [
    "weak",
    "↻",
    "Repetera svåra begrepp",
    "Tidigare fel från begreppsträningen",
    "Riktad repetition",
  ],
  [
    "chapterMC",
    "▥",
    "Kapitel: flervalsfrågor",
    "Teorier och undersökningar",
    "Igenkänning",
  ],
  [
    "chapterOpen",
    "✎",
    "Kapitel: öppna frågor",
    "Motivera dina svar med egna ord",
    "Provsvar",
  ],
  [
    "chapterWeak",
    "↻",
    "Kapitel: repetera fel",
    "Gå tillbaka till svåra kapitelfrågor",
    "Riktad repetition",
  ],
  [
    "teacherNotes",
    "★",
    "Egna anteckningar",
    "Sammanfattningar med provfokus",
    "P0",
  ],
  [
    "conceptExam",
    "✓",
    "Begreppsprov",
    "Flerval utan facit under provet",
    "Mät kunskapen",
  ],
);
MODES.push(["chapterQuick", "⚡", "Kapitelkoll", "Upp till fem frågor med facit direkt", "Kort övning"]);
const chapterModes = [
    "chapterQuick",
    "chapter",
    "chapterMC",
    "chapterOpen",
    "chapterWeak",
    "exam",
  ],
  isExamMode = (m) => m === "exam" || m === "conceptExam",
  isRead = (m) => ["library", "chapterRead", "teacherNotes"].includes(m),
  isTaskMode = (m) =>
    chapterModes.includes(m) || m === "teacherMC" || m === "teacherOpen";
const modes = Object.fromEntries(MODES.map((m) => [m[0], m]));
const AREAS = [
  ["0", "P0", "Egna anteckningar"],
  ["1", "P1", "Kärninnehåll i presentationerna"],
  ["2", "P2", "Övrig lärobokstext"],
  ["01", "P0 + P1", "De viktigaste delarna"],
  ["all", "Alla", "Hela kursen"],
];
let mode = null,
  scope = "0",
  chapter = "all",
  length = 25,
  view = "home",
  run = null,
  pair = null,
  toastTimer = 0,
  confFrame = 0,
  roundSerial = 0;
function show(html, where = "app") {
  $(where).innerHTML = html;
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: "instant" });
}
function page(html, v) {
  view = v;
  show(html);
  scrollTop();
}
function toast(msg) {
  let t = $("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 1300);
}
function burst(big = false) {
  if (S.calm || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  cancelAnimationFrame(confFrame);
  const c = $("confetti"),
    ctx = c.getContext("2d"),
    d = Math.min(devicePixelRatio || 1, 2),
    w = innerWidth,
    h = innerHeight;
  c.width = w * d;
  c.height = h * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  let p = Array.from({ length: big ? 110 : 30 }, (_, i) => ({
      x: w * 0.5,
      y: h * 0.35,
      vx: (Math.random() - 0.5) * (big ? 17 : 10),
      vy: -Math.random() * 10 - 3,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3,
      c: ["#a285fc", "#f6c95f", "#4ecb99", "#ed83b2", "#72a6ff"][i % 5],
    })),
    f = 0;
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const x of p) {
      x.x += x.vx;
      x.y += x.vy;
      x.vy += 0.23;
      x.r += x.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - f / 58);
      ctx.translate(x.x, x.y);
      ctx.rotate(x.r);
      ctx.fillStyle = x.c;
      ctx.fillRect(-4, -3, 8, 7);
      ctx.restore();
    }
    if (++f < 58) confFrame = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, w, h);
  }
  tick();
}
function reward(ok, streak) {
  if (!ok) return;
  toast(
    streak > 0 && streak % 5 === 0
      ? `${streak} rätt i rad! ✦`
      : "Rätt! +1 poäng ✦",
  );
  burst(streak > 0 && streak % 5 === 0);
  const p = $("app").querySelector(".panel");
  if (p) {
    p.classList.remove("celebrate");
    void p.offsetWidth;
    p.classList.add("celebrate");
  }
}
const inside = (p) =>
  scope === "all" || (scope === "01" && p < 2) || String(p) === scope;
const terms = () => uniq(T.filter((t) => inside(t.p)));
const chapterQs = () =>
  Q.filter(
    (q) => inside(q.p) && (chapter === "all" || String(q.chapter) === chapter),
  );
const stamp = (t) => {
  if (!t) return;
  S.clock = Math.max(Date.now(), S.clock + 1);
  S.seen[t.root] = S.clock;
  save();
};
const last = (t) => S.seen[t.root] || 0;
const rec = (m, id) =>
  S.records[m + ":" + id] || {
    stage: 0,
    attempts: 0,
    right: 0,
    wrong: 0,
    last: 0,
  };
const TRACK_STAGES = {
  quick: [
    ["mc", "Flervalsfrågor"],
    ["explain", "Förklara"],
    ["explain", "Repetera"],
  ],
  deep: [
    ["mc", "Flervalsfrågor"],
    ["type", "Skriv begreppet"],
    ["explain", "Förklara"],
    ["apply", "Tillämpa"],
    ["explain", "Repetera"],
  ],
};
const maxStage = (m) => TRACK_STAGES[m]?.length ?? 1;
function ordered(ts, m) {
  return sh(ts).sort((a, b) => {
    let aa = S.explained[a.root] ? 1 : 0,
      bb = S.explained[b.root] ? 1 : 0;
    return (
      (TRACK_STAGES[m]
        ? Number(rec(m, b.root).stage > 0) - Number(rec(m, a.root).stage > 0)
        : 0) ||
      aa - bb ||
      last(a) - last(b) ||
      (scope === "all" || scope === "01" ? a.p - b.p : 0)
    );
  });
}

const HOME_SECTIONS = [
  [
    "Begreppsträning",
    [
      "quick",
      "flash",
      "deep",
      "recognize",
      "type",
      "explain",
      "apply",
      "compare",
    ],
  ],
  [
    "Kapitel och prov",
    [
      "chapter",
      "chapterMC",
      "chapterOpen",
      "exam",
      "conceptExam",
      "teacherMC",
      "teacherOpen",
    ],
  ],
  ["Läs och slå upp", ["library", "chapterRead", "teacherNotes"]],
  ["Repetition och spel", ["review", "weak", "chapterWeak", "pairs", "flight"]],
];

function tile(m) {
  return `<button class="tile" data-mode="${m[0]}">
    <span class="ico" aria-hidden="true">${m[1]}</span>
    <strong>${E(m[2])}</strong>
    <small>${E(m[3])}</small>
  </button>`;
}

const STUDY_PATH = [
  [
    "teacherNotes",
    "Börja med provfokus",
    "Läs dina anteckningar (P0). Välj några begrepp du vill kunna förklara.",
  ],
  [
    "quick",
    "Snabbspår · 3 nivåer",
    "Börja med flerval och träna sedan på att förklara samma begrepp ur minnet.",
  ],
  [
    "review",
    "Bara repetition",
    "Öva på begrepp som du tidigare har förklarat med egna ord.",
  ],
  [
    "deep",
    "Fördjupningsspår · 5 nivåer",
    "Träna också på att skriva rätt begrepp och använda det i ett eget exempel.",
  ],
  [
    "exam",
    "Gör ett övningsprov",
    "När grunderna sitter, testa ett kapitel och gå igenom det du missade.",
  ],
];

function trackSteps(key) {
  const stages = TRACK_STAGES[key];
  if (!stages) return "";
  return `<span class="track-steps">${stages
    .map(([, label], index) => `<span>${index + 1}. ${E(label)}</span>`)
    .join("")}</span>`;
}

const BUDDY_TIPS = [
  "Hej, jag heter Blixt! Börja med provfokus och välj tre begrepp som du vill kunna förklara.",
  "Vänd på frågan: kan du hitta på ett exempel där begreppet verkligen behövs?",
  "Stäng anteckningarna en stund. Vad kan du förklara ur minnet?",
  "Fel svar? Försök förklara samma idé igen efter några andra frågor.",
  "Träna en kort stund idag och återkom en annan dag. Då får minnet jobba igen.",
  "Kan du förklara begreppet för någon med en enda mening? Låtsas att jag lyssnar!",
];

function buddyFace() {
  return '<span class="buddy-face" aria-hidden="true"><i></i><i></i><b></b></span>';
}

const VARIETY_MODES = [
  [
    "flash",
    "Vill du träna snabbt?",
    "Försök minnas definitionen innan du vänder på kortet.",
  ],
  ["pairs", "Vill du spela?", "Matcha varje begrepp med rätt definition."],
  [
    "flight",
    "Vill du ha mer fart?",
    "Styr planet mot rätt svar i din egen takt.",
  ],
  [
    "apply",
    "Vill du göra det mer konkret?",
    "Hitta på ett eget exempel från din vardag.",
  ],
];

function varietyOptions(currentMode) {
  return `<p class="variation-note">Byt till en annan övning, eller ta en kort paus och försök sedan förklara ett begrepp högt.</p>
    <ul class="variation-options">
      ${VARIETY_MODES.filter(([key]) => key !== currentMode)
        .map(
          ([
            key,
            prompt,
            description,
          ]) => `<li><button data-variety-mode="${key}">
          <span class="variation-icon" aria-hidden="true">${modes[key][1]}</span>
          <span class="variation-choice"><small>${E(prompt)}</small><strong>${E(modes[key][2])}</strong><small>${E(description)}</small></span>
          <span class="mode-arrow" aria-hidden="true">→</span>
        </button></li>`,
        )
        .join("")}
    </ul>`;
}

function roundVariety() {
  return `<details class="variation round-variation" id="variety"><summary>Börjar det bli tråkigt? Byt övning</summary>${varietyOptions(mode)}</details>`;
}

function bindVariety() {
  document.querySelectorAll("[data-variety-mode]").forEach((button) => {
    button.onclick = () => {
      if (
        (view === "round" || view === "pairs") &&
        !confirm("Byta träningssätt? Sparade framsteg finns kvar.")
      )
        return;
      configure(button.dataset.varietyMode);
    };
  });
}

function modeSection(title, keys) {
  return `<details class="mode-group">
    <summary>${E(title)}</summary>
    <ul class="mode-list">${keys
      .map((key) => {
        const m = modes[key];
        return `<li><button data-mode="${key}">
          <span aria-hidden="true" class="mode-icon">${m[1]}</span>
          <span><strong>${E(m[2])}</strong><small>${E(m[3])}</small></span>
          <span aria-hidden="true" class="mode-arrow">→</span>
        </button></li>`;
      })
      .join("")}</ul>
  </details>`;
}

function bindModes() {
  document
    .querySelectorAll("[data-mode]")
    .forEach((b) => (b.onclick = () => configure(b.dataset.mode)));
}

let chapterPreviousScope = null;
function home() {
  if (chapterPreviousScope !== null) {
    scope = chapterPreviousScope;
    chapterPreviousScope = null;
  }
  run = null;
  pair = null;
  mode = null;
  roundSerial++;
  const nextStep = S.usage.teacherNotes ? "quick" : "teacherNotes";
  const explainedCount = uniq(T).filter(
    (term) => S.explained[term.root],
  ).length;
  page(
    `<section class="hero">
      <div class="hero-intro">
        <h1>Studera psykologi</h1>
        <p>Läs, träna ur minnet och testa dina färdigheter. Börja med provfokus om du är ny här.</p>
        <a class="hero-start" href="#study-path">Välj hur du vill träna <span aria-hidden="true">↓</span></a>
      </div>
      <div class="buddy">
        <button class="buddy-button" id="buddy-tip" aria-label="Få ett nytt studietips av Blixt">
          ${buddyFace()}
          <span>Nytt tips ↻</span>
        </button>
        <p class="buddy-speech" id="buddy-speech" aria-live="polite">${E(BUDDY_TIPS[0])}</p>
      </div>
    </section>
    ${chapterCheckPanel()}
    <section class="section" id="study-path" tabindex="-1">
      <h2 class="section-head">Välj ditt studiespår</h2>
      <p class="study-intro">När du klarar en nivå går begreppet vidare till nästa nivå i nästa omgång.</p>
      <ol class="study-path">${STUDY_PATH.map(
        ([key, title, desc]) => `<li>
        <button class="path-step${key === nextStep ? " recommended" : ""}" data-mode="${key}">
          <span class="step-number" aria-hidden="true">${modes[key][1]}</span>
          <span class="step-text">
            <strong>${E(title)}</strong>
            <small>${E(desc)}${key === "review" ? ` · ${explainedCount} begrepp redo` : ""}</small>
            ${trackSteps(key)}
          </span>
          ${key === nextStep ? '<span class="step-label">Förslag</span>' : ""}
          <span class="mode-arrow" aria-hidden="true">→</span>
        </button>
      </li>`,
      ).join("")}</ol>
    </section>
    <section class="section variation" aria-labelledby="variation-title">
      <div class="catalog-heading">
        <h2 class="section-head" id="variation-title">Börjar det bli tråkigt?</h2>
        <button class="secondary surprise" id="surprise"><span aria-hidden="true">✦</span> Överraska mig</button>
      </div>
      ${varietyOptions()}
    </section>
    <section class="section">
      <h2 class="section-head">Alla övningar och allt material</h2>
      <div class="mode-groups">
        ${HOME_SECTIONS.map(([title, keys]) => modeSection(title, keys)).join("")}
      </div>
    </section>`,
    "home",
  );
  bindModes();
  bindVariety();
  bindChapterCheck();
  let tipIndex = 0;
  $("buddy-tip").onclick = () => {
    tipIndex = (tipIndex + 1) % BUDDY_TIPS.length;
    $("buddy-speech").textContent = BUDDY_TIPS[tipIndex];
    const face = $("buddy-tip").querySelector(".buddy-face");
    face.classList.remove("buddy-hop");
    void face.offsetWidth;
    face.classList.add("buddy-hop");
  };
  $("surprise").onclick = () => configure(sh(["flash", "pairs", "flight"])[0]);
}

function chapterCheckPanel() {
  const match = /^#kapitel=([1-9][0-9]?)$/.exec(location.hash);
  const preset = C.find((c) => String(c.n) === match?.[1]);
  return `<section class="section chapter-check" id="kapitelkoll" aria-labelledby="chapter-check-title">
    <span class="tag">⚡ Kort övning</span>
    <h2 id="chapter-check-title" tabindex="-1">Kapitelkoll</h2>
    <p class="muted">Välj ett kapitel och träna på upp till fem flervalsfrågor med facit direkt.</p>
    <div class="chapter-check-controls">
      <label for="quick-chapter">Kapitel<select id="quick-chapter">${C.map((c) =>
        `<option value="${c.n}"${c === preset ? " selected" : ""}>${c.n}. ${E(c.title)}</option>`,
      ).join("")}</select></label>
      <button class="primary" id="chapter-start">Starta kapitelkollen</button>
      <button class="ghost" id="chapter-share">Kopiera kapitellänk</button>
    </div>
    <p class="muted"><small>Länken öppnar det valda kapitlet. Den innehåller inga svar eller resultat.</small></p>
    <label id="chapter-link-field" for="chapter-link" hidden>Kopiera länken manuellt<input id="chapter-link" type="url" readonly></label>
    <p class="muted" id="chapter-status" role="status"></p>
  </section>`;
}
function bindChapterCheck() {
  const select = $("quick-chapter");
  const field = $("chapter-link-field");
  const status = $("chapter-status");
  const clearLink = () => {
    field.hidden = true;
    status.textContent = "";
  };
  select.onchange = clearLink;
  $("chapter-start").onclick = () => {
    chapterPreviousScope = scope;
    mode = "chapterQuick";
    scope = "all";
    chapter = select.value;
    length = 5;
    launch();
  };
  $("chapter-share").onclick = async () => {
    const value = select.value;
    const url = new URL(location.pathname, location.origin);
    url.hash = "kapitel=" + value;
    try {
      await navigator.clipboard.writeText(url.href);
      if (select.isConnected && select.value === value) {
        field.hidden = true;
        status.textContent = "Kapitellänken är kopierad.";
      }
    } catch {
      if (!select.isConnected || select.value !== value) return;
      $("chapter-link").value = url.href;
      field.hidden = false;
      $("chapter-link").focus();
      $("chapter-link").select();
      status.textContent = "Markera och kopiera länken.";
    }
  };
}
function goToLinkedChapter() {
  const match = /^#kapitel=([1-9][0-9]?)$/.exec(location.hash);
  if (!match || !C.some((c) => String(c.n) === match[1])) return;
  if (view === "round" && run && !run.finished &&
      !confirm("Avsluta omgången och öppna kapitellänken?")) return;
  home();
  $("chapter-check-title").focus();
  $("kapitelkoll").scrollIntoView();
}
function configure(m) {
  if (!modes[m]) return;
  if (chapterPreviousScope !== null) {
    scope = chapterPreviousScope;
    chapterPreviousScope = null;
  }
  run = null;
  pair = null;
  roundSerial++;
  mode = m;
  scope = m.startsWith("teacher") ? "0" : scope;
  chapter = "all";
  let a = modes[m],
    only = m.startsWith("teacher");
  page(
    `<section class="panel stack"><div class="row between"><span class="tag">${a[1]} ${E(a[4])}</span><button class="ghost" id="back">← Tillbaka</button></div><h2>${E(a[2])}</h2><p class="muted">${E(a[3])}</p>${trackSteps(m)}<h3>Välj studieområde</h3><div class="scope-grid">${AREAS.filter(
      (x) => !only || x[0] === "0",
    )
      .map(
        (x) =>
          `<button class="scope${scope === x[0] ? " selected" : ""}" data-area="${x[0]}" aria-pressed="${scope === x[0]}"><strong>${x[1]}</strong><small>${x[2]}</small></button>`,
      )
      .join(
        "",
      )}</div>${chapterModes.includes(m) || m === "chapterRead" ? `<label>Kapitel<select id="chap"><option value="all">Alla 18 kapitel</option>${C.map((c) => `<option value="${c.n}">${c.n}. ${E(c.title)}</option>`).join("")}</select></label>` : ""}${isRead(m) ? "" : `<label>Omgångens längd<select id="len">${(isExamMode(m) ? [10, 20, 30, 50] : m === "pairs" ? [4, 8, 12, 20] : m.startsWith("teacher") ? [10, 20, 39, 54] : [10, 20, 25, 30, 50]).map((n) => `<option value="${n}" ${n === (isExamMode(m) ? 30 : m === "pairs" ? 12 : m.startsWith("teacher") ? 39 : 25) ? "selected" : ""}>${n}</option>`).join("")}</select></label>`}<p id="avail" class="muted"></p>${m === "review" ? '<details><summary>Visa mina förklarade begrepp</summary><div id="reviewList"></div></details>' : ""}<button class="primary" id="launch">${isRead(m) ? "Visa innehåll" : "Starta omgången →"}</button></section>`,
    "setup",
  );
  $("back").onclick = home;
  document.querySelectorAll("[data-area]").forEach(
    (b) =>
      (b.onclick = () => {
        scope = b.dataset.area;
        document.querySelectorAll("[data-area]").forEach((x) => {
          x.classList.toggle("selected", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        countSetup();
      }),
  );
  if ($("chap"))
    $("chap").onchange = () => {
      chapter = $("chap").value;
      countSetup();
    };
  $("launch").onclick = () => {
    length = Number($("len")?.value || 25);
    launch();
  };
  countSetup();
}
function taskPool(m) {
  let qs = m.startsWith("teacher")
    ? TE.filter((q) =>
        m === "teacherMC" ? q.options.length : !q.options.length,
      )
    : chapterQs();
  if (m === "chapterMC" || m === "chapterQuick" || m === "exam")
    qs = qs.filter((q) => q.options.length);
  if (m === "chapterOpen") qs = qs.filter((q) => !q.options.length);
  if (m === "chapterWeak")
    qs = qs.filter((q) =>
      ["chapter", "chapterMC", "chapterOpen", "chapterWeak", "chapterQuick"].some(
        (k) => rec(k, q.id).wrong > 0,
      ),
    );
  return qs;
}
function termPool(m) {
  let ts = terms();
  if (m === "review") ts = ts.filter((t) => S.explained[t.root]);
  if (m === "weak")
    ts = ts.filter((t) =>
      [
        "quick",
        "deep",
        "flash",
        "flight",
        "recognize",
        "type",
        "explain",
        "apply",
        "compare",
        "weak",
      ].some((k) => rec(k, t.root).wrong > 0),
    );
  if (m === "quick" || m === "deep")
    ts = ts.filter((t) => rec(m, t.root).stage < maxStage(m));
  return ts;
}
function countSetup() {
  let n =
    mode === "teacherNotes"
      ? NOTES.length
      : mode === "library"
        ? T.filter((t) => inside(t.p)).length
        : isTaskMode(mode)
          ? taskPool(mode).length
          : mode === "chapterRead"
            ? chapterQs().length
            : termPool(mode).length;
  $("avail").textContent =
    `${n} ${isTaskMode(mode) || mode === "chapterRead" ? "frågor" : mode === "teacherNotes" ? "avsnitt" : "begrepp"} i det valda området.`;
  $("launch").disabled =
    !n && !["review", "weak", "chapterWeak", "quick", "deep"].includes(mode);
  if ($("reviewList")) {
    let ts = termPool("review");
    $("reviewList").innerHTML = ts.length
      ? ts
          .map(
            (t) =>
              `<article class="listitem"><div class="row between"><strong>${E(t.term)}</strong><span class="tag">P${t.p}</span></div><p>${E(t.definition)}</p></article>`,
          )
          .join("")
      : '<p class="note">Inga förklarade begrepp i området ännu.</p>';
  }
}
function launch() {
  S.usage[mode] = (S.usage[mode] || 0) + 1;
  save();
  if (mode === "library") return library();
  if (mode === "chapterRead") return readChapters();
  if (mode === "teacherNotes") {
    page(
      `<section class="panel stack">${head("Egna anteckningar", "12 avsnitt med provfokus")}<h2>Det viktigaste · P0</h2>${NOTES.map((n) => `<article class="listitem"><h3>${E(n[0])}. ${E(n[1])}</h3><p>${E(n[2])}</p></article>`).join("")}</section>`,
      "read",
    );
    $("quit").onclick = home;
    return;
  }
  if (mode === "pairs") return startPairs();
  startRun();
}
function head(title, sub, progress) {
  return `<div class="row between"><span class="tag">${E(title)}</span><button class="ghost" id="quit">Avsluta</button></div>${progress !== undefined ? `<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(100, progress))}"><i style="width:${Math.min(100, progress)}%"></i></div>` : ""}<p class="muted">${E(sub)}</p>`;
}
function exitRound() {
  if (
    view === "round" &&
    run &&
    run.count > 0 &&
    !run.finished &&
    !confirm("Avsluta omgången? Dina sparade framsteg finns kvar.")
  )
    return;
  home();
}
function library() {
  const list = T.filter((t) => inside(t.p));
  page(
    `<section class="panel stack">${head("Begreppsbibliotek", `${list.length} begrepp`)}<h2>Alla begrepp i området</h2><input id="search" type="search" placeholder="Sök begrepp eller definition…" aria-label="Sök begrepp"><div id="results"></div></section>`,
    "library",
  );
  $("quit").onclick = home;
  function draw() {
    let q = $("search").value.toLocaleLowerCase("sv").trim(),
      res = list.filter((t) =>
        (t.term + " " + t.definition).toLocaleLowerCase("sv").includes(q),
      );
    show(
      `<p class="note">${res.length} träffar</p>${res.map((t) => `<article class="listitem"><div class="row between"><strong>${E(t.term)}</strong><span class="tag">P${t.p}</span></div><p>${E(t.definition)}</p><small>Snabbspår ${rec("quick", t.root).stage}/3 · Fördjupning ${rec("deep", t.root).stage}/5${S.explained[t.root] ? " · Förklarat ✓" : ""}</small></article>`).join("")}`,
      "results",
    );
  }
  $("search").oninput = draw;
  draw();
}
function readChapters() {
  let list = C.filter((c) => chapter === "all" || String(c.n) === chapter)
    .map((c) => ({ ...c, questions: c.questions.filter((q) => inside(q.p)) }))
    .filter((c) => c.questions.length);
  page(
    `<section class="panel stack">${head("Kapitelöversikt", `${list.length} kapitel`)}<h2>Läs och repetera</h2>${list.map((c) => `<details class="listitem"><summary><strong>${c.n}. ${E(c.title)}</strong> · ${c.questions.length} frågor</summary><p>${E(c.summary)}</p>${c.questions.map((q) => `<div class="feedback"><span class="tag">P${q.p}</span><h3>${E(q.prompt)}</h3><p>${E(q.answer)}</p></div>`).join("")}</details>`).join("")}</section>`,
    "read",
  );
  $("quit").onclick = home;
}
function questionTerm(t, m) {
  let stage = rec(m, t.root).stage,
    kind = "mc",
    prompt = `Vad betyder ${t.term}?`,
    answer = t.definition,
    options = [];
  if (m === "flash") kind = "flash";
  else if (m === "review" || m === "explain" || m === "weak") kind = "explain";
  else if (m === "apply" || m === "compare") kind = "apply";
  else if (m === "type") kind = "type";
  else if (m === "recognize" || m === "conceptExam") {
    kind = "mc";
    prompt = t.definition;
    answer = t.term;
    options = sh([
      answer,
      ...sh(uniq(T.filter((x) => inside(x.p))).filter((x) => x.root !== t.root))
        .slice(0, 3)
        .map((x) => x.term),
    ]);
  } else if (m === "quick" || m === "deep") {
    kind = TRACK_STAGES[m][stage]?.[0] ?? "explain";
    if (kind === "explain")
      prompt =
        stage >= maxStage(m) - 1
          ? `Repetition: förklara ${t.term} med egna ord.`
          : `Förklara ${t.term} med egna ord.`;
    if (kind === "apply")
      prompt = `Förklara ${t.term} och ge ett eget konkret exempel.`;
  }
  if (kind === "type") {
    prompt = `Vilket begrepp beskrivs?\n${t.definition}`;
    answer = t.term;
  }
  if (kind === "explain" && m !== "quick" && m !== "deep")
    prompt = `Förklara ${t.term} med egna ord.`;
  if (m === "apply")
    prompt = `Förklara ${t.term} och ge ett konkret vardagsexempel.`;
  if (m === "compare") {
    let other = sh(terms().filter((x) => x.root !== t.root && x.p === t.p))[0];
    if (other) {
      prompt = `Jämför ${t.term} och ${other.term}. Vad är den centrala skillnaden?`;
      answer = `${t.term}: ${t.definition} ${other.term}: ${other.definition}`;
    }
  }
  if (kind === "mc" && !options.length) {
    const pool = uniq(T.filter((x) => inside(x.p))).filter(
      (x) => x.root !== t.root && x.definition !== t.definition,
    );
    let pref = pool.filter((x) => x.p === t.p);
    let ds = sh(pref).slice(0, 3);
    if (ds.length < 3)
      ds.push(
        ...sh(pool.filter((x) => !ds.includes(x))).slice(0, 3 - ds.length),
      );
    options = sh([answer, ...ds.map((x) => x.definition)]);
  }
  return {
    id: "r" + t.root,
    root: t.root,
    t: t.id,
    p: t.p,
    kind,
    stage,
    prompt,
    answer,
    options,
    term: t.term,
  };
}
function makeTask(q) {
  return {
    ...q,
    kind: q.options.length ? "mc" : "explain",
    options: sh(q.options),
    stage: 0,
  };
}
function pendingKey() {
  return (
    mode + ":" + scope + (chapterModes.includes(mode) ? ":" + chapter : "")
  );
}
function startRun(repeat) {
  roundSerial++;
  let chosen = [],
    pending = S.pending[pendingKey()] || [];
  if (isTaskMode(mode)) {
    let qs = sh(taskPool(mode)).sort((a, b) =>
      isExamMode(mode)
        ? 0
        : (rec(mode, a.id).last || 0) - (rec(mode, b.id).last || 0),
    );
    chosen = qs.slice(0, length).map(makeTask);
  } else {
    chosen = ordered(termPool(mode), mode)
      .slice(0, length)
      .map((t) => questionTerm(t, mode));
  }
  if (repeat) chosen = repeat.map((q) => ({ ...q, options: [...q.options] }));
  if (!isExamMode(mode) && mode !== "chapterQuick" && !repeat) {
    const taskMode = isTaskMode(mode);
    const available = new Map(
      taskMode
        ? taskPool(mode).map((q) => [q.id, q])
        : termPool(mode).map((t) => ["r" + t.root, t]),
    );
    pending = pending
      .filter((q) => q && available.has(q.id) && Array.isArray(q.options))
      .map((q) => {
        const current = available.get(q.id);
        if (taskMode) return makeTask(current);
        if (mode === "compare") return q;
        const variant = T[q.t];
        return questionTerm(
          variant?.root === current.root && inside(variant.p)
            ? variant
            : current,
          mode,
        );
      });
    let ids = new Set(pending.map((q) => q.id));
    chosen = [...pending, ...chosen.filter((q) => !ids.has(q.id))].slice(
      0,
      Math.max(length, pending.length),
    );
  }
  run = {
    mode,
    queue: chosen.map((q) => ({ q, at: 0, retry: false })),
    initial: chosen.length,
    count: 0,
    right: 0,
    streak: 0,
    best: 0,
    results: [],
    locked: false,
    current: null,
    finished: false,
    max: Math.min(chosen.length + 24, Math.max(24, chosen.length * 3)),
    selected: 0,
  };
  if (!chosen.length && mode === "chapterQuick") {
    home();
    toast("Kapitlet har inga flervalsfrågor.");
    $("quick-chapter").focus();
    return;
  }
  if (!chosen.length) {
    page(
      `<section class="panel stack">${head(modes[mode][2], "Inga frågor att visa")}<h2>${mode === "review" ? "Inga förklarade begrepp ännu" : ["weak", "chapterWeak"].includes(mode) ? "Inga registrerade fel i området" : "Du har tränat alla begrepp här!"}</h2><p>${mode === "review" ? "Förklara ett begrepp med egna ord i snabbspåret eller fördjupningsspåret först." : ["weak", "chapterWeak"].includes(mode) ? "Fortsätt med en vanlig träningsomgång eller välj ett annat område." : "Prova ett annat studieområde eller repetera de begrepp du redan har förklarat."}</p><div class="actions"><button class="primary" data-mode="${mode === "review" ? "quick" : "review"}">${mode === "review" ? "Snabbspår" : "Repetition"}</button><button class="ghost" id="again">Byt område</button></div></section>`,
      "empty",
    );
    $("quit").onclick = home;
    $("again").onclick = () => configure(mode);
    bindModes();
    return;
  }
  next();
}
function next() {
  const g = run;
  if (!g || g.finished) return;
  if (!g.queue.length || g.count >= g.max) return finish();
  let i = g.queue.findIndex((x) => x.retry && x.at <= g.count);
  if (i < 0) i = g.queue.findIndex((x) => !x.retry);
  if (i < 0) i = 0;
  g.current = g.queue.splice(i, 1)[0].q;
  g.locked = false;
  g.flipped = false;
  g.selected = 0;
  let q = g.current;
  if (q.root !== undefined && !isExamMode(mode)) stamp(T[q.t]);
  if (!isExamMode(mode) && q.root === undefined) {
    let r = rec(mode, q.id);
    S.records[mode + ":" + q.id] = { ...r, last: Date.now() };
    save();
  }
  drawQuestion();
}
function drawQuestion() {
  let g = run,
    q = g.current,
    m = modes[mode],
    isExam = isExamMode(mode),
    sub = `${g.count + 1} / ${g.initial}${g.count >= g.initial ? " · Repetition" : ""}${isExam ? "" : ` · ${g.right} poäng · ${g.streak} i rad`}`,
    type = q.kind;
  let body = "";
  if (type === "flash")
    body = `<button class="flash" id="flip"><small>BEGREPP · TRYCK FÖR ATT VÄNDA</small><strong>${E(q.term)}</strong><small>Tänk ut definitionen först</small></button><div id="flashActions" class="actions"></div>`;
  else if (mode === "flight")
    body = `<div class="flight" id="lanes">${q.options.map((o, i) => `<button class="lane ${i === 0 ? "active" : ""}" data-lane="${i}" aria-pressed="${i === 0}"><span class="plane" aria-hidden="true">✈</span><span>${E(o)}</span></button>`).join("")}</div><div class="flight-controls"><button class="secondary" id="up" aria-label="Upp">↑</button><button class="secondary" id="down" aria-label="Ned">↓</button><button class="primary" id="fly">Flyg →</button></div><p class="note">Tryck på en port eller styr med ↑ ↓ och →. Ingen tidsgräns.</p>`;
  else if (type === "mc")
    body = `<div class="choices">${q.options.map((o, i) => `<button class="choice" data-option="${i}"><span class="letter">${"ABCD"[i]}</span><span>${E(o)}</span></button>`).join("")}</div>`;
  else if (type === "type")
    body = `<label for="answer">Skriv det svenska begreppet</label><input id="answer" lang="sv" autocomplete="off" placeholder="Ditt svar…"><button class="primary" id="submit">Kontrollera</button>`;
  else
    body = `<label for="answer">${type === "apply" ? "Förklaring och exempel" : "Ditt svar med egna ord"}</label><textarea id="answer" placeholder="Skriv eller säg svaret högt…"></textarea><button class="primary" id="reveal">Visa modellsvar</button>`;
  page(
    `<section class="panel stack">${head(m[2], sub, (100 * g.count) / g.initial)}<div class="row between"><span class="tag">P${q.p}${mode === "quick" || mode === "deep" ? ` · Nivå ${q.stage + 1}/${maxStage(mode)} · ${E(TRACK_STAGES[mode][q.stage]?.[1] ?? "Repetera")}` : ""}</span>${!isExam ? "<small>Ingen tidsgräns</small>" : ""}</div>${type === "flash" ? "" : `<h2 class="question-prompt">${E(q.prompt)}</h2>`}${body}<div id="fb"></div><div id="nav"></div>${!isExam ? roundVariety() : ""}</section>`,
    "round",
  );
  $("quit").onclick = exitRound;
  bindVariety();
  if (type === "flash") $("flip").onclick = flip;
  else if (mode === "flight") {
    document
      .querySelectorAll("[data-lane]")
      .forEach((b) => (b.onclick = () => selectLane(+b.dataset.lane)));
    $("up").onclick = () => selectLane(g.selected - 1);
    $("down").onclick = () => selectLane(g.selected + 1);
    $("fly").onclick = () =>
      grade(q.options[g.selected] === q.answer, q.options[g.selected]);
  } else if (type === "mc")
    document
      .querySelectorAll("[data-option]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            grade(
              q.options[+b.dataset.option] === q.answer,
              q.options[+b.dataset.option],
            )),
      );
  else if (type === "type") $("submit").onclick = typeGrade;
  else $("reveal").onclick = revealModel;
}
function selectLane(n) {
  if (!run || run.locked) return;
  let len = run.current.options.length;
  run.selected = (n + len) % len;
  document.querySelectorAll("[data-lane]").forEach((b) => {
    let active = +b.dataset.lane === run.selected;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}
function normalize(s) {
  return String(s)
    .normalize("NFC")
    .toLocaleLowerCase("sv")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
function typeGrade() {
  let q = run.current,
    a = $("answer").value,
    answers = T.filter((t) => t.root === q.root).flatMap(({ term }) => [
      term,
      ...(term.match(/\(([^)]+)\)/)?.slice(1) ?? []),
    ]);
  if (!a.trim()) return;
  grade(
    answers.some((s) => normalize(s) === normalize(a)),
    a,
  );
}
function flip() {
  if (!run || run.locked || run.flipped) return;
  run.flipped = true;
  let q = run.current,
    b = $("flip");
  b.classList.add("flipped");
  b.innerHTML = `<small>DEFINITION</small><strong>${E(q.answer)}</strong><small>${E(q.term)}</small>`;
  show(
    '<button class="secondary" id="no">× Behöver öva</button><button class="primary" id="yes">✓ Jag kunde</button>',
    "flashActions",
  );
  $("no").onclick = () => grade(false, "");
  $("yes").onclick = () => grade(true, "");
}
function revealModel() {
  if (!run || run.locked || run.flipped) return;
  run.flipped = true;
  let q = run.current;
  $("answer").disabled = true;
  $("reveal").disabled = true;
  show(
    `<div class="feedback"><h3>Modellsvar</h3><p>${E(q.answer)}</p>${q.kind === "apply" ? '<p class="note">Kontrollera också att ditt exempel visar begreppet korrekt.</p>' : ""}<p class="note">Bedöm själv: fick du med kärnan utan att läsa svaret?</p><div class="actions"><button class="secondary" id="no">× Inte ännu</button><button class="primary" id="yes">✓ Ja, jag kunde förklara</button></div></div>`,
    "fb",
  );
  $("no").onclick = () => grade(false, $("answer").value);
  $("yes").onclick = () => grade(true, $("answer").value);
}
function grade(ok, given) {
  let g = run;
  if (!g || g.locked) return;
  g.locked = true;
  const q = g.current;
  g.count++;
  g.right += ok ? 1 : 0;
  g.streak = ok ? g.streak + 1 : 0;
  g.best = Math.max(g.best, g.streak);
  g.results.push({ q, ok, given });
  if (!isExamMode(mode)) {
    S.attempts++;
    S.right += ok ? 1 : 0;
    S.points += ok ? 1 : 0;
    let id = q.root ?? q.id,
      r = rec(mode, id);
    r = {
      ...r,
      last: Date.now(),
      attempts: r.attempts + 1,
      right: r.right + (ok ? 1 : 0),
      wrong: r.wrong + (ok ? 0 : 1),
    };
    if (ok) {
      r.stage =
        mode === "quick" || mode === "deep"
          ? Math.min(maxStage(mode), Math.max(r.stage, q.stage + 1))
          : 1;
      if (q.root !== undefined && ["explain", "apply"].includes(q.kind))
        S.explained[q.root] = true;
    }
    S.records[mode + ":" + id] = r;
    if (mode !== "chapterQuick") {
      let key = pendingKey(),
        pending = (S.pending[key] || []).filter((x) => x.id !== q.id);
      if (!ok) {
        pending.push(q);
        g.queue.push({ q, at: g.count + 2, retry: true });
      }
      S.pending[key] = pending;
    }
    save();
  }
  if ($("answer")) $("answer").disabled = true;
  document
    .querySelectorAll(
      "#app [data-option],#app [data-lane],#app #submit,#app #reveal,#app #flip,#app #yes,#app #no,#app #fly,#app #up,#app #down",
    )
    .forEach((b) => (b.disabled = true));
  if (isExamMode(mode)) {
    show(
      '<div class="feedback">Svar registrerat. Facit visas när provet är klart.</div>',
      "fb",
    );
    return navigation();
  }
  if (q.kind === "mc") {
    document.querySelectorAll("[data-option],[data-lane]").forEach((b) => {
      let i = +(b.dataset.option ?? b.dataset.lane);
      if (q.options[i] === q.answer) b.classList.add("good");
      else if (q.options[i] === given) b.classList.add("bad");
    });
  }
  if (ok) {
    show(
      `<div class="feedback good"><h3>✓ Rätt! +1 poäng</h3><p>${E(q.answer)}</p>${q.root !== undefined && ["explain", "apply"].includes(q.kind) ? "<small>Begreppet finns nu i din repetition.</small>" : ""}</div>`,
      "fb",
    );
    reward(true, g.streak);
    navigation();
  } else {
    show(
      `<div class="feedback bad"><h3>Inte riktigt ännu</h3>${given ? `<p><strong>Ditt svar:</strong> ${E(given)}</p>` : ""}<p><strong>Modellsvar:</strong> ${E(q.answer)}</p><p class="note">Ingen nivå sänks. Samma fråga återkommer efter två andra frågor när det är möjligt.</p><button class="secondary" id="hideModel" style="margin-top:10px">Dölj och förklara ur minnet</button></div>`,
      "fb",
    );
    if (mode === "chapterQuick") {
      $("fb").querySelector(".note").textContent = "Du kan öva på frågan igen efter omgången.";
      navigation();
    }
    $("hideModel").onclick = () => {
      show(
        `<div class="feedback"><h3>Återkalla svaret</h3><textarea id="retryText" placeholder="Förklara ur minnet eller säg svaret högt…"></textarea><button class="secondary" id="compare">Jämför med modellsvaret</button></div>`,
        "fb",
      );
      $("compare").onclick = () => {
        let a = $("retryText").value;
        show(
          `<div class="feedback"><h3>Jämför</h3>${a ? `<p><strong>Din förklaring:</strong> ${E(a)}</p>` : ""}<p><strong>Modellsvar:</strong> ${E(q.answer)}</p><p class="note">${mode === "chapterQuick" ? "Du kan öva på frågan igen efter omgången." : "Repetitionsförsöket ger inte extra poäng. Du får frågan igen."}</p></div>`,
          "fb",
        );
        navigation();
      };
    };
  }
}
function navigation() {
  show(
    '<div class="actions"><button class="primary" id="next">Nästa fråga →</button></div>',
    "nav",
  );
  $("next").onclick = next;
}
function finish() {
  let g = run;
  g.finished = true;
  const bad = [
    ...new Map(
      g.results.filter((x) => !x.ok).map((x) => [x.q.id, x.q]),
    ).values(),
  ];
  let score = g.count ? Math.round((100 * g.right) / g.count) : 0;
  const buddyMessage = bad.length
    ? "Blixt tipsar: Repetera frågorna du missade och försök svara ur minnet först."
    : "Blixt tipsar: Välj ett begrepp från omgången och kom på ett nytt exempel.";
  page(
    `<section class="panel stack">${head("Omgång klar", "Bra jobbat!")}<h2>${isExamMode(mode) ? "Provresultat" : "En omgång närmare målet!"}</h2><div class="statsgrid"><div class="stat"><small>Rätt</small><strong>${g.right}/${g.count}</strong></div><div class="stat"><small>Träffsäkerhet</small><strong>${score}%</strong></div><div class="stat"><small>Längsta följd</small><strong>${g.best}</strong></div></div>${isExamMode(mode) ? '<p class="note">Provet ändrar inte dina inlärningsnivåer.</p>' : ""}${g.queue.length ? '<p class="note">Några frågor återstår i repetitionskön och sparas till nästa omgång i samma område.</p>' : ""}<div class="actions"><button class="primary" id="restart">Ny omgång</button>${bad.length ? '<button class="secondary" id="mistakes">Repetera fel</button>' : ""}<button class="ghost" id="settings">Byt område</button></div><h3>${isExamMode(mode) ? "Facit" : "Frågor att befästa"}</h3>${(isExamMode(mode) ? g.results : g.results.filter((x) => !x.ok)).map((r) => `<article class="listitem"><span class="tag">${r.ok ? "✓ Rätt" : "× Öva mer"}</span><strong>${E(r.q.prompt)}</strong>${r.given ? `<p>Ditt svar: ${E(r.given)}</p>` : ""}<p>Modell: ${E(r.q.answer)}</p></article>`).join("") || "<p>Inga fel i den här omgången.</p>"}<p class="buddy-result">${buddyFace()}<span>${E(buddyMessage)}</span></p><h3>Vill du byta tempo?</h3><div class="grid">${[
      "flash",
      "flight",
      "pairs",
    ]
      .filter((x) => x !== mode)
      .map((x) => tile(modes[x]))
      .join("")}</div></section>`,
    "finish",
  );
  $("quit").onclick = home;
  $("restart").onclick = () => startRun();
  $("settings").onclick = () => {
    if (mode !== "chapterQuick") return configure(mode);
    const previousChapter = chapter;
    home();
    $("quick-chapter").value = previousChapter;
    $("quick-chapter").focus();
  };
  if ($("mistakes")) $("mistakes").onclick = () => startRun(bad);
  bindModes();
  if (score >= 80 && !isExamMode(mode)) burst(true);
}
function startPairs() {
  let ts = ordered(terms(), "pairs").slice(0, length);
  pair = {
    queue: ts,
    round: [],
    matched: new Set(),
    picked: null,
    mistakes: new Set(),
    points: 0,
    total: ts.length,
    roundN: 0,
    streak: 0,
    best: 0,
  };
  pairNext();
}
function pairNext() {
  let g = pair;
  if (!g) return;
  if (!g.queue.length) {
    page(
      `<section class="panel stack">${head("Begreppspar", "Spelet är klart")}<h2>${g.points}/${g.total} rätt på första försöket</h2><p>Alla par har nu hittats. Repetera de begrepp du svarade fel på i snabbspåret för att befästa dem.</p><div class="actions"><button class="primary" id="again">Spela igen</button><button class="secondary" data-mode="quick">Snabbspår</button></div></section>`,
      "finish",
    );
    $("quit").onclick = home;
    $("again").onclick = startPairs;
    bindModes();
    return;
  }
  g.round = g.queue.splice(0, innerWidth < 500 ? 3 : 4);
  g.right = sh(g.round);
  g.matched = new Set();
  g.picked = null;
  g.mistakes = new Set();
  g.roundN++;
  g.round.forEach(stamp);
  drawPairs();
}
function drawPairs(message = "Välj ett begrepp och sedan dess definition.") {
  let g = pair,
    oldY = view === "pairs" ? scrollY : 0;
  page(
    `<section class="panel stack">${head("Begreppspar", `${g.points} poäng · Omgång ${g.roundN}`, (100 * (g.total - g.queue.length - g.round.length + g.matched.size)) / g.total)}<h2>Hitta rätt par</h2><p id="pairmsg" class="muted">${E(message)}</p><div class="pairgrid"><div>${g.round.map((t) => `<button data-pick="${t.id}" class="${g.matched.has(t.id) ? "matched" : g.picked === t.id ? "picked" : ""}" ${g.matched.has(t.id) ? "disabled" : ""}>${E(t.term)}</button>`).join("")}</div><div>${g.right.map((t) => `<button data-match="${t.id}" class="${g.matched.has(t.id) ? "matched" : ""}" ${g.matched.has(t.id) ? "disabled" : ""}>${E(t.definition)}</button>`).join("")}</div></div><div id="pairfb"></div>${g.matched.size === g.round.length ? '<button class="primary" id="pairnext">Fortsätt →</button>' : ""}${roundVariety()}</section>`,
    "pairs",
  );
  window.scrollTo(0, oldY);
  bindVariety();
  $("quit").onclick = home;
  document.querySelectorAll("[data-pick]").forEach(
    (b) =>
      (b.onclick = () => {
        g.picked = +b.dataset.pick;
        drawPairs("Välj den definition som passar begreppet.");
      }),
  );
  document.querySelectorAll("[data-match]").forEach(
    (b) =>
      (b.onclick = () => {
        if (g.picked === null) return;
        let id = +b.dataset.match,
          target = g.picked,
          t = T[target];
        if (id === target) {
          let ok = !g.mistakes.has(target);
          g.matched.add(target);
          g.picked = null;
          g.points += ok ? 1 : 0;
          g.streak = ok ? g.streak + 1 : 0;
          if (ok) {
            S.points++;
            S.right++;
            reward(true, g.streak);
          }
          S.attempts++;
          save();
          drawPairs("Rätt par!");
        } else {
          g.mistakes.add(target);
          g.streak = 0;
          show(
            `<div class="feedback bad"><h3>Försök igen</h3><p><strong>${E(t.term)}:</strong> ${E(t.definition)}</p><p>Hitta den här definitionen.</p></div>`,
            "pairfb",
          );
          $("pairmsg").textContent = "Inte rätt par ännu.";
          b.classList.add("bad");
        }
      }),
  );
  if ($("pairnext")) $("pairnext").onclick = pairNext;
}
function statistics() {
  run = null;
  pair = null;
  mode = null;
  let n = Object.keys(S.explained).filter((k) => S.explained[k]).length;
  page(
    `<section class="panel stack">${head("Framsteg", "Dina sparade studieresultat")}<h2>Din utveckling</h2><div class="statsgrid"><div class="stat"><small>Poäng</small><strong>${S.points}</strong></div><div class="stat"><small>Förklarade</small><strong>${n}</strong></div><div class="stat"><small>Tränade</small><strong>${Object.keys(S.seen).length}</strong></div></div><p class="note">Snabbspåret och fördjupningsspåret har separata nivåer. Synonymer räknas som ett begrepp i träningsomgångar.</p>${!storageOK ? '<p class="feedback bad">Webbläsaren blockerar lokal lagring. Exportera framstegen innan du stänger sidan.</p>' : ""}<div class="actions"><button class="primary" data-mode="review">Repetera förklarade</button><button class="secondary" id="export">Exportera framsteg</button><button class="ghost" id="import">Importera</button></div><input type="file" id="file" accept="application/json,.json" hidden><button class="ghost" id="reset">Nollställ dina framsteg i den svenska versionen</button></section>`,
    "stats",
  );
  $("quit").onclick = home;
  bindModes();
  $("export").onclick = () => {
    let url = URL.createObjectURL(
      new Blob([JSON.stringify(S)], { type: "application/json" }),
    );
    let a = document.createElement("a");
    a.href = url;
    a.download = "psykologi-svenska-framsteg.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  };
  $("import").onclick = () => $("file").click();
  $("file").onchange = async () => {
    try {
      let f = $("file").files[0];
      if (!f) return;
      let s = JSON.parse(await f.text());
      if (!valid(s)) throw Error();
      if (confirm("Ersätta dina framsteg i den svenska versionen med uppgifterna i den importerade filen?")) {
        S = { ...def(), ...s };
        save();
        calm();
        statistics();
      }
    } catch (e) {
      alert(
        "Filen är inte en giltig säkerhetskopia för den svenska versionen.",
      );
    }
  };
  $("reset").onclick = () => {
    if (confirm("Vill du verkligen radera dina framsteg i den svenska versionen?")) {
      S = def();
      save();
      calm();
      statistics();
    }
  };
}
$("home").onclick = exitRound;
$("stats").onclick = () => {
  if (
    view === "round" &&
    run &&
    !run.finished &&
    !confirm("Avsluta omgången och visa framsteg?")
  )
    return;
  statistics();
};
$("calm").onclick = () => {
  S.calm = !S.calm;
  save();
  calm();
  if (S.calm) {
    cancelAnimationFrame(confFrame);
    $("confetti")
      .getContext("2d")
      .clearRect(0, 0, $("confetti").width, $("confetti").height);
  }
};
document.addEventListener("keydown", (e) => {
  if (
    view !== "round" ||
    !run ||
    e.repeat ||
    e.altKey ||
    e.metaKey ||
    e.ctrlKey
  )
    return;
  let focused = document.activeElement,
    editing = ["TEXTAREA", "INPUT", "SELECT"].includes(focused?.tagName);
  if (editing) {
    if (run.current.kind === "type" && e.key === "Enter") {
      e.preventDefault();
      typeGrade();
    }
    return;
  }
  if (focused?.closest(".round-variation") && ["Enter", " "].includes(e.key))
    return;
  if ($("next") && e.key === "Enter") {
    e.preventDefault();
    next();
    return;
  }
  if (run.locked) return;
  if (
    mode === "flight" &&
    ["ArrowUp", "ArrowDown", "ArrowRight", "Enter"].includes(e.key)
  ) {
    e.preventDefault();
    if (e.key === "ArrowUp") selectLane(run.selected - 1);
    else if (e.key === "ArrowDown") selectLane(run.selected + 1);
    else $("fly").click();
    return;
  }
  if (run.current.kind === "mc" && /^[1-4]$/.test(e.key))
    document.querySelector(`[data-option="${+e.key - 1}"]`)?.click();
  if (run.current.kind === "flash") {
    if (e.code === "Space" && !run.flipped) {
      e.preventDefault();
      flip();
    } else if (run.flipped && e.key === "ArrowRight") {
      e.preventDefault();
      $("yes")?.click();
    } else if (run.flipped && e.key === "ArrowLeft") {
      e.preventDefault();
      $("no")?.click();
    }
  }
});
home();
window.addEventListener("hashchange", goToLinkedChapter);
goToLinkedChapter();
