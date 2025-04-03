import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function resetPostsTable() {
    try {
        await prisma.$executeRawUnsafe(
            `TRUNCATE TABLE "category" RESTART IDENTITY CASCADE;`
        );
        console.log("✅ category table reset successfully!");
    } catch (error) {
        console.error("❌ Error resetting table:", error);
    } finally {
        await prisma.$disconnect();
    }
}

resetPostsTable();

const categories = JSON.parse(
    fs.readFileSync("public/data/categories.json", "utf-8")
);

async function importCategories() {
    try {
        for (const category of categories) {
            await prisma.category.create({
                data: {
                    name: category.name,
                    nameFa: category.nameFa,
                    description: category.description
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

importCategories();
