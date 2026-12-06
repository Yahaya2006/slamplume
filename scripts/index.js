import { getRandomPoem, getPoemsByAuthor } from "./poetryApi.js";
import {
    saveLastPoem,
    getLastPoem,
    getFavorites,
    isFavorite,
    addFavorite,
    removeFavorite
} from "./storage.js";
import { showLoading, showError } from "./messages.js";
import { addPoetCard } from "./poetView.js";
import { backupPoems, poets } from "./localData.js";

const poemCard = document.getElementById("poemCard");
const titleElement = document.getElementById("poemTitle");
const authorElement = document.getElementById("poemAuthor");
const excerptElement = document.getElementById("poemExcerpt");
const loadButton = document.getElementById("loadPoemBtn");
const favoriteButton = document.getElementById("favoriteBtn");
const searchForm = document.getElementById("searchForm");
const authorInput = document.getElementById("authorInput");
const searchMessage = document.getElementById("searchMessage");
const favoritesList = document.getElementById("favoritesList");
const poetsContainer = document.getElementById("notablePoets");
const joinClubButton = document.getElementById("joinClubBtn");
const discoverPoetsButton = document.querySelector("#notablePoets + button");

// the poem on the screen now, and the next backup poem to show
let currentPoem = null;
let backupIndex = 0;

// restarts the fade-in animation of the poem card
function playFadeIn() {
    poemCard.classList.remove("fade-in");
    void poemCard.offsetWidth;
    poemCard.classList.add("fade-in");
}

// changes the heart button depending on if the poem is a favorite
function updateFavoriteButton() {
    if (currentPoem !== null && isFavorite(currentPoem)) {
        favoriteButton.textContent = "♥ Saved";
        favoriteButton.classList.add("saved");
        favoriteButton.setAttribute("aria-pressed", "true");
    } else {
        favoriteButton.textContent = "♡ Save";
        favoriteButton.classList.remove("saved");
        favoriteButton.setAttribute("aria-pressed", "false");
    }
}

// shows a poem in the poem card
function showPoem(poem) {
    currentPoem = poem;
    titleElement.textContent = poem.title;
    authorElement.textContent = `by ${poem.author}`;
    excerptElement.textContent = poem.excerpt;
    updateFavoriteButton();
    playFadeIn();
}

// shows the list of favorite poems
function showFavorites() {
    const favorites = getFavorites();

    favoritesList.replaceChildren();

    if (favorites.length === 0) {
        const emptyItem = document.createElement("li");

        emptyItem.textContent = "No favorite poems yet.";
        favoritesList.appendChild(emptyItem);
        return;
    }

    favorites.forEach((poem) => {
        const item = document.createElement("li");
        const text = document.createElement("span");
        const removeButton = document.createElement("button");

        text.textContent = `${poem.title} - ${poem.author}`;
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", () => {
            removeFavorite(poem);
            updateFavoriteButton();
            showFavorites();
        });

        item.append(text, removeButton);
        favoritesList.appendChild(item);
    });
}

// adds or removes the poem on the screen from the favorites
function toggleFavorite() {
    if (currentPoem === null) {
        return;
    }

    if (isFavorite(currentPoem)) {
        removeFavorite(currentPoem);
    } else {
        addFavorite(currentPoem);
    }

    updateFavoriteButton();
    showFavorites();
}

// used when PoetryDB does not work: goes through the backup poems one by one
function showBackupPoem() {
    const poem = backupPoems[backupIndex];

    showPoem(poem);
    saveLastPoem(poem);
    backupIndex = (backupIndex + 1) % backupPoems.length;
}

// gets a new random poem from PoetryDB
async function loadNewPoem() {
    showLoading(titleElement);
    authorElement.textContent = "";
    excerptElement.textContent = "";

    try {
        const poem = await getRandomPoem();

        showPoem(poem);
        saveLastPoem(poem);
    } catch (error) {
        console.error(`PoetryDB did not work, using a backup poem: ${error}`);
        showBackupPoem();
    }
}

// when the page opens: show the last poem the visitor read, or get a new one
function loadFirstPoem() {
    const savedPoem = getLastPoem();

    if (savedPoem) {
        showPoem(savedPoem);
    } else {
        loadNewPoem();
    }
}

// searches the poems of an author
async function searchPoem(event) {
    event.preventDefault();

    const author = authorInput.value.trim();

    if (author === "") {
        showError(searchMessage, "Please type the name of an author.");
        return;
    }

    showLoading(searchMessage);

    try {
        const results = await getPoemsByAuthor(author);

        if (results.length === 0) {
            showError(searchMessage, `No poem found for "${author}".`);
            return;
        }

        // pick one of the poems at random
        const randomIndex = Math.floor(Math.random() * results.length);
        const poem = results[randomIndex];

        showPoem(poem);
        saveLastPoem(poem);
        searchMessage.textContent = `${results.length} poems found for "${author}".`;
    } catch (error) {
        showError(searchMessage, "The search did not work. Please try again later.");
        console.error(`Search error: ${error}`);
    }
}

// shows the first three poets
function showPoets() {
    poets.slice(0, 3).forEach((poet) => {
        addPoetCard(poet, poetsContainer);
    });
}

joinClubButton.addEventListener("click", () => {
    window.location.href = "contact.html";
});
if (discoverPoetsButton) {
    discoverPoetsButton.addEventListener("click", () => {
        window.location.href = "rules.html#poets";
    });
}
loadButton.addEventListener("click", loadNewPoem);
favoriteButton.addEventListener("click", toggleFavorite);
searchForm.addEventListener("submit", searchPoem);

loadFirstPoem();
showFavorites();
showPoets();