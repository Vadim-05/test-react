import React from "react";

interface SearchFormProps {
    query: string;
    setQuery: (v: string) => void;
    loading: boolean;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ query, setQuery, loading, onSubmit }) => {
    return (
        <form onSubmit={onSubmit} className="mb-6 flex justify-center">
            <input
                type="text"
                placeholder="Enter the word"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="px-4 py-2 w-64 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-r-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors disabled:opacity-50"
            >
                {loading ? "⏳ Loading..." : "Search"}
            </button>
        </form>
    );
};


export default React.memo(SearchForm);
