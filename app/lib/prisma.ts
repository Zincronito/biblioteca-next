import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// Prisma 7 solo pide la URL directamente, Next.js lee el archivo .env por nosotros
const connectionString = process.env.DATABASE_URL || "file:./dev.db";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

// ¡Mira qué limpio queda ahora! Le pasamos la URL al adaptador
export const prisma = globalForPrisma.prisma || new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: connectionString })
});

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}