"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { canAccess } from "@/lib/access";
import { useSession, roleHomes, roleLabels, type Role } from "@/lib/session";

const roles: Role[] = ["contractor", "mda", "auditor", "legislator"];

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
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-background)] p-6">
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: 'url("/globe.svg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="glass-panel z-10 flex w-full max-w-md flex-col items-center p-10">
        <Link href="/" className="mb-6 flex cursor-pointer flex-col items-center gap-3">
          <Logo size={64} />
          <span className="font-heading text-2xl font-bold text-[var(--color-primary)]">
            TRACE
          </span>
        </Link>

        <h1 className="mb-2 font-heading text-2xl font-semibold text-white">
          Secure Login
        </h1>
        <p className="mb-6 text-center font-sans text-sm opacity-70">
          Access the Transparent Road Accountability &amp; Construction Ecosystem.
        </p>

        {next && (
          <p className="mb-6 w-full rounded-lg border border-[var(--color-primary)]/30 bg-[var(--color-emerald)]/30 px-4 py-3 text-center text-xs">
            Sign in to continue to{" "}
            <span className="font-mono text-[var(--color-primary)]">{next}</span>
          </p>
        )}

        <form className="w-full space-y-6" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">
              Select Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="input-glass w-full"
            >
              {roles.map((r) => (
                <option key={r} value={r} className="bg-[#0b1006]">
                  {roleLabels[r]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adaeze Okonkwo"
              className="input-glass w-full"
            />
            <p className="text-xs opacity-50">
              Used across your dashboard. Left blank, we derive it from your email.
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="official@trace.gov.ng"
              className="input-glass w-full"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">
              Password / Web3 Wallet
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input-glass w-full"
              required
              defaultValue="password"
            />
          </div>

          <button type="submit" className="btn-primary mt-4 w-full py-3 text-lg">
            Authenticate
          </button>
        </form>

        <p className="mt-6 text-center text-xs opacity-50">
          Protected by Hyperledger Fabric Identity Services.
        </p>
      </div>
    </main>
  );
}
