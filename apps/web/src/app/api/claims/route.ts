import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { logAction } from '@/lib/audit';

export async function GET() {
  const claims = await prisma.claim.findMany({
    take: 100,
    orderBy: { createdAt: 'desc' },
    include: { patient: true },
  });

  return NextResponse.json(
    claims.map((c) => ({
      id: c.id,
      patient: c.patient.name,
      amount: c.amount,
      status: c.status,
      aiRisk: c.aiRisk,
    })),
  );
}

export async function POST(req: Request) {
  const claim = await req.json();
  logAction('system', 'claim_submitted');
  return Response.json({ status: 'Submitted', claim });
}
