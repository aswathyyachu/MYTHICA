


/* =========================================
   MYTHICA - A WORLD THAT REMEMBERS YOU
   8 Regions | Interactive World Exploration
========================================= */

const regions = [
    {
        id: "eldoria",
        name: "Eldoria",
        subtitle: "The Forgotten Kingdom",
        image: "eldoria.png.jpeg",
        description: "An ancient kingdom where forgotten kings once ruled. Its silent castles hold memories of a lost civilization.",
        locations: [
            "The Royal Palace",
            "Forgotten Gardens",
            "The Ancient Library",
            "King's Throne Room",
            "The Hidden Sanctuary"
        ],
        artifact: "The Lost Crown",
        clues: [
            "A crown remembers the king who wore it.",
            "The old throne hides a forgotten name.",
            "The library holds the kingdom's final story.",
            "A secret door waits beneath the palace."
        ],
        lore: "Eldoria was once the heart of a great kingdom. Its memories disappeared when the last king vanished."
    },
    {
        id: "mystwood",
        name: "Mystwood",
        subtitle: "The Whispering Forest",
        image: "mystwood.png.jpeg",
        description: "A magical forest filled with ancient trees, hidden pathways and mysterious whispers.",
        locations: [
            "Whispering Woods",
            "The Moonlit Lake",
            "Ancient Tree Shrine",
            "The Fairy Garden",
            "Hidden Forest Cave"
        ],
        artifact: "The Emerald Heart",
        clues: [
            "The oldest tree remembers everything.",
            "Follow the whispers near the lake.",
            "A green light guides the forgotten path.",
            "The forest protects its deepest secret."
        ],
        lore: "Mystwood is a living forest. Every tree carries a memory from the world before time."
    },
    {
        id: "frostvale",
        name: "Frostvale",
        subtitle: "The Silent Realm",
        image: "frostvale.png.jpeg",
        description: "A frozen land of endless snow, ancient ice structures and secrets buried beneath the frost.",
        locations: [
            "Frozen Castle",
            "Crystal Mountains",
            "The Silent Village",
            "Frozen Waterfall",
            "Ice Temple"
        ],
        artifact: "The Frozen Crystal",
        clues: [
            "Beneath the snow lies an old memory.",
            "The frozen waterfall hides a passage.",
            "The crystal shines when truth is near.",
            "The silent temple remembers the past."
        ],
        lore: "Frostvale became silent after an ancient winter covered its cities in ice."
    },
    {
        id: "aetheria",
        name: "Aetheria",
        subtitle: "The Sky of Secrets",
        image: "aetheria.png.jpeg",
        description: "A world above the clouds, where floating islands and forgotten sky temples guard ancient secrets.",
        locations: [
            "Floating Islands",
            "Celestial Palace",
            "Cloud Gardens",
            "Sky Observatory",
            "Temple of Stars"
        ],
        artifact: "The Star Compass",
        clues: [
            "The stars point towards forgotten places.",
            "A floating island holds an old secret.",
            "The sky temple remembers the first traveller.",
            "The compass follows the light of truth."
        ],
        lore: "Aetheria floats above the world, protecting secrets that were never written in history."
    },
    {
        id: "abyssora",
        name: "Abyssora",
        subtitle: "The Kingdom Beneath",
        image: "Abyssora_ Pearl of the Sunken Kingdom.png",
        description: "A mysterious underwater kingdom hidden beneath deep blue waters, filled with forgotten treasures.",
        locations: [
            "Sunken Palace",
            "Coral Gardens",
            "Pearl Cavern",
            "The Forgotten Harbour",
            "Temple of Tides"
        ],
        artifact: "The Ocean Pearl",
        clues: [
            "The ocean keeps what the world forgets.",
            "A pearl shines beneath the ancient palace.",
            "The tides reveal a hidden entrance.",
            "The deepest chamber holds the truth."
        ],
        lore: "Abyssora was once a beautiful kingdom that disappeared beneath the ocean."
    },
    {
        id: "emberfall",
        name: "Emberfall",
        subtitle: "Land of Eternal Flame",
        image: "Emberfall_ Citadel of Flame.png",
        description: "A fiery kingdom of glowing mountains, ancient fortresses and the eternal power of flame.",
        locations: [
            "Flame Citadel",
            "Magma Caverns",
            "Ashen Valley",
            "The Fire Temple",
            "Ember Throne"
        ],
        artifact: "The Flame Core",
        clues: [
            "The eternal flame remembers its origin.",
            "A hidden path lies beneath the citadel.",
            "The ashes reveal an ancient symbol.",
            "The fire protects the final secret."
        ],
        lore: "Emberfall was built around an eternal flame believed to hold the world's first memory."
    },
    {
        id: "moonveil",
        name: "Moonveil",
        subtitle: "Realm of Dreams",
        image: "Moonlit Fantasy Palace and Floating Isles.png",
        description: "A dreamlike realm beneath the moon, where floating palaces and mysterious reflections reveal forgotten memories.",
        locations: [
            "Moonlit Palace",
            "Dreaming Gardens",
            "Mirror Lake",
            "Starlight Bridge",
            "The Dream Temple"
        ],
        artifact: "The Dream Mirror",
        clues: [
            "Dreams reveal what the eyes cannot see.",
            "The mirror reflects a forgotten memory.",
            "The moon lights the hidden bridge.",
            "The dream temple guards the final truth."
        ],
        lore: "Moonveil exists between dreams and memories. Nothing here is ever truly forgotten."
    },
    {
        id: "solmara",
        name: "Solmara",
        subtitle: "Kingdom of Light",
        image: "salmora.png.jpeg",
        description: "A radiant kingdom filled with golden architecture, sacred gardens and the everlasting power of light.",
        locations: [
            "Golden Palace",
            "Sun Temple",
            "Radiant Gardens",
            "Lightfall Sanctuary",
            "The Sacred Hall"
        ],
        artifact: "The Sun Relic",
        clues: [
            "The first light remembers the beginning.",
            "Golden walls hide an ancient message.",
            "The sun temple holds the forgotten truth.",
            "The final light connects every memory."
        ],
        lore: "Solmara is the kingdom of light, believed to preserve the final memory of the ancient world."
    }
];

const STORAGE_KEY = "mythica_world_save";

let currentRegion = null;
let currentLocation = null;
let discoveredClues = [];
let collectedArtifacts = [];
let journalEntries = [];

function getElement(id) {
    return document.getElementById(id);
}

function showToast(message) {
    const toast = getElement("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function saveProgress() {
    const saveData = {
        discoveredClues,
        collectedArtifacts,
        journalEntries
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
}

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!saved) return;

        discoveredClues = saved.discoveredClues || [];
        collectedArtifacts = saved.collectedArtifacts || [];
        journalEntries = saved.journalEntries || [];
    } catch (error) {
        console.error("Could not load MYTHICA progress:", error);
    }
}

/* =========================================
   WORLD MAP - DISPLAY ALL 8 REGIONS
========================================= */

function renderWorldMap() {
    const grid = getElement("region-grid");

    if (!grid) {
        console.error("region-grid element is missing in index.html");
        return;
    }

    hideExplorationViews();

    grid.innerHTML = "";

    regions.forEach((region, index) => {
        const card = document.createElement("article");

        card.className = "region-card";
        card.dataset.region = region.id;

        card.innerHTML = `
            <div class="region-image-wrapper">
                <img
                    src="${region.image}"
                    alt="${region.name}"
                    class="region-image"
                    loading="lazy"
                >
                <span class="region-number">
                    0${index + 1}
                </span>
            </div>

            <div class="region-card-content">
                <p class="region-subtitle">${region.subtitle}</p>
                <h3>${region.name}</h3>
                <p class="region-description">
                    ${region.description}
                </p>

                <button
                    type="button"
                    class="primary-btn explore-region-btn"
                    data-region-id="${region.id}"
                >
                    EXPLORE REGION
                </button>
            </div>
        `;

        const image = card.querySelector("img");

        image.addEventListener("error", () => {
            image.alt = `${region.name} image unavailable`;
            image.classList.add("image-unavailable");
        });

        grid.appendChild(card);
    });

    updateInventory();
    updateJournal();

    getElement("world-map")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =========================================
   NAVIGATION / VIEW CONTROL
========================================= */

function hideExplorationViews() {
    [
        "region-exploration",
        "location-exploration",
        "puzzle-view"
    ].forEach(id => {
        const section = getElement(id);

        if (section) {
            section.hidden = true;
        }
    });
}

function showSection(id) {
    hideExplorationViews();

    const section = getElement(id);

    if (section) {
        section.hidden = false;
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

/* =========================================
   OPEN A REGION
========================================= */

function openRegion(regionId) {
    const region = regions.find(item => item.id === regionId);

    if (!region) return;

    currentRegion = region;

    const title = getElement("region-title");
    const description = getElement("region-description");
    const content = getElement("region-content");
    const locationGrid = getElement("location-grid");

    if (!title || !description || !content || !locationGrid) {
        showToast("Region section is incomplete in index.html.");
        return;
    }

    title.textContent = region.name;
    description.textContent = region.description;

    content.innerHTML = `
        <div class="region-detail">
            <img
                src="${region.image}"
                alt="${region.name}"
                class="region-detail-image"
            >

            <div class="region-detail-info">
                <p class="section-eyebrow">${region.subtitle}</p>
                <h3>${region.name}</h3>
                <p>${region.lore}</p>
                <p><strong>Ancient Artifact:</strong> ${region.artifact}</p>
            </div>
        </div>
    `;

    locationGrid.innerHTML = "";

    region.locations.forEach((location, index) => {
        const card = document.createElement("article");

        card.className = "location-card";

        card.innerHTML = `
            <span class="location-number">0${index + 1}</span>
            <h3>${location}</h3>
            <p>Discover the hidden memories of this place.</p>

            <button
                type="button"
                class="secondary-btn open-location-btn"
                data-location-index="${index}"
            >
                ENTER LOCATION
            </button>
        `;

        locationGrid.appendChild(card);
    });

    showSection("region-exploration");
}

/* =========================================
   LOCATION EXPLORATION
========================================= */

function openLocation(index) {
    if (!currentRegion) return;

    const location = currentRegion.locations[index];

    if (!location) return;

    currentLocation = {
        name: location,
        index
    };

    const title = getElement("location-title");
    const description = getElement("location-description");
    const content = getElement("location-content");
    const room = getElement("room-container");

    if (!title || !description || !content || !room) return;

    title.textContent = location;
    description.textContent =
        `You have entered ${location} in ${currentRegion.name}.`;

    content.innerHTML = `
        <div class="location-intro">
            <p>${currentRegion.lore}</p>
        </div>
    `;

    room.innerHTML = `
        <div class="room-card">
            <h3>${location}</h3>
            <p>
                Look carefully. Every forgotten place
                contains a memory waiting to be discovered.
            </p>

            <button
                type="button"
                class="primary-btn"
                id="discover-location-clue"
            >
                DISCOVER MEMORY
            </button>
        </div>
    `;

    showSection("location-exploration");
}

/* =========================================
   CLUE DISCOVERY
========================================= */

function discoverClue() {
    if (!currentRegion) {
        showToast("Choose a region first.");
        return;
    }

    const clueKey = `${currentRegion.id}-${currentLocation?.index ?? "general"}`;

    if (discoveredClues.includes(clueKey)) {
        showToast("You have already discovered this memory.");
        return;
    }

    const clueIndex = discoveredClues.filter(
        clue => clue.startsWith(`${currentRegion.id}-`)
    ).length;

    const clue = currentRegion.clues[
        clueIndex % currentRegion.clues.length
    ];

    discoveredClues.push(clueKey);

    const status = getElement("clue-status");
    const message = getElement("clue-message");

    if (status) {
        status.textContent = "Memory discovered!";
    }

    if (message) {
        message.textContent = clue;
    }

    saveProgress();
    updateProgress();

    showToast("A forgotten memory has returned!");
}

/* =========================================
   ARTIFACT PUZZLE
========================================= */

function openPuzzle() {
    if (!currentRegion) {
        showToast("Explore a region first.");
        return;
    }

    const title = getElement("puzzle-title");
    const description = getElement("puzzle-description");
    const content = getElement("puzzle-content");

    if (!title || !description || !content) return;

    title.textContent = `${currentRegion.artifact} Puzzle`;
    description.textContent =
        `Solve the ancient challenge to discover the artifact of ${currentRegion.name}.`;

    content.innerHTML = `
        <div class="artifact-puzzle">
            <h3>${currentRegion.artifact}</h3>
            <p>
                What do you think is the most important thing
                that keeps a forgotten world alive?
            </p>

            <input
                type="text"
                id="puzzle-answer"
                placeholder="Enter your answer"
            >

            <button
                type="button"
                class="primary-btn"
                id="submit-puzzle"
            >
                SUBMIT ANSWER
            </button>

            <p id="puzzle-feedback"></p>
        </div>
    `;

    showSection("puzzle-view");
}

function checkPuzzle() {
    const answer = getElement("puzzle-answer");
    const feedback = getElement("puzzle-feedback");

    if (!answer || !feedback || !currentRegion) return;

    if (answer.value.trim().toLowerCase() === "memory") {
        feedback.textContent =
            `Correct! You discovered ${currentRegion.artifact}.`;

        if (!collectedArtifacts.includes(currentRegion.id)) {
            collectedArtifacts.push(currentRegion.id);
        }

        saveProgress();
        updateInventory();
        updateProgress();

        showToast("Ancient artifact collected!");
    } else {
        feedback.textContent =
            "Not quite. Think about what makes a world unforgettable.";
    }
}

/* =========================================
   MEMORY JOURNAL
========================================= */

function updateJournal() {
    const list = getElement("memory-list");

    if (!list) return;

    list.innerHTML = "";

    journalEntries.forEach((entry, index) => {
        const item = document.createElement("li");

        item.textContent = entry;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.className = "secondary-btn";

        removeButton.addEventListener("click", () => {
            journalEntries.splice(index, 1);
            saveProgress();
            updateJournal();
        });

        item.appendChild(removeButton);
        list.appendChild(item);
    });
}

function saveMemory() {
    const input = getElement("memory-input");

    if (!input || !input.value.trim()) {
        showToast("Write a memory first.");
        return;
    }

    journalEntries.push(input.value.trim());

    input.value = "";

    saveProgress();
    updateJournal();

    const message = getElement("memory-message");

    if (message) {
        message.textContent = "Your memory has been saved.";
    }

    showToast("Memory added to your journal!");
}

/* =========================================
   INVENTORY
========================================= */

function updateInventory() {
    const list = getElement("inventory-list");

    if (!list) return;

    list.innerHTML = "";

    if (collectedArtifacts.length === 0) {
        list.innerHTML = "<li>No artifacts collected yet.</li>";
        return;
    }

    collectedArtifacts.forEach(regionId => {
        const region = regions.find(item => item.id === regionId);

        if (!region) return;

        const item = document.createElement("li");
        item.textContent = region.artifact;

        list.appendChild(item);
    });
}

/* =========================================
   LORE
========================================= */

function renderLore() {
    const container = getElement("lore-content");

    if (!container) return;

    container.innerHTML = "";

    regions.forEach(region => {
        const card = document.createElement("article");

        card.className = "lore-card";

        card.innerHTML = `
            <h3>${region.name}</h3>
            <p>${region.lore}</p>
        `;

        container.appendChild(card);
    });
}

/* =========================================
   WORLD TRANSFORMATION
========================================= */

function restoreWorld() {
    const message = getElement("world-message");

    if (!message) return;

    const totalArtifacts = collectedArtifacts.length;

    if (totalArtifacts === 8) {
        message.textContent =
            "All eight artifacts have returned. MYTHICA remembers its past once again.";
    } else if (totalArtifacts > 0) {
        message.textContent =
            `${totalArtifacts} of 8 ancient artifacts have been restored. The world is slowly awakening.`;
    } else {
        message.textContent =
            "The world is waiting for its memories to return. Explore the regions and discover their artifacts.";
    }

    showToast("The world responds to your memories!");
}

/* =========================================
   PROGRESS
========================================= */

function updateProgress() {
    const total = 8;
    const progress = Math.round(
        (collectedArtifacts.length / total) * 100
    );

    const bar = getElement("progress-bar");
    const text = getElement("progress-text");

    if (bar) {
        bar.style.width = `${progress}%`;
    }

    if (text) {
        text.textContent = `${progress}%`;
    }
}

/* =========================================
   EVENT LISTENERS
========================================= */

document.addEventListener("click", event => {
    const regionButton = event.target.closest(".explore-region-btn");

    if (regionButton) {
        openRegion(regionButton.dataset.regionId);
        return;
    }

    const locationButton = event.target.closest(".open-location-btn");

    if (locationButton) {
        openLocation(Number(locationButton.dataset.locationIndex));
        return;
    }

    if (event.target.closest("#discover-location-clue")) {
        discoverClue();
        return;
    }

    if (event.target.closest("#submit-puzzle")) {
        checkPuzzle();
    }
});

getElement("save-memory")?.addEventListener("click", saveMemory);

getElement("discover-btn")?.addEventListener("click", discoverClue);

getElement("transform-btn")?.addEventListener("click", restoreWorld);

getElement("previous-room")?.addEventListener("click", () => {
    if (currentLocation && currentLocation.index > 0) {
        openLocation(currentLocation.index - 1);
    }
});

getElement("next-room")?.addEventListener("click", () => {
    if (
        currentRegion &&
        currentLocation &&
        currentLocation.index < currentRegion.locations.length - 1
    ) {
        openLocation(currentLocation.index + 1);
    }
});

getElement("menu-toggle")?.addEventListener("click", () => {
    document.querySelector(".main-nav")?.classList.toggle("active");
});

/* =========================================
   INITIALIZE MYTHICA
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    loadProgress();
    renderWorldMap();
    renderLore();
    updateInventory();
    updateJournal();
    updateProgress();

    console.log("MYTHICA initialized with all 8 regions.");
});
