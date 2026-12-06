// gets a short summary and a photo of a poet from Wikipedia
const WIKI_URL = "https://en.wikipedia.org/api/rest_v1/page/summary";
const MAX_LENGTH = 200;

// keeps the summaries we already have, so we do not ask Wikipedia twice
const savedSummaries = {};

export async function getPoetSummary(pageTitle) {
    if (savedSummaries[pageTitle]) {
        return savedSummaries[pageTitle];
    }

    const response = await fetch(`${WIKI_URL}/${encodeURIComponent(pageTitle)}`);

    if (!response.ok) {
        throw new Error(`Wikipedia error: ${response.status}`);
    }

    const data = await response.json();

    // keep the text short so the card stays small
    let text = data.extract || "No summary is available for this poet.";
    if (text.length > MAX_LENGTH) {
        text = `${text.slice(0, MAX_LENGTH)}...`;
    }

    const summary = {
        text: text,
        photo: data.thumbnail ? data.thumbnail.source : null
    };

    savedSummaries[pageTitle] = summary;
    return summary;
}