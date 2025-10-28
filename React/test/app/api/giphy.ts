const API_KEY = "TWovZGyQbZzbrFzYwnUWYcivbqJtP9N7";
const BASE_URL = "https://api.giphy.com/v1/gifs";

export async function searchGifs(query: string, limit = 10) {
    if (!query.trim()) return [];
    const res = await fetch(
        `${BASE_URL}/search?api_key=${API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}&rating=g&lang=en`
    );
    if (!res.ok) throw new Error("Request error for Giphy API");
    const data = await res.json();
    return data.data || [];
}

export async function getTrendingGifs(limit = 10) {
    const res = await fetch(`${BASE_URL}/trending?api_key=${API_KEY}&limit=${limit}&rating=g`);
    if (!res.ok) throw new Error("Failed to load trending GIFs");
    const data = await res.json();
    return data.data || [];
}


export async function getGifById(id: string) {
    const res = await fetch(`${BASE_URL}/${id}?api_key=${API_KEY}`);
    if (!res.ok) throw new Error("Failed to load GIF");
    const data = await res.json();
    return data.data;
}
