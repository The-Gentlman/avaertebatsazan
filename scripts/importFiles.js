import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function resetProductsTable() {
    try {
        await prisma.$executeRawUnsafe(
            `TRUNCATE TABLE "files" RESTART IDENTITY CASCADE;`
        );
        console.log("✅ Products table reset successfully!");
    } catch (error) {
        console.error("❌ Error resetting table:", error);
    } finally {
        await prisma.$disconnect();
    }
}

resetProductsTable();
const files = JSON.parse(fs.readFileSync("public/data/files.json", "utf-8"));

async function importProducts() {
    try {
        for (const file of files) {
            await prisma.file.create({
                data: {
                    name: file.fields.name,
                    filePath: file.fields.file,
                    description: file.fields.description,
                    image: file.fields.image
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
