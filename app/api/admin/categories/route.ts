import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// Fetch all categories
export async function GET() {
    try {
        const categories = await prisma.category.findMany();
        return NextResponse.json(categories);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch categories" },
            { status: 500 }
        );
    }
}

// Add a new category
export async function POST(req: Request) {
    try {
        const { name, nameFa, description, image, isActive } = await req.json();

        const newCategory = await prisma.category.create({
            data: { name, nameFa, description, image, isActive }
        });

        return NextResponse.json(newCategory, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to add category" },
            { status: 500 }
        );
    }
}
