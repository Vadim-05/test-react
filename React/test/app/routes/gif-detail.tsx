import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useGiphySearch } from "~/hooks/useGiphySearch";

const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
    <button
        onClick={onClick}
        className="mr-3 px-5 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
    >
        {children}
    </button>
);

export default function GifDetail() {
    const { id } = useParams<{ id: string }>();
    const { selectedGif, fetchGifById, loading, error } = useGiphySearch();

    useEffect(() => {
        if (id) fetchGifById(id);
    }, [id, fetchGifById]);

    if (loading) return <p className="text-center text-gray-500">⏳ Loading...</p>;
    if (error) return <p className="text-center text-red-500">{error}</p>;
    if (!selectedGif) return <p className="text-center">GIF not found</p>;

    const { title, username, import_datetime, images } = selectedGif;
    const gifUrl = images.original.url;

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(gifUrl);
            alert("Link copied!");
        } catch {
            alert("Could not copy link.");
        }
    };

    const handleDownload = async () => {
        try {
            const response = await fetch(gifUrl);
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${title || "giphy"}.gif`;
            a.click();
            URL.revokeObjectURL(url);
        } catch {
            alert("Failed to load GIF");
        }
    };

    return (
        <div className="text-center p-6">
            <h2 className="text-2xl font-semibold mb-4">{title || "Untitled"}</h2>
            <img
                src={gifUrl}
                alt={title}
                className="w-96 mx-auto rounded-lg mb-5"
            />
            <p className="mb-1">
                Author: <strong>{username || "Unknown"}</strong>
            </p>
            <p className="mb-5">Date added: {new Date(import_datetime).toLocaleDateString()}</p>

            <div className="mb-6">
                <ActionButton onClick={handleCopyLink}>Copy the link</ActionButton>
                <ActionButton onClick={handleDownload}>Download GIF</ActionButton>
            </div>

            <Link
                to="/"
                className="inline-block mt-4 text-blue-500 hover:underline text-lg"
            > Back </Link>
        </div>
    );
}