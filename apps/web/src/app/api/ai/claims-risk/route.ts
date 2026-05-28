import { NextResponse } from 'next/server';

export async function GET() {
  const riskScore = Math.random();

  return NextResponse.json({
    riskScore,
    recommendation:
      riskScore > 0.7 ? 'High risk claim — review coding' : 'Low risk — safe to submit',
  });
}
