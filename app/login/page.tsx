"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [role, setRole] = useState("contractor");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate setting a cookie/token for the role
    document.cookie = `trace_role=${role}; path=/`;
    router.push(`/dashboard/${role}`);
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)] flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("/globe.svg")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      
      <div className="z-10 w-full max-w-md glass-panel p-10 flex flex-col items-center">
        <Link href="/" className="mb-6 flex flex-col items-center gap-2 cursor-pointer">
          <Image src="/Logo.png" alt="TRACE Logo" width={48} height={48} className="object-contain" />
          <span className="text-2xl font-bold font-heading text-[var(--color-primary)]">TRACE</span>
        </Link>

        <h1 className="text-2xl font-heading font-semibold text-white mb-2">Secure Login</h1>
        <p className="text-sm opacity-70 mb-8 text-center font-sans">Access the Transparent Road Accountability & Construction Ecosystem.</p>

        <form className="w-full space-y-6" onSubmit={handleLogin}>
          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Select Role (Demo)</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="input-glass w-full"
            >
              <option value="contractor" className="bg-[#0b1006]">Contractor</option>
              <option value="mda" className="bg-[#0b1006]">MDA / Government Official</option>
              <option value="auditor" className="bg-[#0b1006]">Auditor</option>
              <option value="legislator" className="bg-[#0b1006]">Legislator</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Email Address</label>
            <input type="email" placeholder="official@trace.gov.ng" className="input-glass w-full" required defaultValue="demo@trace.gov.ng" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Password / Web3 Wallet</label>
            <input type="password" placeholder="••••••••" className="input-glass w-full" required defaultValue="password" />
          </div>

          <button type="submit" className="btn-primary w-full py-3 text-lg mt-4">Authenticate</button>
        </form>
        
        <p className="text-xs opacity-50 mt-6 text-center">Protected by Hyperledger Fabric Identity Services.</p>
      </div>
    </main>
  );
}
