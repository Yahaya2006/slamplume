// builds a poet card and adds it to the page
import { getPoetSummary } from "./wikiApi.js";
import { showLoading } from "./messages.js";

export async function addPoetCard(poet, container) {
    const card = document.createElement("article");
    const name = document.createElement("h3");
    const place = document.createElement("p");
    const description = document.createElement("p");

    card.classList.add("poet-card");
    name.textContent = poet.name;
    place.textContent = `${poet.city}, ${poet.origin}`;
    showLoading(description);

    card.append(name, place, description);
    container.appendChild(card);

    try {
        const summary = await getPoetSummary(poet.wikiTitle);

        description.textContent = summary.text;

        addPoetPhoto(card, poet, summary.photo);
    } catch (error) {
        // Wikipedia did not answer: show our own short text
        description.textContent = poet.known;
        addPoetPhoto(card, poet);
        console.error(`Wikipedia did not work for ${poet.name}: ${error}`);
    }
}

function addPoetPhoto(card, poet, photoUrl = null) {
    const isSarahKay = poet.name === "Sarah Kay";
    const fallbackUrl = new URL("../images/OIP.jpeg", import.meta.url).href;

    if (!photoUrl && !isSarahKay) {
        return;
    }

    const photo = document.createElement("img");
    photo.alt = `Photo of ${poet.name}`;
    photo.loading = "lazy";

    if (isSarahKay) {
        photo.onerror = () => {
            photo.onerror = null;
            photo.src = fallbackUrl;
        };
    }

    photo.src = photoUrl || fallbackUrl;
    card.prepend(photo);
}