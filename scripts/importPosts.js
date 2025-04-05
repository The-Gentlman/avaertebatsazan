import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

async function resetPostsTable() {
    try {
        await prisma.$executeRawUnsafe(
            `TRUNCATE TABLE "Post" RESTART IDENTITY CASCADE;`
        );
        console.log("✅ posts table reset successfully!");
    } catch (error) {
        console.error("❌ Error resetting table:", error);
    } finally {
        await prisma.$disconnect();
    }
}

resetPostsTable();

// Corrected file reading code
const posts = JSON.parse(fs.readFileSync("public/data/posts.json", "utf-8"));

async function importPosts() {
    try {
        for (const post of posts) {
            await prisma.post.create({
                data: {
                    title: post.title,
                    content: post.content,
                    published: post.published,
                    categoryId: post.category,
                    createdAt: post.createdAt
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

importPosts();
