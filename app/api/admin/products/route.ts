import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const {
            name,
            description,
            title,
            brand,
            quantity,
            price,
            images,
            isActive,
            isAvailable,
            data,
            details,
            categories
        } = body;
        if (!name || !title || !brand) {
            return NextResponse.json(
                {
                    error: "Missing required fields",
                    name,
                    title,
                    brand,
                    quantity,
                    price
                },
                { status: 400 }
            );
        }

        const parsedQuantity = Number(quantity);
        const parsedPrice = Number(price);

        const newProduct = await prisma.product.create({
            data: {
                name,
                description: description || null,
                title,
                brand,
                quantity: isNaN(parsedQuantity) ? 1 : parsedQuantity,
                price: isNaN(parsedPrice) ? 0 : parsedPrice,
                images: Array.isArray(images) ? images : [],
                isActive: Boolean(isActive),
                isAvailable: Boolean(isAvailable),
                data: data || {},
                details: details || {},
                categories: {
                    connect: Array.isArray(categories)
                        ? categories.map((id: number) => ({ id }))
                        : []
                }
            }
        });

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        console.error("Error adding product:", error);

        return NextResponse.json(
            {
                error: "Failed to add product",
                details: error instanceof Error ? error.message : error
            },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const products = await prisma.product.findMany();
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch products" },
            { status: 500 }
        );
    }
}
