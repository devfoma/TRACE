"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useSession, roleHomes } from "@/lib/session";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/transparency", label: "Transparency Index" },
  { href: "/engage", label: "Engagement Hub" },
  { href: "/report", label: "Report Issue" },
];

export default function PublicNav({ bordered = true }: { bordered?: boolean }) {
  const pathname = usePathname();
  const { user, initials } = useSession();

  return (
    <nav
      className={`relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 p-6 ${
        bordered ? "border-b border-[var(--color-emerald)]" : ""
      }`}
    >
      <Link href="/" aria-label="TRACE home">
        <Logo size={40} showWordmark wordmarkClassName="text-2xl" />
      </Link>

      <div className="flex flex-wrap items-center gap-5 font-sans text-sm">
        {links.map((link) => {
          const active =
            pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                active
                  ? "border-b border-[var(--color-primary)] pb-1 text-[var(--color-primary)]"
                  : "text-[var(--color-foreground)] transition-colors hover:text-[var(--color-primary)]"
              }
            >
              {link.label}
            </Link>
          );
        })}

        {user ? (
          <Link
            href={roleHomes[user.role]}
            className="ml-2 flex items-center gap-2 rounded-full border border-[var(--color-primary)]/40 py-1 pl-1 pr-4 transition-colors hover:bg-[var(--color-emerald)]/30"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary-container)] text-xs font-bold text-[#1f3700]">
              {initials}
            </span>
            <span className="text-xs leading-tight">
              <span className="block font-semibold text-white">{user.name}</span>
              <span className="block opacity-60">Go to dashboard</span>
            </span>
          </Link>
        ) : (
          <Link href="/login" className="btn-secondary ml-2">
            Stakeholder Login
          </Link>
        )}
      </div>
    </nav>
  );
}
