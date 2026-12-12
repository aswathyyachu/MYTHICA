
/* ==========================================
   MYTHICA – A WORLD THAT REMEMBERS YOU
   Main JavaScript
========================================== */

"use strict";

/* ---------- 1. REGION DATA ---------- */

const regions = [
    {
        id: "eldoria",
        name: "Eldoria",
        subtitle: "The Forgotten Kingdom",
        image: "eldoria.png.jpeg",
        description: "A forgotten kingdom where ancient memories sleep beneath the ruins.",
        artifact: "Lost Crown",
        answer: "crown",
        lore: "The Lost Crown once united the kingdom. Its power was not held in gold, but in the memories of its people.",
        locations: [
            "The Ancient Gates",
            "The Forgotten Throne",
            "The Silent Library",
            "The Fallen Courtyard",
            "The Crown Chamber"
        ],
        clues: [
            "A kingdom remembers its rulers through the stories they leave behind.",
            "The throne stands empty, but its shadow still watches.",
            "Within forgotten books, the truth refuses to disappear.",
            "The kingdom was not lost in war, but in forgotten memories."
        ]
    },
    {
        id: "mystwood",
        name: "Mystwood",
        subtitle: "The Whispering Forest",
        image: "mystwood.png.jpeg",
        description: "A mysterious forest filled with whispering trees and hidden memories.",
        artifact: "Emerald Heart",
        answer: "heart",
        lore: "The Emerald Heart protects the living forest. Every tree carries a memory of the world.",
        locations: [
            "The Whispering Entrance",
            "The Ancient Tree",
            "The Moonlit Pond",
            "The Hidden Grove",
            "The Emerald Sanctuary"
        ],
        clues: [
            "The forest speaks to those who learn to listen.",
            "The oldest tree remembers the first sunrise.",
            "The pond reflects memories rather than faces.",
            "The forest survives because its roots remember."
        ]
    },
    {
        id: "frostvale",
        name: "Frostvale",
        subtitle: "The Silent Realm",
        image: "frostvale.png.jpeg",
        description: "A frozen land where time stands still and forgotten memories remain beneath the ice.",
        artifact: "Frozen Crystal",
        answer: "crystal",
        lore: "The Frozen Crystal preserves memories that time could never destroy.",
        locations: [
            "The Frozen Bridge",
            "The Crystal Cavern",
            "The Silent Village",
            "The Icebound Temple",
            "The Frozen Sanctuary"
        ],
        clues: [
            "Even silence carries the memory of a voice.",
            "Beneath the ice, the past remains untouched.",
            "The village remembers the warmth it once knew.",
            "Time may freeze, but memories continue to shine."
        ]
    },
    {
        id: "aetheria",
        name: "Aetheria",
        subtitle: "The Sky of Secrets",
        image: "aetheria.png.jpeg",
        description: "A floating realm of ancient secrets, distant stars and forgotten skies.",
        artifact: "Star Compass",
        answer: "compass",
        lore: "The Star Compass guides lost souls toward the memories they seek.",
        locations: [
            "The Floating Isles",
            "The Celestial Bridge",
            "The Observatory",
            "The Cloud Palace",
            "The Star Sanctuary"
        ],
        clues: [
            "The sky holds secrets that the earth cannot contain.",
            "Every star marks a memory in the endless darkness.",
            "The observatory watched the world change.",
            "A lost traveller needs more than a destination."
        ]
    },
    {
        id: "abyssora",
        name: "Abyssora",
        subtitle: "The Kingdom Beneath",
        image: "Abyssora_ Pearl of the Sunken Kingdom.png",
        description: "A hidden underwater kingdom where forgotten treasures rest beneath the waves.",
        artifact: "Ocean Pearl",
        answer: "pearl",
        lore: "The Ocean Pearl carries the memories of the kingdom beneath the sea.",
        locations: [
            "The Sunken Gate",
            "The Coral Gardens",
            "The Forgotten Ship",
            "The Deepwater Temple",
            "The Pearl Chamber"
        ],
        clues: [
            "The ocean keeps what the world has forgotten.",
            "Coral grows around the memories of the past.",
            "The sunken ship carries stories from another age.",
            "Deep beneath the waves, a single treasure remains."
        ]
    },
    {
        id: "emberfall",
        name: "Emberfall",
        subtitle: "Land of Eternal Flame",
        image: "Emberfall_ Citadel of Flame.png",
        description: "A land of eternal fire where courage and ancient power remain alive.",
        artifact: "Flame Core",
        answer: "flame",
        lore: "The Flame Core represents the courage that survives even the darkest moments.",
        locations: [
            "The Ashen Path",
            "The Ember Bridge",
            "The Fire Temple",
            "The Burning Citadel",
            "The Flame Sanctuary"
        ],
        clues: [
            "Fire can destroy, but it can also illuminate.",
            "The ash remembers everything that once burned.",
            "The temple protects a power older than the kingdom.",
            "True courage shines even when darkness surrounds it."
        ]
    },
    {
        id: "moonveil",
        name: "Moonveil",
        subtitle: "Realm of Dreams",
        image: "Moonlit Fantasy Palace and Floating Isles.png",
        description: "A dreamlike realm where moonlight reveals hidden memories.",
        artifact: "Dream Mirror",
        answer: "mirror",
        lore: "The Dream Mirror reveals the memories hidden within the heart.",
        locations: [
            "The Moonlit Garden",
            "The Dreaming Bridge",
            "The Silver Palace",
            "The Starlight Hall",
            "The Mirror Sanctuary"
        ],
        clues: [
            "Dreams reveal what waking eyes cannot see.",
            "Moonlight remembers every wish made beneath it.",
            "The palace was built from forgotten dreams.",
            "Sometimes the answer is found by looking within."
        ]
    },
    {
        id: "solmara",
        name: "Solmara",
        subtitle: "Kingdom of Light",
        image: "salmora.png.jpeg",
        description: "A radiant kingdom where light protects the final memories of the world.",
        artifact: "Sun Relic",
        answer: "sun",
        lore: "The Sun Relic restores the light that connects every forgotten region.",
        locations: [
            "The Golden Entrance",
            "The Sunlit Gardens",
            "The Hall of Light",
            "The Radiant Tower",
            "The Solar Sanctuary"
        ],
        clues: [
            "Light reveals what darkness tries to hide.",
            "The garden remembers the first rays of sunlight.",
            "The tower watched over every kingdom.",
            "The final light connects all the memories."
        ]
    }
];


/* ---------- 2. SAVE DATA ---------- */

const STORAGE_KEY = "mythica_world_save";

function createDefaultSave() {
    return {
        discoveredClues: {},
        collectedArtifacts: [],
        journalEntries: [],
        completedRegions: [],
        selectedRegion: null,
        selectedLocation: null
    };
}

function loadSave() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return createDefaultSave();

        const data = JSON.parse(saved);
        const defaults = createDefaultSave();

        return {
            ...defaults,
            ...data,
            discoveredClues: data.discoveredClues || {},
            collectedArtifacts: data.collectedArtifacts || [],
            journalEntries: data.journalEntries || [],
            completedRegions: data.completedRegions || []
        };
    } catch (error) {
        console.warn("Could not load saved progress:", error);
        return createDefaultSave();
    }
}

let saveData = loadSave();

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch (error) {
        console.warn("Could not save progress:", error);
        showToast("Your progress could not be saved.");
    }
}


/* ---------- 3. HTML HELPERS ---------- */

function getElement(id) {
    return document.getElementById(id);
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

function showToast(message) {
    const toast = getElement("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.hidden = true;
    }, 2800);
}

function showSection(id) {
    const section = getElement(id);

    if (!section) return;

    section.hidden = false;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* ---------- 4. WORLD MAP ---------- */

function renderWorldMap() {
    const container = getElement("region-grid");

    if (!container) return;

    container.innerHTML = regions.map((region, index) => {
        const completed = saveData.completedRegions.includes(region.id);

        return `
            <button
                class="region-marker"
                type="button"
                data-region="${region.id}"
                aria-label="Explore ${escapeHTML(region.name)}"
            >
                <img
                    src="${escapeHTML(region.image)}"
                    alt="${escapeHTML(region.name)}"
                    loading="lazy"
                >

                <h3>${index + 1}. ${escapeHTML(region.name)}</h3>

                <p>${escapeHTML(region.subtitle)}</p>

                <span>${completed ? "✓ Restored" : "Explore Region"}</span>
            </button>
        `;
    }).join("");
}


/* ---------- 5. OPEN A REGION ---------- */

function openRegion(regionId) {
    const region = regions.find(item => item.id === regionId);

    if (!region) return;

    saveData.selectedRegion = regionId;
    saveData.selectedLocation = null;

    saveProgress();

    const title = getElement("region-title");
    const description = getElement("region-description");
    const content = getElement("region-content");

    if (title) title.textContent = region.name;
    if (description) description.textContent = region.description;

    if (content) {
        content.innerHTML = `
            <div class="region-introduction">
                <img
                    src="${escapeHTML(region.image)}"
                    alt="${escapeHTML(region.name)}"
                >

                <h3>${escapeHTML(region.subtitle)}</h3>

                <p>${escapeHTML(region.lore)}</p>
            </div>
        `;
    }

    renderLocations(region);
    updateRegionProgress(region);

    showSection("region-exploration");
}


/* ---------- 6. LOCATION LIST ---------- */

function renderLocations(region) {
    const container = getElement("location-grid");

    if (!container) return;

    container.innerHTML = region.locations.map((location, index) => {
        const isClueLocation = index < 4;

        const clueFound =
            (saveData.discoveredClues[region.id] || []).includes(index);

        return `
            <button
                class="location-card"
                type="button"
                data-location="${index}"
            >
                <img
                    src="${escapeHTML(region.image)}"
                    alt="${escapeHTML(location)}"
                    loading="lazy"
                >

                <div class="location-card-content">
                    <h3>${escapeHTML(location)}</h3>

                    <p>
                        ${
                            isClueLocation
                                ? (clueFound ? "Memory discovered ✓" : "Hidden memory waiting")
                                : "Artifact chamber"
                        }
                    </p>
                </div>
            </button>
        `;
    }).join("");
}


/* ---------- 7. OPEN A LOCATION ---------- */

function openLocation(locationIndex) {
    const region = regions.find(
        item => item.id === saveData.selectedRegion
    );

    if (!region) {
        showToast("Please select a region first.");
        return;
    }

    const location = region.locations[locationIndex];

    if (!location) return;

    saveData.selectedLocation = locationIndex;
    saveProgress();

    const title = getElement("location-title");
    const description = getElement("location-description");
    const room = getElement("room-container");

    if (title) title.textContent = location;

    if (description) {
        description.textContent =
            `You have entered ${location} in ${region.name}. Explore carefully and discover what this place remembers.`;
    }

    if (room) {
        const isClueLocation = locationIndex < 4;

        const alreadyFound =
            (saveData.discoveredClues[region.id] || [])
            .includes(locationIndex);

        room.innerHTML = `
            <div class="room-scene">
                <img
                    src="${escapeHTML(region.image)}"
                    alt="${escapeHTML(location)}"
                >

                <h3>${escapeHTML(location)}</h3>

                <p>
                    ${isClueLocation
                        ? "An ancient memory is hidden in this place."
                        : "The final chamber holds the region's ancient artifact."
                    }
                </p>

                ${
                    isClueLocation
                        ? `
                            <button
                                class="primary-btn"
                                type="button"
                                id="room-discover-btn"
                                ${alreadyFound ? "disabled" : ""}
                            >
                                ${alreadyFound ? "Memory Already Found" : "Discover Hidden Memory"}
                            </button>
                        `
                        : `
                            <button
                                class="primary-btn"
                                type="button"
                                id="room-puzzle-btn"
                            >
                                Enter Artifact Puzzle
                            </button>
                        `
                }
            </div>
        `;
    }

    showSection("location-exploration");
}


/* ---------- 8. DISCOVER CLUES ---------- */

function discoverClue() {
    const region = regions.find(
        item => item.id === saveData.selectedRegion
    );

    const locationIndex = saveData.selectedLocation;

    if (!region || locationIndex === null || locationIndex >= 4) {
        showToast("No hidden memory is available here.");
        return;
    }

    if (!saveData.discoveredClues[region.id]) {
        saveData.discoveredClues[region.id] = [];
    }

    const clues = saveData.discoveredClues[region.id];

    if (clues.includes(locationIndex)) {
        showToast("You have already discovered this memory.");
        return;
    }

    clues.push(locationIndex);

    saveProgress();

    const message = getElement("clue-message");

    if (message) {
        message.textContent = region.clues[locationIndex];
    }

    const status = getElement("clue-status");

    if (status) {
        status.textContent =
            `${clues.length} of 4 memories discovered`;
    }

    const button = getElement("room-discover-btn");

    if (button) {
        button.textContent = "Memory Discovered";
        button.disabled = true;
    }

    updateRegionProgress(region);
    renderLocations(region);
    updateWorldProgress();

    showToast("A forgotten memory has been discovered!");
}


/* ---------- 9. ARTIFACT PUZZLE ---------- */

function openPuzzle() {
    const region = regions.find(
        item => item.id === saveData.selectedRegion
    );

    if (!region) return;

    const title = getElement("puzzle-title");
    const description = getElement("puzzle-description");
    const content = getElement("puzzle-content");

    if (title) {
        title.textContent = `${region.name} – Artifact Puzzle`;
    }

    if (description) {
        description.textContent =
            `Four memories have been hidden across this region. The artifact is called the ${region.artifact}. Enter the artifact's key word to recover it.`;
    }

    if (content) {
        content.innerHTML = `
            <div class="artifact-puzzle">
                <h3>${escapeHTML(region.artifact)}</h3>

                <p>
                    The ancient artifact waits to be remembered.
                    What is its key word?
                </p>

                <input
                    id="puzzle-answer"
                    type="text"
                    placeholder="Enter the answer..."
                    autocomplete="off"
                >

                <button
                    class="primary-btn"
                    type="button"
                    id="submit-puzzle"
                >
                    Unlock Artifact
                </button>

                <p id="puzzle-feedback" aria-live="polite"></p>
            </div>
        `;
    }

    showSection("puzzle-view");
}

function solvePuzzle() {
    const region = regions.find(
        item => item.id === saveData.selectedRegion
    );

    if (!region) return;

    const answerInput = getElement("puzzle-answer");
    const feedback = getElement("puzzle-feedback");

    if (!answerInput || !feedback) return;

    const answer = answerInput.value.trim().toLowerCase();

    if (!answer) {
        feedback.textContent = "Enter your answer first.";
        return;
    }

    const foundClues = saveData.discoveredClues[region.id] || [];

    if (foundClues.length < 4) {
        feedback.textContent =
            "Discover all four hidden memories before solving this puzzle.";
        return;
    }

    if (answer !== region.answer) {
        feedback.textContent =
            "That is not the correct answer. Study the memories again.";
        return;
    }

    if (!saveData.collectedArtifacts.includes(region.id)) {
        saveData.collectedArtifacts.push(region.id);
    }

    if (!saveData.completedRegions.includes(region.id)) {
        saveData.completedRegions.push(region.id);
    }

    saveProgress();

    feedback.textContent =
        `Success! You recovered the ${region.artifact}.`;

    updateInventory();
    updateRegionProgress(region);
    updateWorldProgress();
    renderWorldMap();

    const mystery = getElement("clue-message");

    if (mystery) {
        mystery.textContent =
            `The ${region.artifact} has been restored. ${region.lore}`;
    }

    showToast(`${region.artifact} recovered!`);
}


/* ---------- 10. INVENTORY ---------- */

function updateInventory() {
    const container = getElement("inventory-list");

    if (!container) return;

    if (saveData.collectedArtifacts.length === 0) {
        container.innerHTML = `
            <p>No artifacts collected yet. Explore the regions to find them.</p>
        `;
        return;
    }

    container.innerHTML = saveData.collectedArtifacts.map(id => {
        const region = regions.find(item => item.id === id);

        if (!region) return "";

        return `
            <div class="inventory-item">
                <div class="inventory-symbol">✧</div>
                <h3>${escapeHTML(region.artifact)}</h3>
                <p>${escapeHTML(region.name)}</p>
            </div>
        `;
    }).join("");
}


/* ---------- 11. MEMORY JOURNAL ---------- */

function updateJournal() {
    const container = getElement("memory-list");

    if (!container) return;

    if (saveData.journalEntries.length === 0) {
        container.innerHTML =
            "<p>Your journal is empty. Save your first memory.</p>";
        return;
    }

    container.innerHTML = saveData.journalEntries.map(entry => `
        <article class="journal-entry">
            <p>${escapeHTML(entry.text)}</p>
            <small>${escapeHTML(entry.date)}</small>
        </article>
    `).join("");
}

function saveJournalEntry() {
    const input = getElement("memory-input");
    const message = getElement("memory-message");

    if (!input) return;

    const text = input.value.trim();

    if (!text) {
        if (message) message.textContent = "Write a memory first.";
        return;
    }

    saveData.journalEntries.unshift({
        text,
        date: new Date().toLocaleString()
    });

    saveProgress();
    updateJournal();

    input.value = "";

    if (message) {
        message.textContent = "Your memory has been saved.";
    }

    showToast("Memory saved to your journal.");
}


/* ---------- 12. REGION PROGRESS ---------- */

function updateRegionProgress(region) {
    const clues = saveData.discoveredClues[region.id] || [];

    const clueText = getElement("region-progress-text");
    const progressFill = getElement("region-progress-fill");
    const status = getElement("clue-status");

    const artifactCollected =
        saveData.collectedArtifacts.includes(region.id);

    const percentage =
        Math.round(((clues.length + (artifactCollected ? 1 : 0)) / 5) * 100);

    if (clueText) {
        clueText.textContent =
            `${clues.length}/4 clues · ${artifactCollected ? "Artifact recovered" : "Artifact not recovered"}`;
    }

    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }

    if (status) {
        status.textContent = `${clues.length} of 4 memories discovered`;
    }
}


/* ---------- 13. WORLD RESTORATION ---------- */

function updateWorldProgress() {
    const total = regions.length;

    const completed = saveData.completedRegions.length;

    const percentage = Math.round((completed / total) * 100);

    const message = getElement("world-message");

    if (message) {
        message.textContent =
            `${completed} of ${total} regions restored. The world is ${percentage}% complete.`;
    }

    const fill = getElement("restoration-progress-fill");

    if (fill) {
        fill.style.width = `${percentage}%`;
    }

    const ending = getElement("ending");

    if (ending) {
        ending.hidden = completed !== total;
    }
}


/* ---------- 14. LORE SECTION ---------- */

function renderLore() {
    const container = getElement("lore-content");

    if (!container) return;

    container.innerHTML = `
        <div class="lore-grid">
            ${regions.map(region => `
                <article class="lore-card">
                    <h3>${escapeHTML(region.name)}</h3>
                    <p>${escapeHTML(region.lore)}</p>
                    <p><strong>Artifact:</strong> ${escapeHTML(region.artifact)}</p>
                </article>
            `).join("")}
        </div>
    `;
}


/* ---------- 15. NAVIGATION ---------- */

function setupNavigation() {
    document.querySelectorAll(".main-nav a").forEach(link => {
        link.addEventListener("click", () => {
            const nav = document.querySelector(".main-nav");

            if (nav) nav.classList.remove("active");
        });
    });

    const menuButton = getElement("menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", () => {
            nav.classList.toggle("active");
        });
    }

    document.querySelectorAll("[data-region]").forEach(button => {
        button.addEventListener("click", () => {
            openRegion(button.dataset.region);
        });
    });
}


/* ---------- 16. EVENT LISTENERS ---------- */

function setupEvents() {
    const regionGrid = getElement("region-grid");

    if (regionGrid) {
        regionGrid.addEventListener("click", event => {
            const button = event.target.closest("[data-region]");

            if (button) {
                openRegion(button.dataset.region);
            }
        });
    }

    const locationGrid = getElement("location-grid");

    if (locationGrid) {
        locationGrid.addEventListener("click", event => {
            const button = event.target.closest("[data-location]");

            if (button) {
                openLocation(Number(button.dataset.location));
            }
        });
    }

    const discoverButton = getElement("discover-btn");

    if (discoverButton) {
        discoverButton.addEventListener("click", discoverClue);
    }

    const saveButton = getElement("save-memory");

    if (saveButton) {
        saveButton.addEventListener("click", saveJournalEntry);
    }

    const puzzleContent = getElement("puzzle-content");

    if (puzzleContent) {
        puzzleContent.addEventListener("click", event => {
            if (event.target.id === "submit-puzzle") {
                solvePuzzle();
            }
        });

        puzzleContent.addEventListener("keydown", event => {
            if (
                event.key === "Enter" &&
                event.target.id === "puzzle-answer"
            ) {
                solvePuzzle();
            }
        });
    }

    const room = getElement("room-container");

    if (room) {
        room.addEventListener("click", event => {
            if (event.target.id === "room-discover-btn") {
                discoverClue();
            }

            if (event.target.id === "room-puzzle-btn") {
                openPuzzle();
            }
        });
    }

    const previousButton = getElement("previous-room");
    const nextButton = getElement("next-room");

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            if (saveData.selectedLocation > 0) {
                openLocation(saveData.selectedLocation - 1);
            }
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            const region = regions.find(
                item => item.id === saveData.selectedRegion
            );

            if (
                region &&
                saveData.selectedLocation < region.locations.length - 1
            ) {
                openLocation(saveData.selectedLocation + 1);
            }
        });
    }

    setupNavigation();
}


/* ---------- 17. RESTORE PREVIOUS SESSION ---------- */

function restoreSession() {
    if (!saveData.selectedRegion) return;

    const region = regions.find(
        item => item.id === saveData.selectedRegion
    );

    if (!region) return;

    renderLocations(region);
    updateRegionProgress(region);
}


/* ---------- 18. INITIALIZE WEBSITE ---------- */

function initializeMythica() {
    renderWorldMap();
    renderLore();
    updateInventory();
    updateJournal();
    updateWorldProgress();
    restoreSession();
    setupEvents();

    const toast = getElement("toast");

    if (toast) {
        toast.hidden = true;
    }

    console.log("MYTHICA world initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeMythica);
