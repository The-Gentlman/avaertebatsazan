import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const categories = await prisma.category.findMany();
        const products = await prisma.product.findMany({
            include: { categories: true }
        });

        return NextResponse.json({ categories, products });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch data" },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const data = await req.json();

        if (data.type === "category") {
            const category = await prisma.category.create({
                data: {
                    name: data.name,
                    nameFa: data.nameFa,
                    description: data.description
                }
            });
            return NextResponse.json({ message: "Category added", category });
        }

        if (data.type === "product") {
            const product = await prisma.product.create({
                data: {
                    name: data.name,
                    title: data.title,
                    brand: data.brand,
                    description: data.description,
                    quantity: Number(data.quantity),
                    price: Number(data.price),
                    images: [data.image],
                    categories: {
                        connect: data.categoryIds.map((id: number) => ({ id }))
                    }
                }
            });
            return NextResponse.json({ message: "Product added", product });
        }

        return NextResponse.json({ error: "Invalid type" }, { status: 400 });
    } catch (error) {
        console.error("Error saving data:", error);
        return NextResponse.json(
            { error: "Failed to save data" },
            { status: 500 }
        );
    }
}
