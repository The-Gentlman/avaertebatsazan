// scripts/backup.ts
import { PrismaClient } from "@prisma/client";
import fs from "fs/promises";

const prisma = new PrismaClient();

async function backupuser() {
    try {
        const data = {
            users: await prisma.user.findMany()
        };

        await fs.writeFile(
            "prisma-backup-user.json",
            JSON.stringify(data, null, 2)
        );
        console.log("✅ Backup complete: prisma-backup-user.json");
    } catch (error) {
        console.error("❌ Backup failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}
async function backuppost() {
    try {
        const data = {
            posts: await prisma.post.findMany()
        };

        await fs.writeFile(
            "prisma-backup-post.json",
            JSON.stringify(data, null, 2)
        );
        console.log("✅ Backup complete: prisma-backup-post.json");
    } catch (error) {
        console.error("❌ Backup failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}
async function backupproducts() {
    try {
        const data = {
            products: await prisma.product.findMany()
        };

        await fs.writeFile(
            "prisma-backup-product.json",
            JSON.stringify(data, null, 2)
        );
        console.log("✅ Backup complete: prisma-backup-product.json");
    } catch (error) {
        console.error("❌ Backup failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}
async function backupcategory() {
    try {
        const data = {
            categories: await prisma.category.findMany()
        };

        await fs.writeFile(
            "prisma-backup-category.json",
            JSON.stringify(data, null, 2)
        );
        console.log("✅ Backup complete: prisma-backup-category.json");
    } catch (error) {
        console.error("❌ Backup failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}
async function backupfiles() {
    try {
        const data = {
            files: await prisma.file.findMany()
        };

        await fs.writeFile(
            "prisma-backup-file.json",
            JSON.stringify(data, null, 2)
        );
        console.log("✅ Backup complete: prisma-backup-file.json");
    } catch (error) {
        console.error("❌ Backup failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}

backupuser();
backuppost();
backupproducts();
backupcategory();
backupfiles();
