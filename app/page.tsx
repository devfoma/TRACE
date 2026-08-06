import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] relative overflow-hidden">
      {/* Abstract Topographical Background overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("/globe.svg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      
      {/* Navigation Bar */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Image src="/Logo.png" alt="TRACE Logo" width={40} height={40} className="object-contain" />
          <span className="text-2xl font-bold font-heading text-[var(--color-primary)]">TRACE</span>
        </div>
        <div className="hidden md:flex gap-8 items-center font-sans">
          <Link href="/projects" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">Projects</Link>
          <Link href="/report" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">Report Issue</Link>
          <Link href="/login" className="btn-secondary">Stakeholder Login</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight">
            Transparent Road <br />
            <span className="text-[var(--color-primary)]">Accountability &</span> <br />
            Construction Ecosystem
          </h1>
          <p className="text-lg md:text-xl text-[var(--color-foreground)] opacity-90 max-w-xl font-sans">
            A holistic digital ecosystem enhancing transparency, efficiency, and public participation in tracking government infrastructure projects across Nigeria.
          </p>
          <div className="flex gap-4 pt-4">
            <Link href="/projects" className="btn-primary text-lg">Explore Projects</Link>
            <Link href="/report" className="btn-secondary text-lg">Report an Issue</Link>
          </div>
        </div>

        {/* Floating Glassmorphic Stats */}
        <div className="flex-1 relative w-full h-[500px]">
          <div className="absolute top-10 right-10 glass-panel p-8 w-72 animate-pulse" style={{ animationDuration: '4s' }}>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">Active Projects</h3>
            <p className="text-5xl font-bold font-heading mt-2">1,204</p>
            <div className="mt-4 h-2 w-full bg-[var(--color-emerald)] rounded-full overflow-hidden">
              <div className="h-full bg-[var(--color-primary)] w-3/4 rounded-full"></div>
            </div>
            <p className="text-xs mt-2 opacity-70">75% on schedule</p>
          </div>

          <div className="absolute bottom-20 left-10 glass-panel p-8 w-80">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-primary)]">Funds Disbursed</h3>
            <p className="text-4xl font-bold font-heading mt-2">₦ 450B</p>
            <div className="flex items-center gap-2 mt-4 text-xs">
              <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-ping"></span>
              Verified securely via Blockchain
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
