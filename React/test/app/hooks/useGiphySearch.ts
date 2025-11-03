import { useState, useRef, useCallback, useEffect } from "react";
import { searchGifs, getTrendingGifs, getGifById } from "~/api/giphy";
import type { Gif } from "~/types/giphy.types";

export function useGiphySearch() {
    const [query, setQuery] = useState("");
    const [gifs, setGifs] = useState<Gif[]>([]);
    const [selectedGif, setSelectedGif] = useState<Gif | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const cache = useRef(new Map<string, Gif[]>());
    const searchAbort = useRef<AbortController | null>(null);
    const mounted = useRef(true);
    const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        mounted.current = true;
        return () => {
            mounted.current = false;
            searchAbort.current?.abort();
        };
    }, []);

    const fetcher = useCallback(
        async <T>(
            fn: (signal?: AbortSignal) => Promise<T>,
            onSuccess: (data: T) => void,
            msg: string,
            useAbort = false
        ) => {
            const controller = useAbort ? new AbortController() : undefined;
            if (useAbort) {
                searchAbort.current?.abort();
                searchAbort.current = controller!;
            }

            setLoading(true);
            setError(null);

            try {
                const data = await fn(controller?.signal);
                if (mounted.current) onSuccess(data);
            } catch (e) {
                const err = e instanceof Error ? e : new Error(String(e));
                if (err.name === "AbortError") return;
                if (!mounted.current) return;
                setError(err.message || msg);
            } finally {
                if (mounted.current) setLoading(false);
            }
        },
        []
    );

    const loadGifs = useCallback(
        (q?: string) => {
            const key = q?.trim().toLowerCase() || "trending";
            if (cache.current.has(key)) {
                setGifs(cache.current.get(key)!);
                return;
            }

            const isSearch = Boolean(q?.trim());
            fetcher(
                (signal) =>
                    isSearch
                        ? searchGifs(key, undefined, signal)
                        : getTrendingGifs(undefined, signal),
                (data) => {
                    cache.current.set(key, data);
                    setGifs(data);
                },
                isSearch ? "Couldn't find GIFs" : "Couldn't load trending GIFs",
                isSearch
            );
        },
        [fetcher]
    );

    const debouncedSearch = useCallback(
        (q: string) => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
            debounceTimer.current = setTimeout(() => loadGifs(q), 300);
        },
        [loadGifs]
    );

    const fetchGifById = useCallback(
        (id: string) =>
            fetcher((signal) => getGifById(id, signal), setSelectedGif, "Could not get GIF details"),
        [fetcher]
    );

    useEffect(() => loadGifs(), [loadGifs]);

    return {
        query,
        setQuery: (q: string) => {
            setQuery(q);
            debouncedSearch(q);
        },
        gifs,
        selectedGif,
        loading,
        error,
        fetchGifs: loadGifs,
        fetchGifById,
    };
}
