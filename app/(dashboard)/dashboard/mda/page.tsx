export default function MDAPortal() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white">MDA Analytics Hub</h1>
          <p className="opacity-80">Ministry of Works - High density analytics and project oversight.</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm">Export Report</button>
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Projects", value: "342", trend: "+12%" },
          { label: "Budget Utilized", value: "₦ 120B", trend: "On Track" },
          { label: "Citizen Reports", value: "89", trend: "-5%" },
          { label: "AI Delay Warnings", value: "14", trend: "Needs Attention", alert: true }
        ].map((kpi, idx) => (
          <div key={idx} className={`glass-panel p-6 ${kpi.alert ? 'border-[var(--color-error)]' : ''}`}>
            <h3 className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-2">{kpi.label}</h3>
            <p className="text-3xl font-heading font-bold text-white">{kpi.value}</p>
            <p className={`text-xs mt-2 ${kpi.alert ? 'text-[var(--color-error)]' : 'text-[var(--color-primary)]'}`}>
              {kpi.trend}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Analytics Chart Area */}
        <div className="lg:col-span-2 glass-panel p-6 min-h-[400px] flex flex-col">
          <h2 className="text-lg font-heading font-semibold text-white mb-4">Budget Utilization vs Progress</h2>
          <div className="flex-1 border border-[var(--color-emerald)]/30 rounded flex items-center justify-center bg-[var(--color-emerald)]/5">
            <p className="opacity-50 text-sm">Interactive Line Chart Component</p>
          </div>
        </div>

        {/* AI Fraud / Delay Alerts */}
        <div className="glass-panel p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-heading font-semibold text-white">AI Alerts</h2>
            <span className="w-2 h-2 rounded-full bg-[var(--color-error)] animate-pulse"></span>
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {[
              { title: "Material Shortage Predicted", project: "Amansea-Ebenebe Road", prob: "89%" },
              { title: "Abnormal Procurement Pattern", project: "Nzam Road", prob: "94%" },
              { title: "Weather Delay Imminent", project: "Lagos-Ibadan Exp", prob: "75%" },
            ].map((alert, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-[#181d12] border border-[var(--color-emerald)]/50 hover:border-[var(--color-primary)] transition-colors cursor-pointer">
                <h4 className="font-semibold text-sm text-[var(--color-error)]">{alert.title}</h4>
                <p className="text-xs opacity-70 mt-1">{alert.project}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-[10px] uppercase">Confidence</span>
                  <span className="text-xs font-bold text-white">{alert.prob}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
