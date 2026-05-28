import Link from 'next/link';

const orgLogos = ['Mercy Health', 'Apex Medical', 'NovaCare', 'Summit Health', 'Pioneer Clinics', 'Unity Hospitals'];

export default function Home() {
  return (
    <main className="bg-[#0F172A] text-white">
      <header className="flex justify-between items-center px-8 py-4 sticky top-0 bg-[#0F172A]/80 backdrop-blur z-50 border-b border-white/10">
        <div className="flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-primary/30 border border-primary/40 flex items-center justify-center text-xs">LOGO</div><span className="text-xl font-semibold">VitalNexus</span></div>
        <nav className="hidden md:flex gap-6 text-sm text-slate-200">
          <Link href="/platform">Platform</Link><Link href="/solutions">Solutions</Link><Link href="/investors">Investors</Link><Link href="/blog">Insights</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
        <Link href="/demo-booking" className="bg-[#28A745] px-5 py-2 rounded-lg">Request Demo</Link>
      </header>

      <section className="relative overflow-hidden text-center py-24 px-6 bg-gradient-to-br from-[#0077CC] to-[#00A8A8]"><h1 className="text-4xl md:text-6xl font-bold max-w-4xl mx-auto">The Integrated Healthcare Operating System for a Connected Future</h1><p className="mt-6 text-lg opacity-90">RCM • AI Automation • Telehealth • RPM • Workforce</p><div className="mt-8 flex justify-center gap-4"><Link href="/demo-booking" className="bg-white text-black px-6 py-3 rounded-lg font-semibold">Request a Demo</Link><Link href="/platform" className="border border-white px-6 py-3 rounded-lg">Explore OneCare</Link></div><div className="mt-8 flex justify-center gap-3 text-sm"><span className="px-3 py-1 rounded-full bg-white/10 border">HIPAA</span><span className="px-3 py-1 rounded-full bg-white/10 border">SOC2</span><span className="px-3 py-1 rounded-full bg-white/10 border">Enterprise Security</span></div></section>

      <section className="py-12 px-6 border-y border-white/10 text-center"><p className="text-lg font-semibold mb-4">Trusted by Leading Healthcare Organizations</p><div className="grid grid-cols-2 md:grid-cols-6 gap-3 max-w-6xl mx-auto">{orgLogos.map((l)=><div key={l} className="bg-slate-800 rounded-lg p-3 text-xs">{l}</div>)}</div></section>

      <section className="py-16 px-6 max-w-6xl mx-auto"><h2 className="text-3xl font-bold text-center mb-8">One Platform. Total Healthcare Integration</h2><div className="grid md:grid-cols-3 gap-4">{[['RCM','Dashboard +$ Revenue'],['EHR/PM','Scheduling UI Patient Flow'],['AI Automation','Live AI Coding Real-time Insights'],['Telehealth','Video Visit'],['RPM','Patient Vitals'],['Workforce Marketplace','Staffing Dashboard']].map(([t,d])=><div key={t} className="bg-slate-800 p-5 rounded-xl"><h3 className="font-semibold">{t}</h3><p className="text-sm opacity-80 mt-2">{d}</p></div>)}</div></section>

      <section className="py-14 px-6 bg-[#020617] text-center"><h2 className="text-3xl font-bold mb-6">How VitalNexus Works</h2><p>[1] Connect Systems → [2] Automate Workflows → [3] Scale Revenue</p></section>

      <section className="py-16 px-6 max-w-6xl mx-auto"><h2 className="text-3xl font-bold mb-8 text-center">Solutions Built for Every Healthcare Stakeholder</h2><div className="grid md:grid-cols-3 gap-4">{[['🏥 Hospitals & Systems','AI + RCM Optimization'],['🩺 Clinics & Practices','Telehealth + Scheduling'],['🏦 Insurers & Payers','Predictive Analytics + Claims Efficiency']].map(([t,d])=><div key={t} className="bg-slate-800 p-5 rounded-xl"><h3 className="font-semibold">{t}</h3><p className="opacity-80 my-3">{d}</p><Link href="/solutions" className="underline">Learn More</Link></div>)}</div></section>

      <section className="py-14 px-6 bg-[#020617]"><h2 className="text-3xl font-bold text-center mb-6">Proven Impact at Scale</h2><div className="grid md:grid-cols-4 gap-4 text-center max-w-5xl mx-auto"><div>+35% Revenue Capture</div><div>+50% Workflow Efficiency</div><div>-40% Admin Costs</div><div>Real-Time AI Insights</div></div></section>

      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-center"><div className="bg-slate-800 rounded-xl h-56 flex items-center justify-center">AI dashboard animation</div><div><h2 className="text-3xl font-bold mb-4">AI-Powered Healthcare Intelligence</h2><p className="opacity-80 mb-4">Real-time coding, predictive analytics, automation.</p><Link href="/platform" className="bg-primary px-5 py-3 rounded-lg inline-block">Explore AI Capabilities</Link></div></section>

      <section className="py-16 px-6 bg-[#020617] text-center"><h2 className="text-3xl font-bold mb-4">Powering the Future of Healthcare Infrastructure</h2><p className="opacity-80 mb-6">Built for national scale. Designed for investors.</p><div className="flex justify-center gap-4"><Link href="/investors" className="bg-white text-black px-5 py-3 rounded-lg">Download Pitch Deck</Link><Link href="/contact" className="border px-5 py-3 rounded-lg">Contact Investor Relations</Link></div></section>

      <section className="py-16 px-6 max-w-6xl mx-auto text-center"><h2 className="text-3xl font-bold mb-8">Leadership & Expertise</h2><div className="grid md:grid-cols-3 gap-6">{['CEO','CTO','Chief Medical Officer'].map((t)=><div key={t} className="bg-slate-800 p-5 rounded-xl"><div className="h-28 bg-slate-700 rounded mb-3" />Name<div className="opacity-70 text-sm">{t}</div></div>)}</div></section>

      <section className="py-20 text-center bg-gradient-to-r from-[#0077CC] to-[#28A745]"><h2 className="text-3xl font-bold mb-6">Ready to Transform Your Healthcare Operations?</h2><div className="flex justify-center gap-4"><Link href="/demo-booking" className="bg-white text-black px-8 py-4 rounded-lg font-semibold">Request a Demo</Link><Link href="/contact" className="border border-white px-8 py-4 rounded-lg font-semibold">Schedule Consultation</Link></div></section>

      <footer className="bg-[#020617] py-10 px-6 text-center text-sm opacity-80"><div className="mb-3">Logo | Platform | Solutions | Investors | About</div><div className="mb-3">Privacy Policy | Terms | HIPAA Compliance</div><div>© 2026 VitalNexus Health Systems Inc</div></footer>
    </main>
  );
}
