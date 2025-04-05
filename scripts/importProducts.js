import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function resetProductsTable() {
    try {
        await prisma.$executeRawUnsafe(
            `TRUNCATE TABLE "products" RESTART IDENTITY CASCADE;`
        );
        console.log("✅ Products table reset successfully!");
    } catch (error) {
        console.error("❌ Error resetting table:", error);
    } finally {
        await prisma.$disconnect();
    }
}

resetProductsTable();
const products = JSON.parse(
    fs.readFileSync("public/data/updated_products.json", "utf-8")
);

async function importProducts() {
    try {
        for (const product of products) {
            await prisma.product.create({
                data: {
                    name: product.name,
                    title: product.title,
                    description: product.description,
                    type: product.type,
                    brand: product.brand,
                    quantity: product.quantity,
                    price: product.price,
                    images: product.images,
                    isActive: true,
                    isAvailable: true,
                    data: product.data,
                    details: product.details,
                    categoriesIds: product.categoriesIds
                }
            });
        }

        console.log("✅ Data imported successfully!");
    } catch (error) {
        console.error("❌ Error importing data:", error);
    } finally {
        await prisma.$disconnect();
    }
}
importProducts();
