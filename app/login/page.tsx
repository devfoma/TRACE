"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { canAccess } from "@/lib/access";
import { useSession, roleHomes, roleLabels, type Role } from "@/lib/session";

const roles: Role[] = ["contractor", "mda", "auditor", "legislator", "citizen"];

export default function LoginPage() {
  const [role, setRole] = useState<Role>("mda");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("demo@trace.gov.ng");
  const [next, setNext] = useState<string | null>(null);
  const { signIn } = useSession();
  const router = useRouter();

  // Read the return path the proxy attached, without opting the whole page
  // into dynamic rendering via useSearchParams.
  useEffect(() => {
    const target = new URLSearchParams(window.location.search).get("next");
    if (target?.startsWith("/")) setNext(target);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    signIn({ email, role, name });
    // Honour the requested destination only if this role may actually open it.
    const destination = next && canAccess(next, role) ? next : roleHomes[role];
    router.push(destination);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] p-6 md:p-12">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: 'url("/globe.svg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="glass-panel z-10 flex w-full max-w-xl flex-col items-center p-8 md:p-14">
        <Link href="/" className="mb-8 flex cursor-pointer flex-col items-center gap-3 hover:opacity-90">
          <Logo size={72} />
          <span className="font-heading text-3xl font-bold tracking-tight text-[var(--color-primary)]">
            TRACE
          </span>
        </Link>

        <h1 className="mb-3 font-heading text-3xl font-semibold text-white">
          Secure Login
        </h1>
        <p className="mb-8 text-center font-sans text-base opacity-75">
          Access the Transparent Road Accountability &amp; Construction Ecosystem.
        </p>

        {next && (
          <p className="mb-8 w-full rounded-xl border border-[var(--color-primary)]/30 bg-[var(--color-emerald)]/30 px-5 py-4 text-center text-sm shadow-inner">
            Sign in to continue to{" "}
            <span className="font-mono font-bold text-[var(--color-primary)]">{next}</span>
          </p>
        )}

        <form className="w-full space-y-7" onSubmit={handleLogin}>
          <div className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-white">
              Select Stakeholder Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="input-glass w-full py-3 text-base shadow-inner"
            >
              {roles.map((r) => (
                <option key={r} value={r} className="bg-[#0b1006] py-2">
                  {roleLabels[r]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-white">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adaeze Okonkwo"
              className="input-glass w-full py-3 text-base shadow-inner"
            />
            <p className="text-xs font-medium opacity-50">
              Used across your dashboard. Left blank, we derive it from your email.
            </p>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-white">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="official@trace.gov.ng"
              className="input-glass w-full py-3 text-base shadow-inner"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-semibold tracking-wide text-white">
              Password / Web3 Wallet
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input-glass w-full py-3 text-base shadow-inner"
              required
              defaultValue="password"
            />
          </div>

          <button type="submit" className="btn-primary mt-8 w-full py-4 text-lg font-bold tracking-wide shadow-xl transition-all hover:scale-[1.02]">
            Authenticate
          </button>
        </form>

        <p className="mt-8 text-center text-xs font-medium opacity-50">
          Protected by Hyperledger Fabric Identity Services.
        </p>
      </div>
    </main>
  );
}
