// gets poems from the PoetryDB API
const API_URL = "https://poetrydb.org";

// changes a PoetryDB poem into an object with a title, an author and an excerpt
function formatPoem(poem) {
    const firstLines = poem.lines.slice(0, 6);

    return {
        title: poem.title,
        author: poem.author,
        excerpt: firstLines.join("\n")
    };
}

// gets one random poem
export async function getRandomPoem() {
    const response = await fetch(`${API_URL}/random`);

    if (!response.ok) {
        throw new Error(`PoetryDB error: ${response.status}`);
    }

    const data = await response.json();
    return formatPoem(data[0]);
}

// gets all the poems of one author
export async function getPoemsByAuthor(author) {
    const response = await fetch(`${API_URL}/author/${encodeURIComponent(author)}`);

    if (!response.ok) {
        throw new Error(`PoetryDB error: ${response.status}`);
    }

    const data = await response.json();

    // when nothing is found, PoetryDB sends an object and not a list
    if (!Array.isArray(data)) {
        return [];
    }

    return data.map(formatPoem);
}