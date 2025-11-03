export const copyToClipboard = async (url: string): Promise<void> => {
    try {
        await navigator.clipboard.writeText(url);
        alert("Link copied!");
    } catch {
        alert("Could not copy link.");
    }
};


export const download = async (url: string, filename: string): Promise<void> => {
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = objectUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();

        URL.revokeObjectURL(objectUrl);
    } catch {
        alert("Failed to load GIF");
    }
};