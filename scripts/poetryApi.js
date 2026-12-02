// gets poems from the PoetryDB API
const API_URL = "https://poetrydb.org";

//PoetryDB sends the poem as a list of lines.
//this changes it into an object with a title, an author and excerpt.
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
    if (!response.ok){
        throw new Error(`PoetryDB error: ${response.status}`);
    }
     const data = await response.json();

        return formatPoem(data[0]);
}