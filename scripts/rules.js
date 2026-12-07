import { rules, poets } from "./localData.js";
import { addPoetCard } from "./poetView.js";

const rulesContainer = document.getElementById("rulesGrid");
const allPoetsContainer = document.getElementById("fullPoetsGrid");
const filteredPoetsContainer = document.getElementById("filteredPoetsGrid");
const filterBar = document.getElementById("filterBar");

// shows the rule cards from a list
function showRules(list) {
    list.forEach((rule) => {
        const card = document.createElement("article");
        const title = document.createElement("h3");
        const description = document.createElement("p");

        card.classList.add("rule-card");
        title.textContent = rule.title;
        description.textContent = rule.description;

        card.append(title, description);
        rulesContainer.appendChild(card);
    });
}

// gets the rules from data/rules.json, or uses the local list if it does not work
async function loadRules() {
    try {
        const response = await fetch("data/rules.json");

        if (!response.ok) {
            throw new Error(`rules.json error: ${response.status}`);
        }

        const data = await response.json();
        showRules(data);
    } catch (error) {
        console.error(`Could not load rules.json, using the local list: ${error}`);
        showRules(rules);
    }
}

// shows the poet cards of a list inside a container
function showPoets(list, container) {
    container.replaceChildren();

    if (list.length === 0) {
        container.textContent = "No poets found for this filter.";
        return;
    }

    list.forEach((poet) => {
        addPoetCard(poet, container);
    });
}

// makes a list of the different origins (USA, France...)
function getOrigins() {
    const origins = [];

    poets.forEach((poet) => {
        if (!origins.includes(poet.origin)) {
            origins.push(poet.origin);
        }
    });

    return origins;
}

function createFilterButton(label, origin) {
    const button = document.createElement("button");

    button.textContent = label;
    button.type = "button";
    button.dataset.origin = origin;
    button.classList.add("filter-btn");

    return button;
}

function buildFilterButtons() {
    const allButton = createFilterButton("All", "all");

    allButton.classList.add("active");
    filterBar.appendChild(allButton);

    getOrigins().forEach((origin) => {
        filterBar.appendChild(createFilterButton(origin, origin));
    });
}

// runs when the visitor clicks in the filter bar
function handleFilterClick(event) {
    if (!event.target.matches("button")) {
        return;
    }

    const buttons = filterBar.querySelectorAll("button");

    buttons.forEach((button) => {
        button.classList.remove("active");
    });
    event.target.classList.add("active");

    const selected = event.target.dataset.origin;

    if (selected === "all") {
        showPoets(poets, filteredPoetsContainer);
    } else {
        const filtered = poets.filter((poet) => poet.origin === selected);

        showPoets(filtered, filteredPoetsContainer);
    }
}

filterBar.addEventListener("click", handleFilterClick);

loadRules();
buildFilterButtons();
showPoets(poets, allPoetsContainer);
showPoets(poets, filteredPoetsContainer);