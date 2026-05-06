const HERO_SLUGS = [
  "abaddon", "alchemist", "ancient_apparition", "antimage", "arc_warden", "axe",
  "bane", "batrider", "beastmaster", "bloodseeker", "bounty_hunter", "brewmaster",
  "bristleback", "broodmother", "centaur", "chaos_knight", "chen", "clinkz",
  "clockwerk", "crystal_maiden", "dark_seer", "dark_willow", "dawnbreaker", "dazzle",
  "death_prophet", "disruptor", "doom", "dragon_knight", "drow_ranger", "earth_spirit",
  "earthshaker", "elder_titan", "ember_spirit", "enchantress", "enigma", "faceless_void",
  "grimstroke", "gyrocopter", "hoodwink", "huskar", "invoker", "io", "jakiro",
  "juggernaut", "keeper_of_the_light", "kez", "kunkka", "largo", "legion_commander",
  "leshrac", "lich", "life_stealer", "lina", "lion", "lone_druid", "luna", "lycan",
  "magnus", "marci", "mars", "medusa", "meepo", "mirana", "monkey_king", "morphling",
  "muerta", "naga_siren", "nature_prophet", "necrophos", "night_stalker", "nyx_assassin",
  "ogre_magi", "omniknight", "oracle", "outworld_destroyer", "pangolier",
  "phantom_assassin", "phantom_lancer", "phoenix", "primal_beast", "puck", "pudge",
  "pugna", "queenofpain", "razor", "riki", "ringmaster", "rubick", "sand_king",
  "shadow_demon", "shadow_fiend", "shadow_shaman", "silencer", "skywrath_mage",
  "slardar", "slark", "snapfire", "sniper", "spectre", "spirit_breaker",
  "storm_spirit", "sven", "techies", "templar_assassin", "terrorblade", "tidehunter",
  "timbersaw", "tinker", "tiny", "treant", "troll_warlord", "tusk", "underlord",
  "undying", "ursa", "vengefulspirit", "venomancer", "viper", "visage", "void_spirit",
  "warlock", "weaver", "windranger", "winter_wyvern", "witch_doctor", "wraith_king", "zeus"
];

const NAME_OVERRIDES = {
  antimage: "Anti-Mage",
  keeper_of_the_light: "Keeper of the Light",
  life_stealer: "Lifestealer",
  nature_prophet: "Nature's Prophet",
  outworld_destroyer: "Outworld Destroyer",
  queenofpain: "Queen of Pain",
  sand_king: "Sand King",
  shadow_fiend: "Shadow Fiend",
  vengefulspirit: "Vengeful Spirit",
  wraith_king: "Wraith King"
};

const ATTRIBUTE_GROUPS = [
  {
    id: "strength",
    label: "Strength",
    icon: "🔴",
    heroes: [
      "alchemist", "axe", "bristleback", "centaur", "chaos_knight", "clockwerk",
      "dawnbreaker", "doom", "dragon_knight", "earth_spirit", "earthshaker",
      "elder_titan", "huskar", "kunkka", "largo", "legion_commander", "life_stealer",
      "lycan", "mars", "night_stalker", "ogre_magi", "omniknight", "phoenix",
      "primal_beast", "pudge", "slardar", "spirit_breaker", "sven", "tidehunter",
      "timbersaw", "tiny", "treant", "tusk", "underlord", "undying", "wraith_king"
    ]
  },
  {
    id: "agility",
    label: "Agility",
    icon: "🟢",
    heroes: [
      "antimage", "bloodseeker", "bounty_hunter", "broodmother", "clinkz",
      "drow_ranger", "ember_spirit", "faceless_void", "gyrocopter", "hoodwink",
      "juggernaut", "kez", "lone_druid", "luna", "medusa", "meepo", "mirana",
      "monkey_king", "morphling", "naga_siren", "phantom_assassin", "phantom_lancer",
      "razor", "riki", "shadow_fiend", "slark", "sniper", "spectre",
      "templar_assassin", "terrorblade", "troll_warlord", "ursa", "vengefulspirit",
      "viper", "weaver"
    ]
  },
  {
    id: "intelligence",
    label: "Intelligence",
    icon: "🔵",
    heroes: [
      "ancient_apparition", "chen", "crystal_maiden", "dark_seer", "dark_willow",
      "disruptor", "enchantress", "grimstroke", "invoker", "jakiro",
      "keeper_of_the_light", "leshrac", "lich", "lina", "lion", "muerta",
      "necrophos", "oracle", "outworld_destroyer", "puck", "pugna", "queenofpain",
      "ringmaster", "rubick", "shadow_demon", "shadow_shaman", "silencer",
      "skywrath_mage", "storm_spirit", "tinker", "warlock", "winter_wyvern",
      "witch_doctor", "zeus"
    ]
  },
  {
    id: "universal",
    label: "Universal",
    icon: "🟣",
    heroes: [
      "abaddon", "arc_warden", "bane", "batrider", "beastmaster", "brewmaster",
      "dazzle", "death_prophet", "enigma", "io", "magnus", "marci",
      "nature_prophet", "nyx_assassin", "pangolier", "sand_king", "snapfire",
      "techies", "venomancer", "visage", "void_spirit", "windranger"
    ]
  }
];

const ATTRIBUTE_BY_HERO = ATTRIBUTE_GROUPS.reduce((acc, group) => {
  group.heroes.forEach((slug) => {
    acc[slug] = group.id;
  });
  return acc;
}, {});

const TEAM_META = {
  radiant: { label: "Сяйво" },
  dire: { label: "Пітьма" }
};

const BASE_SEQUENCE = [
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "ban", team: "dire" },
  { kind: "ban", team: "radiant" },
  { kind: "pick", team: "dire" },
  { kind: "pick", team: "radiant" }
];

const HEROES = HERO_SLUGS.map((slug) => ({
  slug,
  name: NAME_OVERRIDES[slug] || toTitleCase(slug.replaceAll("_", " ")),
  image: `./heroes_images/${slug}.png`,
  attribute: ATTRIBUTE_BY_HERO[slug] || "universal"
}));

const DOM = {
  currentActionLabel: document.querySelector("#currentActionLabel"),
  currentActionHint: document.querySelector("#currentActionHint"),
  mainClock: document.querySelector("#mainClock"),
  clockModeLabel: document.querySelector("#clockModeLabel"),
  radiantReserve: document.querySelector("#radiantReserve"),
  direReserve: document.querySelector("#direReserve"),
  pauseBtn: document.querySelector("#pauseBtn"),
  undoBtn: document.querySelector("#undoBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  heroGroups: document.querySelector("#heroGroups"),
  draftLadder: document.querySelector("#draftLadder"),
  selectedHeroPreview: document.querySelector("#selectedHeroPreview"),
  selectedHeroState: document.querySelector("#selectedHeroState"),
  selectedHeroName: document.querySelector("#selectedHeroName"),
  selectedHeroMeta: document.querySelector("#selectedHeroMeta"),
  confirmActionBtn: document.querySelector("#confirmActionBtn")
};

let lastTick = performance.now();
let state = createInitialState();

setup();

function setup() {
  bindEvents();
  render();
  startTicker();
}

function createInitialState() {
  const sequence = BASE_SEQUENCE.map((step, index) => ({
    ...step,
    baseTime: step.kind === "ban" && index < 4 ? 15 : 30,
    number: index + 1
  }));

  return {
    sequence,
    actions: [],
    reserve: { radiant: 130, dire: 130 },
    currentIndex: 0,
    mainTimeRemaining: sequence[0].baseTime,
    running: true,
    selectedHero: null,
    history: []
  };
}

function bindEvents() {
  DOM.pauseBtn.addEventListener("click", () => {
    state.running = !state.running;
    lastTick = performance.now();
    renderActionSummary();
    renderControls();
  });

  DOM.undoBtn.addEventListener("click", undoLastAction);
  DOM.resetBtn.addEventListener("click", resetDraft);

  DOM.confirmActionBtn.addEventListener("click", () => {
    const currentStep = getCurrentStep();
    const board = deriveBoard();

    if (!currentStep || !state.selectedHero || board.statusByHero.has(state.selectedHero)) {
      return;
    }

    resolveAction({
      heroSlug: state.selectedHero,
      automated: false
    });
  });
}

function render() {
  renderActionSummary();
  renderHeroGroups();
  renderDraftLadder();
  renderSelectedHero();
  renderControls();
}

function renderActionSummary() {
  const currentStep = getCurrentStep();
  const isComplete = !currentStep;
  const usingReserve = currentStep && state.mainTimeRemaining <= 0;

  DOM.currentActionLabel.textContent = isComplete
    ? "Draft complete"
    : `${TEAM_META[currentStep.team].label} ${currentStep.kind === "ban" ? "ban" : "pick"}`;

  DOM.currentActionHint.textContent = isComplete
    ? "All 24 actions complete"
    : currentStep.baseTime === 15
      ? "Opening ban phase"
      : currentStep.kind === "ban"
        ? "Standard ban phase"
        : "Pick phase";

  DOM.mainClock.textContent = isComplete ? "00:00" : formatClock(state.mainTimeRemaining);
  DOM.clockModeLabel.textContent = isComplete
    ? "Completed"
    : usingReserve
      ? `${TEAM_META[currentStep.team].label} reserve in use`
      : "Main time";

  DOM.radiantReserve.textContent = formatClock(state.reserve.radiant);
  DOM.direReserve.textContent = formatClock(state.reserve.dire);
  DOM.pauseBtn.textContent = state.running && !isComplete ? "Pause" : "Resume";
}

function renderHeroGroups() {
  const board = deriveBoard();
  DOM.heroGroups.innerHTML = "";

  ATTRIBUTE_GROUPS.forEach((group) => {
    const section = document.createElement("section");
    section.className = `hero-group hero-group--${group.id}`;

    const header = document.createElement("div");
    header.className = "hero-group__header";
    header.innerHTML = `
      <span class="hero-group__label">${group.icon} ${group.label}</span>
    `;

    const grid = document.createElement("div");
    grid.className = "hero-group__grid";

    HEROES
      .filter((hero) => hero.attribute === group.id)
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((hero) => {
        grid.appendChild(buildHeroCard(hero, board));
      });

    section.appendChild(header);
    section.appendChild(grid);
    DOM.heroGroups.appendChild(section);
  });
}

function buildHeroCard(hero, board) {
  const currentStep = getCurrentStep();
  const heroState = board.statusByHero.get(hero.slug);
  const statusClass = heroState
    ? heroState.kind === "ban"
      ? "hero-card--banned hero-card--disabled"
      : `hero-card--picked-${heroState.team} hero-card--disabled`
    : "";
  const isSelected = state.selectedHero === hero.slug ? "hero-card--selected" : "";
  const card = document.createElement("button");

  card.type = "button";
  card.className = `hero-card ${statusClass} ${isSelected}`.trim();
  card.setAttribute("aria-label", hero.name);
  card.setAttribute("aria-pressed", String(state.selectedHero === hero.slug));
  card.innerHTML = `
    <div class="hero-card__image-wrap">
      <img class="hero-card__image" src="${hero.image}" alt="${hero.name}">
      ${heroState ? `<span class="hero-card__overlay">${heroState.kind === "ban" ? "Ban" : TEAM_META[heroState.team].label}</span>` : ""}
    </div>
  `;

  if (!currentStep && !heroState) {
    card.classList.add("hero-card--disabled");
  }

  card.addEventListener("click", () => {
    state.selectedHero = hero.slug;
    renderHeroGroups();
    renderSelectedHero();
    renderControls();
  });

  return card;
}

function renderDraftLadder() {
  DOM.draftLadder.innerHTML = "";
  const board = document.createElement("div");
  board.className = "draft-board";

  const radiantLane = document.createElement("div");
  radiantLane.className = "draft-lane draft-lane--radiant";

  const direLane = document.createElement("div");
  direLane.className = "draft-lane draft-lane--dire";

  const offsets = {
    radiant: 0,
    dire: 0
  };

  state.sequence.forEach((step, index) => {
    const action = state.actions[index] || null;
    const isCurrent = state.currentIndex === index;
    const slotHeight = step.kind === "ban" ? 30 : 40;
    const top = offsets[step.team];
    const slot = buildDraftSlot({ step, action, isCurrent, number: step.number });

    slot.style.top = `${top}px`;

    if (step.team === "radiant") {
      radiantLane.appendChild(slot);
    } else {
      direLane.appendChild(slot);
    }
    offsets[step.team] += slotHeight + 8;
  });

  const boardHeight = Math.max(offsets.radiant, offsets.dire);
  board.style.height = `${boardHeight}px`;

  board.appendChild(radiantLane);
  board.appendChild(direLane);
  DOM.draftLadder.appendChild(board);
}

function buildDraftSlot({ step, action, isCurrent, number }) {
  const slot = document.createElement("div");
  const classes = ["draft-slot", `draft-slot--${step.kind}`];
  const labelMarkup = `<div class="draft-slot__label"><span class="draft-slot__dash">---</span><span class="draft-slot__index">${number}</span></div>`;

  if (action?.heroSlug) {
    const hero = HEROES.find((item) => item.slug === action.heroSlug);
    classes.push("draft-slot--filled");
    slot.className = classes.join(" ");
    slot.innerHTML = `<div class="draft-slot__hero"><img src="${hero.image}" alt="${hero.name}"></div>${labelMarkup}`;
    return slot;
  }

  if (action?.skipped) {
    classes.push("draft-slot--skip");
    slot.className = classes.join(" ");
    slot.innerHTML = `<div class="draft-slot__state">PASS</div>${labelMarkup}`;
    return slot;
  }

  if (isCurrent) {
    classes.push("draft-slot--current");
    slot.className = classes.join(" ");
    slot.innerHTML = `<div class="draft-slot__state">${step.kind === "ban" ? "БЛОК" : "ПІК"}</div>${labelMarkup}`;
    return slot;
  }

  slot.className = classes.join(" ");
  slot.innerHTML = labelMarkup;
  return slot;
}

function renderSelectedHero() {
  const board = deriveBoard();
  const currentStep = getCurrentStep();
  const hero = HEROES.find((entry) => entry.slug === state.selectedHero);
  const heroState = hero ? board.statusByHero.get(hero.slug) : null;

  if (!hero) {
    DOM.selectedHeroPreview.innerHTML = "<span>No hero</span>";
    DOM.selectedHeroState.textContent = currentStep
      ? currentStep.kind === "ban" ? "ЗАБАНИТИ" : "ПІК"
      : "DONE";
    DOM.selectedHeroName.textContent = "NO HERO";
    DOM.selectedHeroMeta.textContent = currentStep
      ? "Обери героя ліворуч і підтверди праворуч."
      : "Скинь драфт, щоб почати заново.";
    return;
  }

  DOM.selectedHeroPreview.innerHTML = `<img src="${hero.image}" alt="${hero.name}">`;
  DOM.selectedHeroName.textContent = hero.name.toUpperCase();

  if (!heroState && currentStep) {
    DOM.selectedHeroState.textContent = currentStep.kind === "ban" ? "ЗАБАНИТИ" : "ПІК";
    DOM.selectedHeroMeta.textContent = `${TEAM_META[currentStep.team].label} підтверджує цього героя зараз.`;
    return;
  }

  if (!heroState) {
    DOM.selectedHeroState.textContent = "AVAILABLE";
    DOM.selectedHeroMeta.textContent = "Герой вільний.";
    return;
  }

  DOM.selectedHeroState.textContent = heroState.kind === "ban" ? "ЗАБАНИТИ" : "ВИБРАНО";
  DOM.selectedHeroMeta.textContent = `${TEAM_META[heroState.team].label} ${heroState.kind === "ban" ? "забанили" : "взяли"} цього героя.`;
}

function renderControls() {
  const currentStep = getCurrentStep();
  const board = deriveBoard();
  const selectedState = state.selectedHero ? board.statusByHero.get(state.selectedHero) : null;
  const canConfirm = Boolean(currentStep && state.selectedHero && !selectedState);

  DOM.undoBtn.disabled = state.history.length === 0;
  DOM.confirmActionBtn.textContent = !currentStep
    ? "Draft complete"
    : currentStep.kind === "ban"
      ? "Підтвердити блок"
      : "Підтвердити пік";
  DOM.confirmActionBtn.disabled = !canConfirm;
}

function deriveBoard() {
  const statusByHero = new Map();

  state.actions.forEach((action, index) => {
    const step = state.sequence[index];
    if (action.heroSlug) {
      statusByHero.set(action.heroSlug, { team: step.team, kind: step.kind });
    }
  });

  return { statusByHero };
}

function resolveAction(actionPayload) {
  const currentStep = getCurrentStep();
  if (!currentStep) {
    return;
  }

  pushHistorySnapshot();
  state.actions = [...state.actions, actionPayload];
  state.currentIndex += 1;
  state.mainTimeRemaining = state.sequence[state.currentIndex]?.baseTime || 0;
  state.selectedHero = actionPayload.heroSlug;
  state.running = state.currentIndex < state.sequence.length;
  lastTick = performance.now();
  render();
}

function undoLastAction() {
  const snapshot = state.history.pop();
  if (!snapshot) {
    return;
  }

  state.actions = snapshot.actions;
  state.currentIndex = snapshot.currentIndex;
  state.reserve = snapshot.reserve;
  state.mainTimeRemaining = snapshot.mainTimeRemaining;
  state.selectedHero = snapshot.selectedHero;
  state.running = snapshot.running;
  lastTick = performance.now();
  render();
}

function pushHistorySnapshot() {
  state.history.push({
    actions: state.actions.map((action) => ({ ...action })),
    reserve: { ...state.reserve },
    currentIndex: state.currentIndex,
    mainTimeRemaining: state.mainTimeRemaining,
    selectedHero: state.selectedHero,
    running: state.running
  });
}

function getCurrentStep() {
  return state.sequence[state.currentIndex] || null;
}

function getRandomAvailableHero() {
  const board = deriveBoard();
  const available = HEROES.filter((hero) => !board.statusByHero.has(hero.slug));
  if (!available.length) {
    return null;
  }
  return available[Math.floor(Math.random() * available.length)].slug;
}

function handleTimeout() {
  const currentStep = getCurrentStep();
  if (!currentStep) {
    return;
  }

  if (currentStep.kind === "ban") {
    resolveAction({ heroSlug: null, automated: true, skipped: true });
    return;
  }

  const heroSlug = getRandomAvailableHero();
  if (!heroSlug) {
    return;
  }

  resolveAction({ heroSlug, automated: true, random: true });
}

function resetDraft() {
  state = createInitialState();
  render();
  lastTick = performance.now();
}

function startTicker() {
  window.setInterval(() => {
    const currentStep = getCurrentStep();
    if (!state.running || !currentStep) {
      return;
    }

    const now = performance.now();
    let delta = (now - lastTick) / 1000;
    lastTick = now;

    if (state.mainTimeRemaining > 0) {
      const spentMain = Math.min(delta, state.mainTimeRemaining);
      state.mainTimeRemaining -= spentMain;
      delta -= spentMain;
    }

    if (delta > 0) {
      state.reserve[currentStep.team] = Math.max(0, state.reserve[currentStep.team] - delta);
    }

    if (state.mainTimeRemaining <= 0 && state.reserve[currentStep.team] <= 0) {
      state.mainTimeRemaining = 0;
      state.reserve[currentStep.team] = 0;
      handleTimeout();
      return;
    }

    renderActionSummary();
  }, 200);
}

function formatClock(seconds) {
  const safeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function toTitleCase(value) {
  return value.replace(/\b\w/g, (character) => character.toUpperCase());
}
