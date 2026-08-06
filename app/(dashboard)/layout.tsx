import Link from "next/link";
import Image from "next/image";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 glass-panel m-4 flex flex-col justify-between hidden md:flex border-[var(--color-emerald)]">
        <div>
          <div className="p-6 border-b border-[var(--color-emerald)]/30">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/Logo.png" alt="TRACE Logo" width={32} height={32} className="object-contain" />
              <span className="text-xl font-bold font-heading text-[var(--color-primary)]">TRACE</span>
            </Link>
          </div>
          <nav className="p-4 space-y-2 font-sans text-sm">
            <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)]/70 pl-3 mb-2 mt-4">Main Menu</p>
            <Link href="/dashboard" className="block px-4 py-3 rounded-lg hover:bg-[var(--color-emerald)]/20 text-white transition-colors">Overview</Link>
            <Link href="/dashboard/projects" className="block px-4 py-3 rounded-lg hover:bg-[var(--color-emerald)]/20 text-white transition-colors">Projects Map</Link>
            <Link href="/dashboard/reports" className="block px-4 py-3 rounded-lg hover:bg-[var(--color-emerald)]/20 text-white transition-colors">Incident Reports</Link>
            <Link href="/dashboard/financials" className="block px-4 py-3 rounded-lg hover:bg-[var(--color-emerald)]/20 text-white transition-colors">Financial Ledgers</Link>
          </nav>
        </div>
        <div className="p-4 border-t border-[var(--color-emerald)]/30">
          <button className="w-full flex items-center justify-center gap-2 text-sm text-[var(--color-error)] hover:text-white transition-colors px-4 py-2 hover:bg-[var(--color-error-container)]/20 rounded-lg">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 glass-panel mx-4 mt-4 px-6 flex items-center justify-between border-[var(--color-emerald)]">
          <div className="flex items-center gap-4">
            <h2 className="font-heading font-semibold text-lg text-white">Dashboard Portal</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)] flex items-center justify-center font-bold text-sm">
              AD
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
