import React from "react";
import type { LoadingProps } from "~/types/giphy.types";

export const Loading: React.FC<LoadingProps> = ({ message = "Loading...", className }) => (
    <p className={`text-center text-gray-500 ${className || ""}`}> {message}</p>
);
