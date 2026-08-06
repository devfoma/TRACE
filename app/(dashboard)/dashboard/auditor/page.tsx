export default function AuditorPortal() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white">Integrity Assurance Portal</h1>
          <p className="opacity-80">Independent Auditor View - Immutable transaction histories and anomaly detection.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm">Download Blockchain Ledger</button>
        </div>
      </header>

      {/* Main Audit Data Table */}
      <div className="glass-panel p-6">
        <h2 className="text-lg font-heading font-semibold text-white mb-4">Recent Blockchain Transactions</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm font-sans">
            <thead className="bg-[#181d12] text-[var(--color-primary)]">
              <tr>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Tx Hash</th>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Project</th>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Milestone</th>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Amount</th>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">AI Risk Score</th>
                <th className="p-4 font-semibold uppercase tracking-wider text-[10px]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-emerald)]/30">
              {[
                { hash: "0x3f...8a2", project: "Nzam Road", milestone: "Site Clearance", amount: "₦ 15,000,000", risk: "Low (12%)", status: "Verified" },
                { hash: "0x7b...9c1", project: "Amansea-Ebenebe", milestone: "Equipment Proc.", amount: "₦ 42,500,000", risk: "High (89%)", status: "Flagged" },
                { hash: "0x1a...4d5", project: "Lagos-Ibadan Exp", milestone: "Asphalt Laying", amount: "₦ 120,000,000", risk: "Med (45%)", status: "Verified" },
                { hash: "0x9c...2f8", project: "Awba Ofemili", milestone: "Drainage Install", amount: "₦ 8,200,000", risk: "Low (5%)", status: "Pending" },
              ].map((tx, idx) => (
                <tr key={idx} className="hover:bg-[var(--color-emerald)]/10 transition-colors">
                  <td className="p-4 font-mono text-[var(--color-primary)] opacity-80">{tx.hash}</td>
                  <td className="p-4 text-white">{tx.project}</td>
                  <td className="p-4 opacity-80">{tx.milestone}</td>
                  <td className="p-4 font-semibold">{tx.amount}</td>
                  <td className={`p-4 font-bold ${tx.risk.includes('High') ? 'text-[var(--color-error)]' : 'text-[var(--color-primary)]'}`}>
                    {tx.risk}
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wider ${
                      tx.status === 'Verified' ? 'bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)]' : 
                      tx.status === 'Flagged' ? 'bg-[var(--color-error)] text-white' : 
                      'bg-gray-700 text-white'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
