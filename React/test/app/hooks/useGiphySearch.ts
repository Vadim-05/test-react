import { useState, useEffect, useCallback, useRef } from "react";
import { searchGifs, getTrendingGifs, getGifById } from "~/api/giphy";

type Gif = any;

export function useGiphySearch() {
    const [query, setQuery] = useState<string>("");
    const [gifs, setGifs] = useState<Gif[]>([]);
    const [selectedGif, setSelectedGif] = useState<Gif | null>(null);

    const [loadingSearch, setLoadingSearch] = useState<boolean>(false);
    const [loadingDetail, setLoadingDetail] = useState<boolean>(false);

    const [errorSearch, setErrorSearch] = useState<string | null>(null);
    const [errorDetail, setErrorDetail] = useState<string | null>(null);

    const cache = useRef<Map<string, Gif[]>>(new Map());
    const mounted = useRef<boolean>(true);

    useEffect(() => {
        mounted.current = true;
        return () => {
            mounted.current = false;
        };
    }, []);


    useEffect(() => {
        const fetchTrending = async () => {
            try {
                setLoadingSearch(true);
                const trending = await getTrendingGifs();
                if (mounted.current) setGifs(trending);
            } catch {
                if (mounted.current) setErrorSearch("Failed to load trending GIFs ");
            } finally {
                if (mounted.current) setLoadingSearch(false);
            }
        };
        fetchTrending();
    }, []);

    const fetchGifs = useCallback(async (searchQuery: string): Promise<void> => {
        const trimmedQuery = searchQuery.trim();
        if (!trimmedQuery) return;

        if (cache.current.has(trimmedQuery)) {
            setGifs(cache.current.get(trimmedQuery)!);
            return;
        }

        try {
            setLoadingSearch(true);
            setErrorSearch(null);
            const results = await searchGifs(trimmedQuery);
            cache.current.set(trimmedQuery, results);
            if (mounted.current) setGifs(results);
        } catch {
            if (mounted.current) setErrorSearch("Couldn't find GIF ");
        } finally {
            if (mounted.current) setLoadingSearch(false);
        }
    }, []);

    const fetchGifById = useCallback(async (id: string): Promise<void> => {
        setSelectedGif(null);
        try {
            setLoadingDetail(true);
            setErrorDetail(null);
            const gif = await getGifById(id);
            if (mounted.current) setSelectedGif(gif);
        } catch {
            if (mounted.current) setErrorDetail("Could not get GIF details ");
        } finally {
            if (mounted.current) setLoadingDetail(false);
        }
    }, []);

    return {
        query,
        setQuery,
        gifs,
        selectedGif,
        loading: loadingSearch,
        error: errorSearch,
        loadingSearch,
        loadingDetail,
        errorSearch,
        errorDetail,
        fetchGifs,
        fetchGifById,
    };

}
