const enterButton = document.querySelector("button");

enterButton.addEventListener("click", function () {
	document.querySelector("main h1").textContent =
		"Welcome to Mythica";

	document.querySelector("main p").textContent =
		"Your adventure begins now.";

	enterButton.textContent = "JOURNEY STARTED";
});
// MYSTERY DISCOVERY
const discoverButton = document.getElementById("discover-btn");

discoverButton.addEventListener("click", function () {
    document.getElementById("clue-status").textContent =
        "STATUS: DISCOVERED";

    document.getElementById("clue-message").textContent =
        "You discovered the memory of the Lost Crown!";

    discoverButton.textContent = "CLUE DISCOVERED";
    discoverButton.disabled = true;
});

// MEMORY JOURNAL
const saveButton = document.getElementById("save-memory");

saveButton.addEventListener("click", function () {
    const input = document.getElementById("memory-input");
    const message = document.getElementById("memory-message");
    const list = document.getElementById("memory-list");

    const memory = input.value.trim();

    if (memory === "") {
        message.textContent = "Please write a memory first.";
        return;
    }

    const entry = document.createElement("p");
    entry.textContent = "✦ " + memory;
    list.appendChild(entry);

    input.value = "";
    message.textContent = "Your memory has been saved!";
});

// WORLD TRANSFORMATION
const transformButton = document.getElementById("transform-btn");

transformButton.addEventListener("click", function () {
    const message = document.getElementById("world-message");

    message.textContent =
        "The forgotten memories are returning. Mythica is awakening!";

    transformButton.textContent = "WORLD RESTORED";
    transformButton.disabled = true;
});