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
                    name: product.fields.name,
                    title: product.fields.title,
                    description: product.fields.description,
                    images: product.fields.image,
                    type: product.fields.type,
                    brand: product.fields.brand || null,
                    quantity: product.fields.quantity || 0,
                    price: 0,
                    isActive:
                        product.fields.isActive !== undefined
                            ? product.fields.isActive
                            : true,
                    isAvailable:
                        product.fields.isAvailable !== undefined
                            ? product.fields.isAvailable
                            : true,
                    data: product.fields.data || null,
                    details: product.fields.details || null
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
