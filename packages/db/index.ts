import { PrismaClient } from "./generated/prisma/client";

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";

dotenv.config();

console.log("databaseurl : ", process.env.DATABASE_URL);

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ??
    "postgresql://postgres:mysecretpassword@localhost:5432/monorepoDocker",
});
const adapter = new PrismaPg(pool);

const prismaClientSingleton = () => {
  return new PrismaClient({ adapter });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

// eslint-disable-next-line
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined;
};

const client = globalForPrisma.prisma ?? prismaClientSingleton();

export default client;

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = client;
