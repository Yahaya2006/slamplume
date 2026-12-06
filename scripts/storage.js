const LAST_POEM_KEY = "slamplume.lastPoem";
const FAVORITES_KEY = "slamplume.favorites";
const SUBMISSION_KEY = "slamplume.submission";

function readJson(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`Could not read localStorage key "${key}": ${error}`);
        return fallback;
    }
}

function writeJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Could not write localStorage key "${key}": ${error}`);
        return false;
    }
}

export function saveLastPoem(poem) {
    writeJson(LAST_POEM_KEY, poem);
}

export function getLastPoem() {
    return readJson(LAST_POEM_KEY, null);
}

export function getFavorites() {
    const favorites = readJson(FAVORITES_KEY, []);
    return Array.isArray(favorites) ? favorites : [];
}

export function isFavorite(poem) {
    return getFavorites().some((favorite) =>
        favorite.title === poem.title && favorite.author === poem.author
    );
}

export function addFavorite(poem) {
    const favorites = getFavorites();

    if (!isFavorite(poem)) {
        favorites.push(poem);
        writeJson(FAVORITES_KEY, favorites);
    }
}

export function removeFavorite(poem) {
    const favorites = getFavorites().filter((favorite) =>
        favorite.title !== poem.title || favorite.author !== poem.author
    );
    writeJson(FAVORITES_KEY, favorites);
}

export function saveSubmission(submission) {
    writeJson(SUBMISSION_KEY, submission);
}

export function getSubmission() {
    return readJson(SUBMISSION_KEY, null);
}