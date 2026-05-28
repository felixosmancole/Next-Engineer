import './globals.css';
import Link from 'next/link';

const nav = ['platform', 'solutions', 'investors', 'about', 'leadership', 'blog', 'contact', 'demo-booking', 'careers', 'case-studies'];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10 bg-slate-950/95 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-primary">VitalNexus OneCare™</Link>
            <nav className="hidden xl:flex gap-4 text-sm text-slate-300">
              {nav.map((item) => (
                <Link key={item} href={`/${item}`} className="hover:text-white capitalize">{item.replace('-', ' ')}</Link>
              ))}
              <Link href="/dashboard" className="text-accent">Dashboard</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
