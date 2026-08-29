import { PrismaClient } from "@prisma/client";

// Create a global variable to hold the PrismaClient instance (singleton)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

// The singleton pattern allows us to reuse the same Prisma client instance across the application
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // Logs queries for debugging purposes (optional)
  });

// For serverless environments (e.g., Vercel, AWS Lambda), disconnect after the response
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// process.on("SIGINT", async () => {
//   await prisma.$disconnect(); // Gracefully disconnect when app shuts down
//   process.exit(0);
// });
