import React, { useCallback } from "react";
import SearchForm from "~/components/SearchForm";
import { GifGrid } from "~/components/GifGrid";
import { useGiphySearch } from "~/hooks/useGiphySearch";

export default function Home() {
    const { query, setQuery, gifs, loading, error, fetchGifs } = useGiphySearch();

    const handleSubmit = useCallback(
        (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            fetchGifs(query);
        },
        [fetchGifs, query]
    );

    return (
        <div className="text-center p-6">
            <h1 className="text-3xl font-bold mb-6">GIF Search</h1>

            <SearchForm
                query={query}
                setQuery={setQuery}
                loading={loading}
                onSubmit={handleSubmit}
            />

            {error && <p className="text-red-500 mb-4">{error}</p>}

            <GifGrid gifs={gifs} />
        </div>
    );
}
