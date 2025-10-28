import React from "react";
import { Link } from "react-router-dom";

interface GifGridProps {
    gifs: any[];
}

const GifGridComponent: React.FC<GifGridProps> = ({ gifs }) => {
    if (!gifs.length)
        return <p className="text-center text-gray-500 mt-6">Nothing found...</p>;

    return (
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
    );
};

export const GifGrid = React.memo(GifGridComponent);
