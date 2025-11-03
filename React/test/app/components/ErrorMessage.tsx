import React from "react";
import type { ErrorMessageProps } from "~/types/giphy.types";

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, className }) => (
    <p className={`text-center text-red-500 ${className || ""}`}>{message}</p>
);
