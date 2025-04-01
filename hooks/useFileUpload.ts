export const uploadFile = async (
    file: File,
    folder: string
): Promise<string | null> => {
    if (!file) return null;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder); // Dynamic folder name

    try {
        const res = await fetch("/api/upload", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        if (res.ok) return data.fileUrl;
        console.error("Upload failed:", data.error);
    } catch (err) {
        console.error("Error uploading file:", err);
    }
    return null;
};
