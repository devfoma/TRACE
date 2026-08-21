"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "@/components/Logo";
import { useSession, navItems, portalItems, roleLabels } from "@/lib/session";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, initials, roleLabel, avatar, signOut } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const role = user?.role;
  const mainLinks = navItems.filter((i) => !role || i.roles.includes(role));
  const portals = portalItems.filter((i) => !role || i.roles.includes(role));

  const linkClass = (href: string) => {
    const active =
      pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
    return `block rounded-lg px-4 py-3 transition-colors ${
      active
        ? "bg-[var(--color-primary-container)]/20 font-semibold text-[var(--color-primary)]"
        : "text-white hover:bg-[var(--color-emerald)]/20"
    }`;
  };

  const handleSignOut = () => {
    signOut();
    router.push("/login");
  };

  const sidebar = (
    <>
      <div>
        <div className="border-b border-[var(--color-emerald)]/30 p-6">
          <Link href="/" className="flex items-center gap-3">
            <Logo size={36} showWordmark wordmarkClassName="text-xl" />
          </Link>
        </div>
        <nav className="space-y-1 p-4 font-sans text-sm">
          <p className="mt-2 mb-2 pl-3 text-[10px] tracking-widest uppercase text-[var(--color-primary)]/70">
            Main Menu
          </p>
          {mainLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}

          {portals.length > 0 && (
            <>
              <p className="mt-6 mb-2 pl-3 text-[10px] tracking-widest uppercase text-[var(--color-primary)]/70">
                Portals
              </p>
              {portals.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass(item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </>
          )}

          <p className="mt-6 mb-2 pl-3 text-[10px] tracking-widest uppercase text-[var(--color-primary)]/70">
            Account
          </p>
          <Link
            href="/dashboard/settings"
            onClick={() => setMobileOpen(false)}
            className={linkClass("/dashboard/settings")}
          >
            Profile Settings
          </Link>
        </nav>
      </div>

      <div className="border-t border-[var(--color-emerald)]/30 p-4">
        {user && (
          <div className="mb-3 flex items-center gap-3 px-2">
            {avatar && (
              <img src={avatar} alt="Profile" className="h-10 w-10 shrink-0 rounded-full border border-[var(--color-primary)]/50 object-cover" />
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{user.name}</p>
              <p className="truncate text-xs opacity-60">{user.organisation}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleSignOut}
          className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm text-[#ffb4ab] transition-colors hover:bg-[#93000a]/20 hover:text-white"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      {/* Desktop sidebar */}
      <aside className="glass-panel m-4 hidden w-64 flex-col justify-between border-[var(--color-emerald)] md:flex">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="glass-panel absolute inset-y-0 left-0 flex w-72 flex-col justify-between overflow-y-auto rounded-l-none border-[var(--color-emerald)]">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="glass-panel mx-4 mt-4 flex h-20 items-center justify-between border-[var(--color-emerald)] px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-white hover:bg-[var(--color-emerald)]/30 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h2 className="font-heading text-lg font-semibold text-white">
                {roleLabel === "Guest" ? "Dashboard Portal" : `${roleLabel} Portal`}
              </h2>
              <p className="text-xs opacity-60">
                {ready && user
                  ? `Signed in as ${user.email}`
                  : ready
                    ? "Viewing as guest"
                    : "Restoring session…"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!user && ready && (
              <Link href="/login" className="btn-secondary text-sm">
                Sign in
              </Link>
            )}
            <Link
              href="/dashboard/settings"
              title={user ? `${user.name} · Settings` : "Guest"}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[var(--color-primary-container)] text-sm font-bold text-[#1f3700] ring-1 ring-[var(--color-primary)]/50 transition-transform hover:scale-105"
            >
              {avatar ? (
                <img src={avatar} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                initials
              )}
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
