

"use strict";

/* =====================================================
   MYTHICA – A WORLD THAT REMEMBERS YOU
   Complete Website Interaction Script
===================================================== */

const SAVE_KEY = "mythica_2_0_save";

/* ================= REGION DATA ================= */

const regions = [
    {
        id: "eldoria",
        name: "Eldoria",
        subtitle: "The Forgotten Kingdom",
        symbol: "♛",
        image: "eldoria.png.jpeg",
        description: "An ancient kingdom where forgotten crowns and lost memories remain hidden beneath the silence of time.",
        artifact: "Lost Crown",
        artifactSymbol: "♛",
        clues: [
            "A crown remembers the ruler who never returned.",
            "The oldest throne hides a forgotten promise.",
            "A silent bell carries the kingdom's final message.",
            "Only a remembered name can awaken the crown."
        ],
        locations: [
            "The Royal Palace",
            "The Forgotten Library",
            "The Silent Courtyard",
            "The Ancient Bridge",
            "The Crown Chamber"
        ],
        puzzleQuestion: "I belong to a kingdom, yet I am not its land. I rest upon a ruler, yet I am not a throne. What am I?",
        puzzleAnswer: "crown",
        lore: "Eldoria was once ruled by a kingdom that believed memories were more precious than gold. Its final ruler disappeared, leaving only a crown behind."
    },
    {
        id: "mystwood",
        name: "Mystwood",
        subtitle: "The Whispering Forest",
        symbol: "❧",
        image: "mystwood.png.jpeg",
        description: "A mysterious forest filled with ancient trees, hidden paths and whispers from another age.",
        artifact: "Emerald Heart",
        artifactSymbol: "❧",
        clues: [
            "The oldest tree remembers every visitor.",
            "A green light sleeps beneath the roots.",
            "The forest speaks through leaves, not words.",
            "The heart awakens when nature is remembered."
        ],
        locations: [
            "The Whispering Grove",
            "The Ancient Tree",
            "The Hidden Waterfall",
            "The Moonlit Path",
            "The Emerald Sanctuary"
        ],
        puzzleQuestion: "I have roots but I am not a person. I have leaves but I am not a book. What am I?",
        puzzleAnswer: "tree",
        lore: "Mystwood is a forest that remembers every living thing that has ever walked beneath its branches. Its Emerald Heart protects the balance of nature."
    },
    {
        id: "frostvale",
        name: "Frostvale",
        subtitle: "The Silent Realm",
        symbol: "❄",
        image: "frostvale.png.jpeg",
        description: "A frozen realm where time seems still and ancient secrets sleep beneath endless snow.",
        artifact: "Frozen Crystal",
        artifactSymbol: "❄",
        clues: [
            "The coldest place holds the warmest memory.",
            "Ice preserves what time tries to erase.",
            "A frozen lake reflects a forgotten truth.",
            "The crystal shines when silence is broken."
        ],
        locations: [
            "The Frozen Castle",
            "The Crystal Cave",
            "The Silent Lake",
            "The Snowfall Village",
            "The Ice Sanctuary"
        ],
        puzzleQuestion: "I am made of water, but I am hard and cold. What am I?",
        puzzleAnswer: "ice",
        lore: "Frostvale became silent after an ancient winter covered the kingdom. Its Frozen Crystal preserves the memories of those who once lived there."
    },
    {
        id: "aetheria",
        name: "Aetheria",
        subtitle: "The Sky of Secrets",
        symbol: "✧",
        image: "aetheria.png.jpeg",
        description: "A kingdom above the clouds where floating islands guard the secrets of the stars.",
        artifact: "Star Compass",
        artifactSymbol: "✧",
        clues: [
            "The stars point toward a forgotten destination.",
            "A floating island hides an ancient direction.",
            "The sky remembers every lost traveller.",
            "The compass follows memories, not north."
        ],
        locations: [
            "The Floating Islands",
            "The Celestial Tower",
            "The Cloud Gardens",
            "The Star Observatory",
            "The Sky Temple"
        ],
        puzzleQuestion: "I guide travellers but I never walk. I show directions but have no voice. What am I?",
        puzzleAnswer: "compass",
        lore: "Aetheria floats above the clouds, connected by bridges of light. Its Star Compass once guided travellers through forgotten skies."
    },
    {
        id: "abyssora",
        name: "Abyssora",
        subtitle: "The Kingdom Beneath",
        symbol: "♆",
        image: "Abyssora_ Pearl of the Sunken Kingdom.png",
        description: "An underwater kingdom where ancient memories rest beneath the waves.",
        artifact: "Ocean Pearl",
        artifactSymbol: "♆",
        clues: [
            "The deepest water hides the brightest secret.",
            "A forgotten palace sleeps beneath the sea.",
            "The ocean carries stories through its tides.",
            "The pearl remembers the kingdom above."
        ],
        locations: [
            "The Sunken Palace",
            "The Coral Gardens",
            "The Forgotten Shipwreck",
            "The Tide Temple",
            "The Pearl Chamber"
        ],
        puzzleQuestion: "I live beneath the sea, shine without a flame and hide inside a shell. What am I?",
        puzzleAnswer: "pearl",
        lore: "Abyssora was a beautiful kingdom beneath the ocean. Its people protected the Ocean Pearl, a symbol of the memories carried by the sea."
    },
    {
        id: "emberfall",
        name: "Emberfall",
        subtitle: "Land of Eternal Flame",
        symbol: "♨",
        image: "Emberfall_ Citadel of Flame.png",
        description: "A land of glowing mountains, ancient fire temples and the everlasting power of flame.",
        artifact: "Flame Core",
        artifactSymbol: "♨",
        clues: [
            "A sleeping flame guards the oldest secret.",
            "The mountain remembers its first spark.",
            "Ashes preserve the story of what once burned.",
            "The core awakens through remembrance."
        ],
        locations: [
            "The Flame Citadel",
            "The Ember Mountains",
            "The Ashen Village",
            "The Fire Temple",
            "The Eternal Forge"
        ],
        puzzleQuestion: "I give warmth and light, but I disappear when I am gone. What am I?",
        puzzleAnswer: "fire",
        lore: "Emberfall was built around an eternal flame. Its Flame Core represents courage, renewal and the power to begin again."
    },
    {
        id: "moonveil",
        name: "Moonveil",
        subtitle: "Realm of Dreams",
        symbol: "☾",
        image: "Moonlit Fantasy Palace and Floating Isles.png",
        description: "A dreamlike realm where moonlight reveals memories hidden between reality and imagination.",
        artifact: "Dream Mirror",
        artifactSymbol: "☾",
        clues: [
            "The moon reveals what daylight cannot.",
            "A mirror remembers more than a reflection.",
            "Dreams carry messages from the past.",
            "The mirror opens when a memory is accepted."
        ],
        locations: [
            "The Moonlit Palace",
            "The Dream Gardens",
            "The Silver Lake",
            "The Starlight Bridge",
            "The Mirror Sanctuary"
        ],
        puzzleQuestion: "I show your face but I am not alive. I reflect everything before me. What am I?",
        puzzleAnswer: "mirror",
        lore: "Moonveil exists between dreams and memories. Its Dream Mirror reveals forgotten moments to those willing to understand them."
    },
    {
        id: "solmara",
        name: "Solmara",
        subtitle: "Kingdom of Light",
        symbol: "☀",
        image: "salmora.png.jpeg",
        description: "A radiant kingdom where golden light protects the final memory of the ancient world.",
        artifact: "Sun Relic",
        artifactSymbol: "☀",
        clues: [
            "The first sunrise remembers the beginning.",
            "Golden light reveals the hidden path.",
            "The temple protects the final fragment.",
            "The relic shines when all memories unite."
        ],
        locations: [
            "The Golden Palace",
            "The Sun Temple",
            "The Radiant Gardens",
            "The Dawn Sanctuary",
            "The Light Chamber"
        ],
        puzzleQuestion: "I rise every morning, bring light to the world and disappear at night. What am I?",
        puzzleAnswer: "sun",
        lore: "Solmara is the kingdom of light. Its Sun Relic protects the final fragment needed to restore the memories of MYTHICA."
    }
];

/* ================= GAME STATE ================= */

const defaultState = {
    discoveredClues: [],
    solvedArtifacts: [],
    collectedArtifacts: [],
    journalEntries: [],
    restored: false,
    visitedLocations: [],
    currentRegion: null,
    currentLocation: null,
    currentRoom: 0
};

let gameState = loadGame();
let currentRegion = null;
let currentLocation = null;
let currentClueIndex = 0;

/* ================= SAVE AND LOAD ================= */

function loadGame() {
    try {
        const saved = localStorage.getItem(SAVE_KEY);

        if (saved) {
            return {
                ...defaultState,
                ...JSON.parse(saved)
            };
        }
    } catch (error) {
        console.warn("Could not load saved progress.", error);
    }

    return { ...defaultState };
}

function saveGame() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(gameState));
    } catch (error) {
        console.warn("Could not save progress.", error);
    }
}

function resetProgress() {
    const confirmed = confirm("Are you sure you want to reset your MYTHICA journey?");

    if (!confirmed) return;

    localStorage.removeItem(SAVE_KEY);
    gameState = { ...defaultState };
    currentRegion = null;
    currentLocation = null;

    updateAll();
    renderWorldMap();
    showToast("Your journey has begun again.");
}

/* ================= HELPER FUNCTIONS ================= */

function getElement(id) {
    return document.getElementById(id);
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
    const toast = getElement("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function showSection(sectionId) {
    const section = getElement(sectionId);
    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function hideExplorationViews() {
    [
        "region-exploration",
        "location-exploration",
        "puzzle-view"
    ].forEach(id => {
        const element = getElement(id);
        if (element) element.hidden = true;
    });
}

function getRegion(regionId) {
    return regions.find(region => region.id === regionId);
}

function hasVisited(locationId) {
    return gameState.visitedLocations.includes(locationId);
}

/* ================= WORLD MAP ================= */

function renderWorldMap() {
    hideExplorationViews();

    currentRegion = null;
    currentLocation = null;

    const grid = getElement("region-grid");
    if (!grid) return;

    grid.innerHTML = regions.map(region => {
        const clueCount = gameState.discoveredClues.filter(
            clue => clue.startsWith(region.id + "-")
        ).length;

        const solved = gameState.solvedArtifacts.includes(region.id);

        return `
            <article class="region-card" data-region="${region.id}">
                <img
                    class="region-image"
                    src="${region.image}"
                    alt="${escapeHTML(region.name)}"
                    loading="lazy"
                    style="display:block;width:100%;height:180px;object-fit:cover;border-radius:10px;margin-bottom:18px;"
                    onerror="this.style.display='none'"
                >

                <div class="region-symbol">${region.symbol}</div>

                <h3>${escapeHTML(region.name)}</h3>

                <p>${escapeHTML(region.subtitle)}</p>

                <p>${escapeHTML(region.description)}</p>

                <div class="region-progress">
                    Clues: ${clueCount}/4
                    <span>${solved ? "Artifact Found ✦" : "Artifact Hidden"}</span>
                </div>

                <button
                    type="button"
                    class="primary-btn"
                    onclick="openRegion('${region.id}')"
                >
                    Explore Region
                </button>
            </article>
        `;
    }).join("");

    showSection("world-map");
    updateAll();
}

/* ================= REGION EXPLORATION ================= */

function openRegion(regionId) {
    const region = getRegion(regionId);
    if (!region) return;

    currentRegion = region;
    currentLocation = null;

    gameState.currentRegion = regionId;
    gameState.currentLocation = null;
    gameState.currentRoom = 0;
    saveGame();

    hideExplorationViews();

    getElement("region-title").textContent = region.name;
    getElement("region-description").textContent = region.description;

    const regionContent = getElement("region-content");

    regionContent.innerHTML = `
        <div class="region-detail-card">
            <div class="region-symbol">${region.symbol}</div>
            <h3>${escapeHTML(region.subtitle)}</h3>
            <p>${escapeHTML(region.lore)}</p>
            <p><strong>Ancient Artifact:</strong> ${escapeHTML(region.artifact)}</p>
            <p><strong>Clues discovered:</strong> ${getRegionClueCount(region.id)}/4</p>
        </div>

        <div class="clue-list">
            <h3>Memory Fragments</h3>
            ${region.clues.map((clue, index) => {
                const clueId = `${region.id}-${index}`;
                const found = gameState.discoveredClues.includes(clueId);

                return `
                    <div class="clue-item">
                        <span>${found ? "✦" : "◇"}</span>
                        ${found ? escapeHTML(clue) : "A hidden memory awaits discovery."}
                    </div>
                `;
            }).join("")}
        </div>

        <button type="button" class="primary-btn"
            onclick="openPuzzle('${region.id}')">
            ${gameState.solvedArtifacts.includes(region.id)
                ? "View Found Artifact"
                : "Discover Artifact Puzzle"}
        </button>
    `;

    const locationGrid = getElement("location-grid");

    locationGrid.innerHTML = `
        <h3 class="location-heading">Explore the Five Hidden Places</h3>

        ${region.locations.map((location, index) => {
            const locationId = `${region.id}-location-${index}`;

            return `
                <article class="location-card">
                    <div class="location-symbol">${region.symbol}</div>
                    <h3>${escapeHTML(location)}</h3>
                    <p>${hasVisited(locationId) ? "Previously explored" : "A place waiting to be discovered."}</p>
                    <button type="button" class="secondary-btn"
                        onclick="openLocation('${region.id}', ${index})">
                        Enter Location
                    </button>
                </article>
            `;
        }).join("")}
    `;

    getElement("region-exploration").hidden = false;
    showSection("region-exploration");
    updateAll();
}

function getRegionClueCount(regionId) {
    return gameState.discoveredClues.filter(
        clue => clue.startsWith(regionId + "-")
    ).length;
}

/* ================= LOCATION EXPLORATION ================= */

function openLocation(regionId, locationIndex) {
    const region = getRegion(regionId);
    if (!region || !region.locations[locationIndex]) return;

    currentRegion = region;
    currentLocation = {
        id: `${regionId}-location-${locationIndex}`,
        index: locationIndex,
        name: region.locations[locationIndex]
    };

    gameState.currentRegion = regionId;
    gameState.currentLocation = currentLocation.id;
    gameState.currentRoom = 0;

    if (!hasVisited(currentLocation.id)) {
        gameState.visitedLocations.push(currentLocation.id);
    }

    saveGame();

    hideExplorationViews();

    getElement("location-title").textContent = currentLocation.name;

    getElement("location-description").textContent =
        `You have entered ${currentLocation.name} in ${region.name}. Explore its rooms and uncover hidden memories.`;

    getElement("location-content").innerHTML = `
        <div class="location-intro-card">
            <div class="region-symbol">${region.symbol}</div>
            <h3>${escapeHTML(currentLocation.name)}</h3>
            <p>${escapeHTML(region.description)}</p>
        </div>
    `;

    renderRoom(0);

    getElement("location-exploration").hidden = false;
    showSection("location-exploration");
}

/* ================= ROOM SYSTEM ================= */

function getRoomData(region, location, roomIndex) {
    const roomNames = [
        "The Entrance",
        "The Hidden Hall",
        "The Memory Chamber",
        "The Secret Sanctuary"
    ];

    const roomDescriptions = [
        "An ancient entrance welcomes you. The air carries whispers from another time.",
        "A mysterious hall contains forgotten symbols and traces of the past.",
        "Fragments of memories appear within this quiet chamber.",
        "You have reached the deepest part of this hidden place."
    ];

    return {
        name: roomNames[roomIndex],
        description: roomDescriptions[roomIndex]
    };
}

function renderRoom(roomIndex) {
    if (!currentRegion || !currentLocation) return;

    const totalRooms = 4;

    if (roomIndex < 0 || roomIndex >= totalRooms) return;

    gameState.currentRoom = roomIndex;
    saveGame();

    const room = getRoomData(currentRegion, currentLocation, roomIndex);
    const roomContainer = getElement("room-container");

    roomContainer.innerHTML = `
        <div class="room-card">
            <p class="section-eyebrow">ROOM ${roomIndex + 1} OF ${totalRooms}</p>
            <h3>${escapeHTML(room.name)}</h3>
            <p>${escapeHTML(room.description)}</p>

            <div class="room-object">
                <span class="room-object-symbol">✧</span>
                <p>A mysterious memory fragment rests here.</p>

                <button type="button" class="primary-btn"
                    onclick="discoverLocationClue(${roomIndex})">
                    Examine Object
                </button>
            </div>
        </div>
    `;

    getElement("previous-room").disabled = roomIndex === 0;

    getElement("next-room").textContent =
        roomIndex === totalRooms - 1 ? "Return to Region" : "Continue";

    getElement("previous-room").onclick = () => {
        renderRoom(gameState.currentRoom - 1);
    };

    getElement("next-room").onclick = () => {
        if (gameState.currentRoom === totalRooms - 1) {
            openRegion(currentRegion.id);
        } else {
            renderRoom(gameState.currentRoom + 1);
        }
    };
}

function discoverLocationClue(roomIndex) {
    if (!currentRegion || !currentLocation) return;

    const clueIndex = (currentLocation.index + roomIndex) % 4;
    const clueId = `${currentRegion.id}-${clueIndex}`;

    if (gameState.discoveredClues.includes(clueId)) {
        showToast("You have already discovered this memory.");
        return;
    }

    gameState.discoveredClues.push(clueId);
    saveGame();

    const roomContainer = getElement("room-container");

    roomContainer.insertAdjacentHTML("beforeend", `
        <div class="discovered-memory">
            <h3>✦ Memory Discovered</h3>
            <p>${escapeHTML(currentRegion.clues[clueIndex])}</p>
        </div>
    `);

    showToast("A forgotten memory has returned!");
    updateAll();
}

/* ================= ARTIFACT PUZZLE ================= */

function openPuzzle(regionId) {
    const region = getRegion(regionId);
    if (!region) return;

    currentRegion = region;

    hideExplorationViews();

    getElement("puzzle-title").textContent =
        `${region.artifact} – Ancient Puzzle`;

    getElement("puzzle-description").textContent =
        `Solve the mystery of ${region.name} to discover its ancient artifact.`;

    const puzzleContent = getElement("puzzle-content");

    if (gameState.solvedArtifacts.includes(regionId)) {
        puzzleContent.innerHTML = `
            <div class="puzzle-card">
                <div class="artifact-symbol">${region.artifactSymbol}</div>
                <h3>Artifact Discovered</h3>
                <p>You have already restored the ${escapeHTML(region.artifact)}.</p>
                <button class="secondary-btn" onclick="openRegion('${region.id}')">
                    Return to Region
                </button>
            </div>
        `;
    } else {
        puzzleContent.innerHTML = `
            <div class="puzzle-card">
                <div class="artifact-symbol">◇</div>
                <h3>${escapeHTML(region.name)}'s Riddle</h3>
                <p>${escapeHTML(region.puzzleQuestion)}</p>

                <label for="puzzle-answer">Your Answer</label>
                <input
                    type="text"
                    id="puzzle-answer"
                    placeholder="Enter your answer..."
                    autocomplete="off"
                >

                <button type="button" class="primary-btn"
                    onclick="checkPuzzleAnswer('${region.id}')">
                    Submit Answer
                </button>

                <p id="puzzle-feedback" class="message-text" aria-live="polite"></p>
            </div>
        `;
    }

    getElement("puzzle-view").hidden = false;
    showSection("puzzle-view");
}

function checkPuzzleAnswer(regionId) {
    const region = getRegion(regionId);
    if (!region) return;

    const input = getElement("puzzle-answer");
    const feedback = getElement("puzzle-feedback");

    if (!input || !feedback) return;

    const answer = input.value.trim().toLowerCase();

    if (!answer) {
        feedback.textContent = "Enter an answer to continue.";
        return;
    }

    if (answer === region.puzzleAnswer.toLowerCase()) {
        if (!gameState.solvedArtifacts.includes(regionId)) {
            gameState.solvedArtifacts.push(regionId);
            gameState.collectedArtifacts.push({
                regionId: regionId,
                name: region.artifact,
                symbol: region.artifactSymbol
            });
        }

        saveGame();

        feedback.textContent = `Correct! You discovered the ${region.artifact}.`;

        showToast(`${region.artifact} collected!`);

        updateAll();

        setTimeout(() => {
            openRegion(regionId);
        }, 1300);
    } else {
        feedback.textContent = "That is not the answer. Think carefully and try again.";
    }
}

/* ================= MYSTERY DISCOVERY ================= */

function discoverMysteryClue() {
    const available = [];

    regions.forEach(region => {
        region.clues.forEach((clue, index) => {
            const clueId = `${region.id}-${index}`;

            if (!gameState.discoveredClues.includes(clueId)) {
                available.push({
                    region,
                    clue,
                    clueId
                });
            }
        });
    });

    const status = getElement("clue-status");
    const message = getElement("clue-message");

    if (available.length === 0) {
        status.textContent = "All available memories have been discovered.";
        message.textContent = "Every clue has returned to MYTHICA.";
        return;
    }

    const selected = available[0];

    gameState.discoveredClues.push(selected.clueId);
    saveGame();

    status.textContent = selected.clue;
    message.textContent = `A memory from ${selected.region.name} has been discovered!`;

    showToast("A new memory has been found.");

    updateAll();
}

/* ================= MEMORY JOURNAL ================= */

function saveMemory() {
    const input = getElement("memory-input");
    const message = getElement("memory-message");

    if (!input || !message) return;

    const text = input.value.trim();

    if (!text) {
        message.textContent = "Write a memory before saving.";
        return;
    }

    gameState.journalEntries.unshift({
        id: Date.now(),
        text: text,
        date: new Date().toLocaleString()
    });

    saveGame();

    input.value = "";
    message.textContent = "Your memory has been saved.";

    renderJournal();
    showToast("Memory added to your journal.");
}

function renderJournal() {
    const list = getElement("memory-list");
    if (!list) return;

    if (gameState.journalEntries.length === 0) {
        list.innerHTML = "<p>No memories recorded yet. Begin your journey!</p>";
        return;
    }

    list.innerHTML = gameState.journalEntries.map(entry => `
        <article class="journal-entry">
            <p>${escapeHTML(entry.text)}</p>
            <small>${escapeHTML(entry.date)}</small>
            <button type="button" class="secondary-btn"
                onclick="deleteMemory(${Number(entry.id)})">
                Delete
            </button>
        </article>
    `).join("");
}

function deleteMemory(id) {
    gameState.journalEntries = gameState.journalEntries.filter(
        entry => entry.id !== id
    );

    saveGame();
    renderJournal();
    showToast("Journal entry deleted.");
}

/* ================= INVENTORY ================= */

function renderInventory() {
    const list = getElement("inventory-list");
    if (!list) return;

    if (gameState.collectedArtifacts.length === 0) {
        list.innerHTML = "<p>No artifacts collected yet. Solve the regional puzzles to find them.</p>";
        return;
    }

    list.innerHTML = gameState.collectedArtifacts.map(artifact => `
        <article class="inventory-item">
            <div class="artifact-symbol">${artifact.symbol}</div>
            <h3>${escapeHTML(artifact.name)}</h3>
            <p>${escapeHTML(getRegion(artifact.regionId)?.name || "")}</p>
        </article>
    `).join("");
}

/* ================= WORLD LORE ================= */

function renderLore() {
    const container = getElement("lore-content");
    if (!container) return;

    container.innerHTML = regions.map(region => `
        <article class="lore-card">
            <div class="region-symbol">${region.symbol}</div>
            <h3>${escapeHTML(region.name)}</h3>
            <p>${escapeHTML(region.lore)}</p>
        </article>
    `).join("");
}

/* ================= WORLD TRANSFORMATION ================= */

function restoreWorld() {
    const message = getElement("world-message");

    const totalArtifacts = regions.length;
    const foundArtifacts = gameState.solvedArtifacts.length;

    if (foundArtifacts === totalArtifacts) {
        gameState.restored = true;

        message.textContent =
            "All eight artifacts have returned. The forgotten world is whole again. MYTHICA remembers.";

        document.body.classList.add("world-restored");

        showToast("MYTHICA has been restored!");
    } else {
        message.textContent =
            `${foundArtifacts} of ${totalArtifacts} artifacts restored. Discover the remaining artifacts to awaken the entire world.`;

        showToast("More memories are waiting to be restored.");
    }

    saveGame();
    updateAll();
}

/* ================= FINAL PROGRESS ================= */

function updateProgress() {
    const totalClues = regions.length * 4;
    const foundClues = gameState.discoveredClues.length;

    const totalArtifacts = regions.length;
    const foundArtifacts = gameState.solvedArtifacts.length;

    const progress = Math.round(
        ((foundClues + foundArtifacts) /
        (totalClues + totalArtifacts)) * 100
    );

    const progressBar = getElement("progress-bar");
    const progressText = getElement("progress-text");

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    if (progressText) {
        progressText.textContent = `${progress}%`;
    }
}

/* ================= UPDATE ALL SECTIONS ================= */

function updateAll() {
    renderJournal();
    renderInventory();
    renderLore();
    updateProgress();

    const worldMessage = getElement("world-message");

    if (worldMessage && !gameState.restored) {
        worldMessage.textContent =
            `${gameState.solvedArtifacts.length} of 8 ancient artifacts have been restored.`;
    }

    const ending = getElement("ending");

    if (ending) {
        ending.classList.toggle(
            "ending-unlocked",
            gameState.solvedArtifacts.length === regions.length
        );
    }

    document.body.classList.toggle(
        "world-restored",
        gameState.restored
    );
}

/* ================= MOBILE NAVIGATION ================= */

function setupNavigation() {
    const menuButton = getElement("menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (!menuButton || !navigation) return;

    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("active");
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
        });
    });
}

/* ================= EVENT LISTENERS ================= */

function setupEventListeners() {
    const discoverButton = getElement("discover-btn");
    const saveButton = getElement("save-memory");
    const transformButton = getElement("transform-btn");

    if (discoverButton) {
        discoverButton.addEventListener("click", discoverMysteryClue);
    }

    if (saveButton) {
        saveButton.addEventListener("click", saveMemory);
    }

    if (transformButton) {
        transformButton.addEventListener("click", restoreWorld);
    }
}

/* ================= INITIALIZATION ================= */

function initializeMythica() {
    setupNavigation();
    setupEventListeners();

    updateAll();
    renderWorldMap();

    if (gameState.restored) {
        document.body.classList.add("world-restored");
    }

    console.log("MYTHICA initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeMythica);

/* ================= END OF MYTHICA SCRIPT ================= */
