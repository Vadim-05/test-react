import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useGiphySearch } from "~/hooks/useGiphySearch";
import { copyToClipboard, download } from "~/utils/gif";
import { Loading } from "~/components/Loading";
import { ErrorMessage } from "~/components/ErrorMessage";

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
    const [formattedDate, setFormattedDate] = useState("");

    useEffect(() => {
        if (id) fetchGifById(id);
    }, [id, fetchGifById]);

    useEffect(() => {
        if (selectedGif?.import_datetime) {
            setFormattedDate(new Date(selectedGif.import_datetime).toLocaleDateString());
        }
    }, [selectedGif]);

    if (loading) return <Loading message="Loading GIF details..." />;
    if (error) return <ErrorMessage message={error} />;

    if (!selectedGif) return <p className="text-center">GIF not found</p>;

    const { title, username, images } = selectedGif;
    const gifUrl = images.original.url;

    const handleCopyLink = () => copyToClipboard(gifUrl);
    const handleDownload = () => download(gifUrl, `${title || "giphy"}.gif`);

    return (
        <div className="text-center p-6">
            <h2 className="text-2xl font-semibold mb-4">{title || "Untitled"}</h2>
            <img src={gifUrl} alt={title} className="w-96 mx-auto rounded-lg mb-5" />

            <p className="mb-1">
                Author: <strong>{username || "Unknown"}</strong>
            </p>

            <p className="mb-5">Date added: {formattedDate}</p>

            <div className="mb-6">
                <ActionButton onClick={handleCopyLink}>Copy the link</ActionButton>
                <ActionButton onClick={handleDownload}>Download GIF</ActionButton>
            </div>

            <Link to="/" className="inline-block mt-4 text-blue-500 hover:underline text-lg">
                Back
            </Link>
        </div>
    );
}
