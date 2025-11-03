export interface Gif {
    id: string;
    title: string;
    username?: string;
    import_datetime: string;
    images: {
        original: { url: string };
        fixed_height: { url: string };
    };
}

export interface ErrorMessageProps {
    message: string;
    className?: string;
}

export interface LoadingProps {
    message?: string;
    className?: string;
}
