"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { useSession, roleHomes, roleLabels } from "@/lib/session";

const links = [
  { href: "/projects", label: "Projects", blurb: "Every tracked federal project" },
  { href: "/transparency", label: "Transparency", blurb: "How openly each project is run" },
  { href: "/engage", label: "Engage", blurb: "Polls, consultations, community feed" },
  { href: "/report", label: "Report an Issue", blurb: "File a geo-tagged report" },
];

export default function PublicNav({ bordered = true }: { bordered?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, initials, avatar, signOut } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const userRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [pathname]);

  // Close the user menu on outside click / Escape.
  useEffect(() => {
    if (!userOpen) return;
    const onClick = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setUserOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [userOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const handleSignOut = () => {
    signOut();
    setUserOpen(false);
    router.push("/");
  };

  return (
    <header
      className={`sticky top-0 z-[9999] transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--color-emerald)]/60 bg-[#022c22]/85 backdrop-blur-xl"
          : bordered
            ? "border-b border-[var(--color-emerald)]/40 bg-transparent"
            : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="TRACE home" className="shrink-0">
          <Logo size={42} showWordmark wordmarkClassName="text-2xl tracking-tight" />
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-lg px-4 py-2 font-sans text-sm transition-colors ${
                  active
                    ? "text-[var(--color-primary)]"
                    : "text-[var(--color-foreground)]/85 hover:bg-[var(--color-emerald)]/30 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-[var(--color-primary)]" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          {ready && user ? (
            <div ref={userRef} className="relative hidden lg:block">
              <button
                onClick={() => setUserOpen((o) => !o)}
                aria-expanded={userOpen}
                aria-haspopup="menu"
                className="flex items-center gap-3 rounded-full border border-[var(--color-primary)]/30 py-1.5 pr-3 pl-1.5 transition-colors hover:border-[var(--color-primary)]/60 hover:bg-[var(--color-emerald)]/30"
              >
                {avatar ? (
                  <img src={avatar} alt="Profile" className="h-8 w-8 rounded-full object-cover border border-[var(--color-primary)]/50" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-container)] text-xs font-bold text-[#1f3700]">
                    {initials}
                  </span>
                )}
                <span className="max-w-[9rem] truncate text-left text-xs leading-tight">
                  <span className="block truncate font-semibold text-white">
                    {user.name}
                  </span>
                  <span className="block truncate opacity-60">
                    {roleLabels[user.role]}
                  </span>
                </span>
                <svg
                  className={`h-3.5 w-3.5 shrink-0 opacity-60 transition-transform ${userOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {userOpen && (
                <div
                  role="menu"
                  className="glass-panel absolute right-0 mt-2 w-64 overflow-hidden p-2 shadow-2xl"
                >
                  <div className="border-b border-white/10 px-3 py-3">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name}
                    </p>
                    <p className="truncate text-xs opacity-60">{user.email}</p>
                    <p className="mt-1 text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                      {user.organisation}
                    </p>
                  </div>
                  <Link
                    href={roleHomes[user.role]}
                    className="mt-1 block rounded-lg px-3 py-2 text-sm text-white transition-colors hover:bg-[var(--color-emerald)]/40"
                  >
                    My dashboard
                  </Link>
                  <Link
                    href="/dashboard"
                    className="block rounded-lg px-3 py-2 text-sm text-white transition-colors hover:bg-[var(--color-emerald)]/40"
                  >
                    Portfolio overview
                  </Link>
                  <Link
                    href="/dashboard/settings"
                    className="block rounded-lg px-3 py-2 text-sm text-white transition-colors hover:bg-[var(--color-emerald)]/40"
                  >
                    Profile Settings
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="mt-1 block w-full rounded-lg border-t border-white/10 px-3 py-2 text-left text-sm text-[#ffb4ab] transition-colors hover:bg-[#93000a]/25"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn-secondary hidden text-sm lg:inline-block">
              Stakeholder Login
            </Link>
          )}

          <Link href="/report" className="btn-primary hidden text-sm xl:inline-block">
            Report an Issue
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="rounded-lg border border-white/15 p-2.5 text-white transition-colors hover:bg-[var(--color-emerald)]/40 lg:hidden"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile panel */}
      {menuOpen && (
        <div className="border-t border-[var(--color-emerald)]/50 bg-[#022c22]/95 backdrop-blur-xl lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-6 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-lg px-4 py-3 transition-colors ${
                  isActive(link.href)
                    ? "bg-[var(--color-primary-container)]/20 text-[var(--color-primary)]"
                    : "text-white hover:bg-[var(--color-emerald)]/40"
                }`}
              >
                <span className="block text-sm font-semibold">{link.label}</span>
                <span className="block text-xs opacity-60">{link.blurb}</span>
              </Link>
            ))}

            <div className="mt-3 border-t border-white/10 pt-3">
              {ready && user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-3">
                    {avatar ? (
                      <img src={avatar} alt="Profile" className="h-9 w-9 rounded-full object-cover border border-[var(--color-primary)]/50" />
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary-container)] text-xs font-bold text-[#1f3700]">
                        {initials}
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-white">
                        {user.name}
                      </span>
                      <span className="block truncate text-xs opacity-60">
                        {roleLabels[user.role]}
                      </span>
                    </span>
                  </div>
                  <Link href={roleHomes[user.role]} className="btn-primary block text-center">
                    My dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="mt-2 w-full rounded-lg px-4 py-2 text-sm text-[#ffb4ab] transition-colors hover:bg-[#93000a]/25"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link href="/login" className="btn-primary block text-center">
                  Stakeholder Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
