import React from "react";
import { Link } from "react-router-dom";
import { useGiphySearch } from "~/hooks/useGiphySearch";
import { Loading } from "~/components/Loading";
import { ErrorMessage } from "~/components/ErrorMessage";


const GiphySearch: React.FC = () => {
    const { query, setQuery, gifs, loading, error } = useGiphySearch();

    return (
        <div className="text-center p-6">
            <h1 className="text-3xl font-bold mb-6">GIF Search</h1>

            <div className="mb-6 flex justify-center">
                <input
                    type="text"
                    placeholder="Enter the word"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="px-4 py-2 w-64 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            {loading && <Loading message="Loading GIF details..." />}
            {error && <ErrorMessage message={error} />}

            {!gifs.length ? (
                <p className="text-center text-gray-500 mt-6">Nothing found...</p>
            ) : (
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-5 mt-6">
                    {gifs.map((gif) => (
                        <Link
                            key={gif.id}
                            to={`/gif/${gif.id}`}
                            className="block overflow-hidden rounded-lg shadow hover:scale-105 transition-transform"
                        >
                            <img
                                src={gif.images.fixed_height.url}
                                alt={gif.title}
                                className="w-full h-auto object-cover"
                            />
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GiphySearch;
