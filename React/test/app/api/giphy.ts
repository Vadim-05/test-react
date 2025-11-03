import { GIPHY_BASE_URL, GIPHY_DEFAULT_LIMIT } from "~/constants/giphy.constants";
import type { Gif } from "~/types/giphy.types";
const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_API_KEY;


async function fetchGiphy<T = Gif | Gif[]>(endpoint: string, signal?: AbortSignal): Promise<T> {
    const res = await fetch(`${GIPHY_BASE_URL}${endpoint}&api_key=${GIPHY_API_KEY}`, { signal });
    if (!res.ok) throw new Error("Failed to fetch Giphy API");
    const data = await res.json();
    return data.data as T;
}

export function searchGifs(query: string, limit = GIPHY_DEFAULT_LIMIT, signal?: AbortSignal) {
    if (!query.trim()) return Promise.resolve([] as Gif[]);
    const endpoint = `/search?q=${encodeURIComponent(query)}&limit=${limit}`;
    return fetchGiphy<Gif[]>(endpoint, signal);
}

export function getTrendingGifs(limit = GIPHY_DEFAULT_LIMIT, signal?: AbortSignal) {
    const endpoint = `/trending?limit=${limit}`;
    return fetchGiphy<Gif[]>(endpoint, signal);
}

export function getGifById(id: string, signal?: AbortSignal) {
    const endpoint = `/${id}?`;
    return fetchGiphy<Gif>(endpoint, signal);
}
