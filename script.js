
/* ==========================================
   MYTHICA 2.0
   A World That Remembers You
========================================== */

"use strict";

/* ---------- REGION DATA ---------- */

const regions = [
  {
    id: "eldoria",
    name: "Eldoria",
    subtitle: "The Forgotten Kingdom",
    symbol: "♛",
    description: "An ancient kingdom where forgotten kings and lost memories sleep.",
    artifact: "The Lost Crown",
    artifactSymbol: "♕",
    answer: "crown",
    locations: [
      "Royal Gate",
      "Sunken Archive",
      "Crown Hall",
      "Forgotten Chapel",
      "Mirror Gallery"
    ],
    lore: "Eldoria once stood as the heart of Mythica. Its final king disappeared, leaving behind a crown that remembers every ruler.",
    clues: [
      "The royal symbol rests where every journey begins.",
      "The forgotten king once guarded a golden throne.",
      "A crown belongs to the one who remembers the kingdom.",
      "The lost relic carries the name of royalty."
    ]
  },
  {
    id: "mystwood",
    name: "Mystwood",
    subtitle: "The Whispering Forest",
    symbol: "❀",
    description: "A living forest filled with ancient whispers and hidden paths.",
    artifact: "The Emerald Heart",
    artifactSymbol: "❇",
    answer: "emerald",
    locations: [
      "Whispering Grove",
      "Ancient Tree",
      "Moonlit Pond",
      "Hidden Sanctuary",
      "Thorn Valley"
    ],
    lore: "Mystwood remembers every living thing. Deep within its roots lies a green heart that keeps the forest alive.",
    clues: [
      "The forest speaks through its oldest roots.",
      "Life grows where the green light rests.",
      "The heart of the forest is not made of flesh.",
      "Look for the precious green stone."
    ]
  },
  {
    id: "frostvale",
    name: "Frostvale",
    subtitle: "The Silent Realm",
    symbol: "❄",
    description: "A frozen kingdom where time seems to have stopped.",
    artifact: "The Frozen Crystal",
    artifactSymbol: "❅",
    answer: "crystal",
    locations: [
      "Frozen Gate",
      "Silent Palace",
      "Glacier Cavern",
      "Winter Shrine",
      "Icebound Tower"
    ],
    lore: "Frostvale was sealed beneath eternal winter. Its crystal holds the memory of the first snowfall.",
    clues: [
      "The coldest secret rests beneath the ice.",
      "A clear treasure shines without a flame.",
      "Winter guards a beautiful frozen object.",
      "The relic is formed from pure crystal."
    ]
  },
  {
    id: "aetheria",
    name: "Aetheria",
    subtitle: "The Sky of Secrets",
    symbol: "✧",
    description: "Floating islands above the clouds conceal an ancient sky mystery.",
    artifact: "The Star Compass",
    artifactSymbol: "✦",
    answer: "compass",
    locations: [
      "Cloud Harbour",
      "Sky Temple",
      "Star Observatory",
      "Floating Library",
      "Wind Bridge"
    ],
    lore: "Aetheria was built among the stars. Its compass once guided travellers through forgotten skies.",
    clues: [
      "The stars reveal directions to those who listen.",
      "A traveller needs guidance across the sky.",
      "The ancient instrument points beyond the clouds.",
      "The relic is a compass guided by stars."
    ]
  },
  {
    id: "abyssora",
    name: "Abyssora",
    subtitle: "The Kingdom Beneath",
    symbol: "♆",
    description: "An underwater realm of forgotten temples and deep secrets.",
    artifact: "The Ocean Pearl",
    artifactSymbol: "◉",
    answer: "pearl",
    locations: [
      "Coral Gate",
      "Sunken Temple",
      "Pearl Cavern",
      "Tidal Garden",
      "Deepwater Palace"
    ],
    lore: "Abyssora hides beneath endless waters. Its pearl carries the memory of the ocean.",
    clues: [
      "The sea keeps its brightest treasure hidden.",
      "A precious sphere rests inside the deep.",
      "The ocean protects a shining jewel.",
      "The lost relic is a pearl."
    ]
  },
  {
    id: "emberfall",
    name: "Emberfall",
    subtitle: "The Land of Eternal Flame",
    symbol: "♨",
    description: "A volcanic realm where ancient fire still burns.",
    artifact: "The Flame Core",
    artifactSymbol: "🔥",
    answer: "flame",
    locations: [
      "Ashen Gate",
      "Molten Hall",
      "Fire Temple",
      "Lava Bridge",
      "Ember Cavern"
    ],
    lore: "Emberfall was protected by an eternal flame. Its core contains the first spark of creation.",
    clues: [
      "A hidden spark survives beneath the ash.",
      "The hottest treasure is not ordinary stone.",
      "Fire protects the heart of this realm.",
      "The missing relic is a flame core."
    ]
  },
  {
    id: "moonveil",
    name: "Moonveil",
    subtitle: "The Realm of Dreams",
    symbol: "☾",
    description: "A dreamlike land where reflections reveal forgotten truths.",
    artifact: "The Dream Mirror",
    artifactSymbol: "◈",
    answer: "mirror",
    locations: [
      "Moon Gate",
      "Dream Garden",
      "Silver Palace",
      "Reflection Lake",
      "Night Observatory"
    ],
    lore: "Moonveil exists between dreams and memories. Its mirror reveals what the heart has forgotten.",
    clues: [
      "A reflection reveals more than an image.",
      "Dreams hide behind a shining surface.",
      "The truth appears when you look within.",
      "The relic is a magical mirror."
    ]
  },
  {
    id: "solmara",
    name: "Solmara",
    subtitle: "The Kingdom of Light",
    symbol: "☀",
    description: "A golden realm blessed by the first light of dawn.",
    artifact: "The Sun Relic",
    artifactSymbol: "☼",
    answer: "sun",
    locations: [
      "Golden Gate",
      "Sun Temple",
      "Dawn Garden",
      "Light Cathedral",
      "Radiant Tower"
    ],
    lore: "Solmara was the first realm to welcome the dawn. Its relic holds the memory of the sun.",
    clues: [
      "The first light rises above the horizon.",
      "Warmth and brightness mark this realm.",
      "The ancient treasure carries daylight.",
      "The final relic is connected to the sun."
    ]
  }
];

/* ---------- LOCATION INFORMATION ---------- */

const roomNames = [
  "The Entrance Chamber",
  "The Hidden Chamber",
  "The Memory Chamber"
];

const roomDescriptions = [
  "You enter an ancient room. Dusty symbols and forgotten objects surround you.",
  "A hidden passage reveals traces of an older story. Look carefully for unusual markings.",
  "This chamber holds the final memories of this place. Every detail may matter."
];

const objectNames = [
  "Ancient Inscription",
  "Forgotten Relic",
  "Memory Fragment"
];

/* ---------- SAVED GAME DATA ---------- */

const STORAGE_KEY = "mythica_2_0_save";

function getDefaultSave() {
  return {
    clues: {},
    artifacts: [],
    memories: [],
    notes: [],
    visited: [],
    currentRegion: null,
    currentLocation: null
  };
}

function loadSave() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return getDefaultSave();

    const data = JSON.parse(saved);

    return {
      ...getDefaultSave(),
      ...data,
      clues: data.clues || {},
      artifacts: data.artifacts || [],
      memories: data.memories || [],
      notes: data.notes || [],
      visited: data.visited || []
    };
  } catch (error) {
    console.error("Could not load saved progress:", error);
    return getDefaultSave();
  }
}

let game = loadSave();

function saveGame() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
  } catch (error) {
    console.error("Could not save progress:", error);
    showToast("Your browser could not save the progress.");
  }

  updateAll();
}

/* ---------- HELPER FUNCTIONS ---------- */

function getRegion(id) {
  return regions.find(region => region.id === id);
}

function getClues(id) {
  return game.clues[id] || [];
}

function hasArtifact(id) {
  return game.artifacts.includes(id);
}

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z]/g, "");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function scrollToElement(id) {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function showPage(id) {
  [
    "region-view",
    "location-view",
    "puzzle-view"
  ].forEach(page => {
    document.getElementById(page).classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");

  scrollToElement(id);
}

/* ---------- WORLD MAP ---------- */

function renderWorldMap() {
  const container = document.getElementById("region-grid");

  container.innerHTML = regions.map(region => {
    const recovered = hasArtifact(region.id);
    const clueCount = getClues(region.id).length;

    return `
      <article class="region-card">
        <div class="region-symbol">${region.symbol}</div>

        <h3>${region.name}</h3>

        <p>${region.subtitle}</p>

        <p>
          ${recovered
            ? "✦ Artifact recovered"
            : `${clueCount}/4 clues discovered`}
        </p>

        <button
          type="button"
          data-region="${region.id}"
          class="open-region"
        >
          ${recovered ? "EXPLORE AGAIN" : "EXPLORE REGION"}
        </button>
      </article>
    `;
  }).join("");
}

/* ---------- REGION VIEW ---------- */

function openRegion(id) {
  const region = getRegion(id);

  if (!region) return;

  game.currentRegion = id;
  game.currentLocation = null;

  if (!game.visited.includes(id)) {
    game.visited.push(id);
  }

  saveGame();

  const clueCount = getClues(id).length;
  const recovered = hasArtifact(id);

  document.getElementById("region-content").innerHTML = `
    <div class="section-heading">
      <p class="eyebrow">REGION EXPLORATION</p>

      <h2>${region.name}</h2>

      <h3>${region.subtitle}</h3>

      <p>${region.description}</p>

      <p class="quote">${region.lore}</p>
    </div>

    <div class="panel">
      <p>Clues discovered: <strong>${clueCount}/4</strong></p>

      <p>
        Missing Artifact:
        <strong>${region.artifact}</strong>
      </p>

      <p>
        Status:
        <strong>${recovered ? "Recovered" : "Not yet recovered"}</strong>
      </p>
    </div>

    <h3 style="margin-top:35px;color:var(--gold-light)">
      Explore the Five Locations
    </h3>

    <div class="location-grid">
      ${region.locations.map((location, index) => `
        <article class="location-card">
          <h3>${index + 1}. ${location}</h3>

          <p>
            ${index < 4
              ? "A major clue may be hidden here."
              : "Explore this place to discover its forgotten story."}
          </p>

          <button
            type="button"
            class="open-location"
            data-index="${index}"
          >
            ENTER LOCATION →
          </button>
        </article>
      `).join("")}
    </div>

    <div class="panel puzzle-panel" style="margin-top:35px">
      <p class="eyebrow">THE FINAL MYSTERY</p>

      <h3>${region.artifact}</h3>

      <p>${clueCount}/4 major clues collected</p>

      <button
        type="button"
        class="primary-btn open-puzzle"
      >
        ${recovered ? "VIEW SOLVED PUZZLE" : "OPEN ARTIFACT PUZZLE"}
      </button>
    </div>
  `;

  showPage("region-view");
}

/* ---------- LOCATION VIEW ---------- */

function openLocation(index) {
  const region = getRegion(game.currentRegion);

  if (!region || index < 0 || index >= 5) return;

  game.currentLocation = index;
  saveGame();

  const location = region.locations[index];

  const clueFound = index < 4 &&
    getClues(region.id).includes(index);

  const clueButton = index < 4
    ? clueFound
      ? `<p class="status-message">✦ Major clue already discovered.</p>`
      : `<button type="button" class="primary-btn collect-clue">
          INSPECT AND DISCOVER CLUE
        </button>`
    : `<p class="status-message">
        This location contains optional lore rather than a major clue.
      </p>`;

  document.getElementById("location-content").innerHTML = `
    <div class="section-heading">
      <p class="eyebrow">${region.name}</p>

      <h2>${location}</h2>

      <p>${region.lore}</p>
    </div>

    <div class="panel">
      <p class="eyebrow">ROOM EXPLORATION</p>

      <h3 id="room-title" style="color:var(--gold-light)">
        ${roomNames[0]}
      </h3>

      <p id="room-description">
        ${roomDescriptions[0]}
      </p>

      <div class="room-navigation" style="display:flex;gap:10px;flex-wrap:wrap;margin:20px 0">
        ${roomNames.map((name, roomIndex) => `
          <button
            type="button"
            class="text-btn room-select"
            data-room="${roomIndex}"
          >
            ROOM ${roomIndex + 1}
          </button>
        `).join("")}
      </div>

      <div class="clue-grid">
        ${objectNames.map((name, objectIndex) => `
          <div class="clue-card">
            <h4>${name}</h4>

            <p>
              ${objectIndex === 0
                ? "Ancient marks cover its surface."
                : objectIndex === 1
                  ? "Something unusual is hidden nearby."
                  : "A fragment of forgotten history remains."}
            </p>
          </div>
        `).join("")}
      </div>

      <div id="clue-action">
        ${clueButton}
      </div>

      <p style="margin-top:20px;color:var(--muted);font-size:12px">
        Location ${index + 1} of 5
      </p>
    </div>
  `;

  showPage("location-view");
}

/* ---------- ROOM NAVIGATION ---------- */

function changeRoom(index) {
  const title = document.getElementById("room-title");
  const description = document.getElementById("room-description");

  if (!title || !description) return;

  title.textContent = roomNames[index];
  description.textContent = roomDescriptions[index];

  document.querySelectorAll(".room-select").forEach(button => {
    button.style.color =
      Number(button.dataset.room) === index
        ? "var(--gold-light)"
        : "var(--muted)";
  });
}

/* ---------- CLUE COLLECTION ---------- */

function collectClue() {
  const region = getRegion(game.currentRegion);
  const index = game.currentLocation;

  if (!region || index === null || index >= 4) return;

  const clues = getClues(region.id);

  if (clues.includes(index)) {
    showToast("You have already discovered this clue.");
    return;
  }

  clues.push(index);
  game.clues[region.id] = clues;

  saveGame();

  document.getElementById("clue-action").innerHTML = `
    <div class="clue-card">
      <p class="eyebrow">CLUE DISCOVERED</p>

      <h3>${region.name} — Memory Fragment ${index + 1}</h3>

      <p>${region.clues[index]}</p>

      <p class="status-message">
        ✦ This clue has been added to your discoveries.
      </p>
    </div>
  `;

  showToast("New clue added to your journal!");
}

/* ---------- PUZZLE SYSTEM ---------- */

function openPuzzle() {
  const region = getRegion(game.currentRegion);

  if (!region) return;

  const clues = getClues(region.id);
  const recovered = hasArtifact(region.id);

  document.getElementById("puzzle-content").innerHTML = `
    <div class="panel puzzle-panel">
      <p class="eyebrow">THE FOUR FRAGMENTS</p>

      <h2>${region.name}</h2>

      <h3 style="color:var(--gold-light)">
        The Mystery of ${region.artifact}
      </h3>

      <p>
        Read the clues carefully and discover the missing artifact.
      </p>

      <div class="clue-grid">
        ${region.clues.map((clue, index) => `
          <div class="clue-card">
            <h4>Clue ${index + 1}</h4>

            <p>
              ${clues.includes(index)
                ? clue
                : "This memory fragment has not been discovered yet."}
            </p>
          </div>
        `).join("")}
      </div>

      <p>
        Collected clues: <strong>${clues.length}/4</strong>
      </p>

      ${
        recovered
          ? `
            <p class="status-message">
              ✦ Artifact successfully recovered!
            </p>
          `
          : `
            <label for="puzzle-answer">
              What is the missing artifact?
            </label>

            <input
              id="puzzle-answer"
              type="text"
              placeholder="Enter your answer"
              autocomplete="off"
            >

            <button
              type="button"
              class="primary-btn solve-puzzle"
              style="width:100%;margin-top:15px"
            >
              SOLVE THE MYSTERY
            </button>
          `
      }

      <p
        id="puzzle-message"
        class="status-message"
        aria-live="polite"
      ></p>
    </div>
  `;

  showPage("puzzle-view");
}

function solvePuzzle() {
  const region = getRegion(game.currentRegion);

  if (!region) return;

  if (hasArtifact(region.id)) {
    showToast("This artifact has already been recovered.");
    return;
  }

  const clues = getClues(region.id);

  if (clues.length < 4) {
    document.getElementById("puzzle-message").textContent =
      "Discover all four major clues before solving this mystery.";

    return;
  }

  const input = document.getElementById("puzzle-answer");

  const answer = normalizeAnswer(input.value);
  const correctAnswer = normalizeAnswer(region.answer);

  if (!answer) {
    document.getElementById("puzzle-message").textContent =
      "Enter your answer first.";

    return;
  }

  if (answer === correctAnswer) {
    game.artifacts.push(region.id);

    saveGame();

    document.getElementById("puzzle-message").textContent =
      `Correct! ${region.artifact} has been recovered.`;

    showToast(`${region.artifact} recovered!`);

    setTimeout(() => {
      openPuzzle();
    }, 900);

  } else {
    document.getElementById("puzzle-message").textContent =
      "Not quite. Study the four clues and try again.";
  }
}

/* ---------- MEMORY JOURNAL ---------- */

function renderJournal() {
  const cards = document.getElementById("journal-regions");

  cards.innerHTML = regions.map(region => {
    const count = getClues(region.id).length;
    const recovered = hasArtifact(region.id);

    return `
      <article class="journal-region">
        <h3>${region.symbol} ${region.name}</h3>

        <p>${region.subtitle}</p>

        <p>${count}/4 clues discovered</p>

        <p>
          ${recovered
            ? "✦ Memory restored"
            : "Memory waiting to be recovered"}
        </p>
      </article>
    `;
  }).join("");

  const select = document.getElementById("memory-region");
  const previousValue = select.value;

  select.innerHTML = regions.map(region => `
    <option value="${region.id}">
      ${region.name}
    </option>
  `).join("");

  if (getRegion(previousValue)) {
    select.value = previousValue;
  }

  renderMemoryNotes();
}

function renderMemoryNotes() {
  const list = document.getElementById("memory-list");

  list.innerHTML = game.notes.length
    ? [...game.notes].reverse().map(note => `
        <article class="memory-entry">
          <h4>${escapeHTML(note.regionName)}</h4>

          <p>${escapeHTML(note.text)}</p>

          <small>${escapeHTML(note.date)}</small>
        </article>
      `).join("")
    : "<p>No personal notes saved yet.</p>";
}

function saveMemory() {
  const regionId = document.getElementById("memory-region").value;
  const input = document.getElementById("memory-input");
  const message = document.getElementById("memory-message");

  const text = input.value.trim();
  const region = getRegion(regionId);

  if (!text) {
    message.textContent = "Write a memory before saving.";
    return;
  }

  game.notes.push({
    region: regionId,
    regionName: region.name,
    text,
    date: new Date().toLocaleString()
  });

  saveGame();

  input.value = "";
  message.textContent = "Your memory has been saved!";
}

/* ---------- INVENTORY ---------- */

function renderInventory() {
  const container = document.getElementById("inventory-grid");

  container.innerHTML = regions.map(region => {
    const recovered = hasArtifact(region.id);

    return `
      <article class="inventory-item">
        <div class="artifact-symbol">
          ${recovered ? region.artifactSymbol : "◇"}
        </div>

        <h3>${region.artifact}</h3>

        <p>${region.name}</p>

        <p>
          ${recovered
            ? "✦ Recovered"
            : "Not yet discovered"}
        </p>
      </article>
    `;
  }).join("");
}

/* ---------- WORLD RESTORATION ---------- */

function renderRestoration() {
  const container = document.getElementById("restoration-grid");

  const count = game.artifacts.length;
  const percent = Math.round((count / regions.length) * 100);

  container.innerHTML = regions.map(region => `
    <article class="restoration-item">
      <div class="artifact-symbol">
        ${hasArtifact(region.id) ? region.artifactSymbol : "◇"}
      </div>

      <h3>${region.name}</h3>

      <p>
        ${hasArtifact(region.id)
          ? "Memory restored"
          : "Waiting for restoration"}
      </p>
    </article>
  `).join("");

  document.getElementById("ending-progress").textContent =
    `${count}/8 artifacts recovered — ${percent}% of Mythica restored.`;

  const ending = document.getElementById("ending-card");

  if (count === 8) {
    ending.classList.remove("hidden");
  } else {
    ending.classList.add("hidden");
  }
}

/* ---------- UPDATE ALL ---------- */

function updateAll() {
  const count = game.artifacts.length;
  const percent = Math.round((count / 8) * 100);

  document.getElementById("header-progress").textContent =
    `${count} / 8 artifacts`;

  document.getElementById("header-progress-bar").style.width =
    `${percent}%`;

  document.getElementById("world-summary").textContent =
    `${count} of 8 artifacts restored`;

  document.getElementById("world-percent").textContent =
    `${percent}%`;

  document.getElementById("world-progress-bar").style.width =
    `${percent}%`;

  renderWorldMap();
  renderJournal();
  renderInventory();
  renderRestoration();
}

/* ---------- EVENT LISTENERS ---------- */

document.getElementById("begin-btn").addEventListener("click", () => {
  scrollToElement("world-map");
});

document.getElementById("region-grid").addEventListener("click", event => {
  const button = event.target.closest(".open-region");

  if (button) {
    openRegion(button.dataset.region);
  }
});

document.getElementById("region-content").addEventListener("click", event => {
  const locationButton = event.target.closest(".open-location");

  if (locationButton) {
    openLocation(Number(locationButton.dataset.index));
    return;
  }

  if (event.target.closest(".open-puzzle")) {
    openPuzzle();
  }
});

document.getElementById("location-content").addEventListener("click", event => {
  const roomButton = event.target.closest(".room-select");

  if (roomButton) {
    changeRoom(Number(roomButton.dataset.room));
    return;
  }

  if (event.target.closest(".collect-clue")) {
    collectClue();
  }
});

document.getElementById("puzzle-content").addEventListener("click", event => {
  if (event.target.closest(".solve-puzzle")) {
    solvePuzzle();
  }
});

document.getElementById("save-memory").addEventListener("click", saveMemory);

document.querySelector(".back-world").addEventListener("click", () => {
  scrollToElement("world-map");
});

document.querySelector(".back-region").addEventListener("click", () => {
  if (game.currentRegion) {
    openRegion(game.currentRegion);
  }
});

document.querySelector(".back-location").addEventListener("click", () => {
  if (game.currentRegion && game.currentLocation !== null) {
    openLocation(game.currentLocation);
  }
});

document.getElementById("return-world").addEventListener("click", () => {
  scrollToElement("world-map");
});

document.getElementById("puzzle-content").addEventListener("keydown", event => {
  if (
    event.key === "Enter" &&
    event.target.id === "puzzle-answer"
  ) {
    solvePuzzle();
  }
});

/* ---------- INITIALIZE ---------- */

updateAll();

console.log("MYTHICA 2.0 initialized successfully.");

