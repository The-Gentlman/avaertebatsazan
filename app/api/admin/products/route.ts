import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // Import your Prisma client

// Fetch all products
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

// Add a new product
export async function POST(req: Request) {
    try {
        const { name, title, brand, quantity, price, image } = await req.json();

        const newProduct = await prisma.product.create({
            data: {
                name,
                title,
                brand,
                quantity: Number(quantity),
                price: Number(price),
                image
            }
        });

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to add product" },
            { status: 500 }
        );
    }
}
