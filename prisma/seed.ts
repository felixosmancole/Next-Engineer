import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const DEMO_MODE = true;

async function main() {
  if (!DEMO_MODE) return;

  for (let i = 0; i < 50; i++) {
    const patient = await prisma.patient.create({
      data: {
        name: `Patient ${i}`,
        condition: ['Diabetes', 'Hypertension', 'Asthma'][i % 3],
        status: 'Active',
      },
    });

    await prisma.claim.create({
      data: {
        patientId: patient.id,
        amount: Math.random() * 10000,
        status: ['Approved', 'Pending', 'Denied'][i % 3],
        aiRisk: Math.random(),
        denialReason: 'Coding mismatch',
      },
    });

    await prisma.vital.create({
      data: {
        patientId: patient.id,
        heartRate: 60 + Math.floor(Math.random() * 40),
        bloodPressure: '120/80',
        temperature: 98.6,
      },
    });
  }
}

main().finally(async () => prisma.$disconnect());
