import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function logAction(userId: string, action: string, resource: string) {
  await prisma.auditLog.create({
    data: { userId, action, resource },
  });
}
