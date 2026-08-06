"use client";
import { useState } from "react";

export default function ContractorPortal() {
  const [milestone, setMilestone] = useState("Foundation Preparation");
  
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-heading font-bold text-white">Contractor Portal</h1>
        <p className="opacity-80">Manage active milestones and submit proof of work for smart contract verification.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Task Area */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-8">
            <h2 className="text-xl font-heading font-semibold text-[var(--color-primary)] mb-4">Submit Milestone Proof</h2>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold tracking-wide text-white">Select Milestone</label>
                <select 
                  className="input-glass w-full"
                  value={milestone}
                  onChange={e => setMilestone(e.target.value)}
                >
                  <option value="Site Clearance" className="bg-[#0b1006]">Site Clearance</option>
                  <option value="Foundation Preparation" className="bg-[#0b1006]">Foundation Preparation</option>
                  <option value="Asphalt Laying" className="bg-[#0b1006]">Asphalt Laying</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold tracking-wide text-white">Upload Geo-tagged Photos</label>
                <div className="w-full border-2 border-dashed border-[var(--color-emerald)] rounded-lg p-10 text-center hover:bg-[var(--color-emerald)]/10 transition-colors cursor-pointer">
                  <svg className="w-8 h-8 mx-auto mb-2 text-[var(--color-primary)] opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <p className="text-sm opacity-80">Drag and drop images here</p>
                  <p className="text-xs opacity-50 mt-1">Requires embedded EXIF GPS data</p>
                </div>
              </div>

              <button type="button" className="btn-primary w-full py-3">Submit for Verification</button>
            </form>
          </div>
        </div>

        {/* Sidebar / Timeline */}
        <div className="glass-panel p-6">
          <h2 className="text-lg font-heading font-semibold text-white mb-6">Payment Timeline</h2>
          
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[var(--color-emerald)] before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-background)] text-[var(--color-primary)] shadow-[0_0_10px_rgba(132,204,22,0.4)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-[var(--color-emerald)]/50 bg-[var(--color-emerald)]/10">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-[var(--color-primary)] text-sm">Site Clearance</h3>
                </div>
                <div className="text-xs opacity-70">Paid ₦15M via Smart Contract</div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--color-emerald)] bg-[var(--color-background)] text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-emerald)] animate-pulse"></span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-[var(--color-primary)]/30 bg-[var(--color-emerald)]/20 shadow-[0_0_15px_rgba(132,204,22,0.1)]">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-white text-sm">Foundation Prep</h3>
                </div>
                <div className="text-xs opacity-70">Pending Verification</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
