'use client';

import { useEffect, useState } from 'react';
import RevenueChart from '@/components/RevenueChart';
import { dashboardMetrics, patients, staff } from '@/data/dashboard';

type Claim = { id: string; patient: string; amount: number; status: string; aiRisk: number };

export default function Dashboard() {
  const [data, setData] = useState<Claim[]>([]);

  useEffect(() => {
    fetch('/api/claims').then((res) => res.json()).then(setData);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">VitalNexus Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-surface rounded-xl p-4">Revenue: {dashboardMetrics.revenue}</div>
        <div className="bg-surface rounded-xl p-4">Growth: {dashboardMetrics.revenueGrowth}</div>
        <div className="bg-surface rounded-xl p-4">Claims: {dashboardMetrics.claimsProcessed}</div>
        <div className="bg-surface rounded-xl p-4">Approval: {dashboardMetrics.claimApprovalRate}</div>
        <div className="bg-surface rounded-xl p-4">AI Efficiency: {dashboardMetrics.aiEfficiency}</div>
        <div className="bg-surface rounded-xl p-4">Patient Sat: {dashboardMetrics.patientSatisfaction}</div>
      </div>
      <RevenueChart />
      <section>
        <h2 className="text-xl font-semibold mb-2">Patient Snapshot</h2>
        <ul className="space-y-2">{patients.map((p) => <li key={p.id} className="bg-surface p-3 rounded">{p.name} · {p.condition} · {p.status} · RPM {p.rpm}</li>)}</ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-2">Staff Availability</h2>
        <ul className="space-y-2">{staff.map((s) => <li key={s.id} className="bg-surface p-3 rounded">{s.name} ({s.role}) — {s.availability}</li>)}</ul>
      </section>
      <table className="w-full text-left text-sm">
        <thead><tr><th>Patient</th><th>Amount</th><th>Status</th><th>AI Risk</th></tr></thead>
        <tbody>
          {data.map((c) => (
            <tr key={c.id} className="border-t border-white/10"><td>{c.patient}</td><td>${c.amount.toFixed(2)}</td><td>{c.status}</td><td>{c.aiRisk.toFixed(2)}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
