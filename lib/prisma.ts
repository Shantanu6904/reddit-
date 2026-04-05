import { PrismaClient } from '@prisma/client'
import { DEMO_MODE } from './demo-config'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

let prismaInstance: PrismaClient | null = null;

export const getPrisma = (): PrismaClient | null => {
  if (DEMO_MODE) {
    return null;
  }
  
  if (!prismaInstance) {
    prismaInstance = globalForPrisma.prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== 'production') {
      globalForPrisma.prisma = prismaInstance;
    }
  }
  return prismaInstance;
};

export const prisma = DEMO_MODE ? null : (globalForPrisma.prisma ?? new PrismaClient());
