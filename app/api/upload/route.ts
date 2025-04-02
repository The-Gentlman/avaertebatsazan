import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        const folder = formData.get("folder") as string;

        if (!file || !folder) {
            return NextResponse.json(
                { error: "Missing file or folder name" },
                { status: 400 }
            );
        }
        const safeFolder = folder.replace(/[^a-zA-Z0-9_-]/g, "");
        const uploadDir = join(process.cwd(), "public", "uploads", safeFolder);

        await mkdir(uploadDir, { recursive: true });

        const filename = `${Date.now()}_${file.name}`;
        const filePath = join(uploadDir, filename);

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        await writeFile(filePath, buffer);

        const fileUrl = `/uploads/${safeFolder}/${filename}`;

        return NextResponse.json({ fileUrl }, { status: 200 });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json(
            { error: "Failed to upload file" },
            { status: 500 }
        );
    }
}
