import PublicNav from "@/components/PublicNav";
import { fetchProjects } from "@/lib/projects";

export default async function ReportIssuePage() {
  const projects = await fetchProjects();
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <PublicNav />

      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-heading font-bold text-white mb-4">Report an Issue</h1>
          <p className="opacity-80">Help us maintain accountability. Submit geotagged photos and details about road construction projects in your area.</p>
        </div>

        <form className="glass-panel p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold tracking-wide text-white">Full Name (Optional)</label>
              <input type="text" placeholder="John Doe" className="input-glass w-full" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold tracking-wide text-white">Phone Number</label>
              <input type="tel" placeholder="+234 XXX XXXX" className="input-glass w-full" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold tracking-wide text-white">Related Project</label>
              <select className="input-glass w-full" defaultValue="">
                <option value="" className="bg-[#0b1006]">Not sure / not listed</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#0b1006]">
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold tracking-wide text-white">Project Location / LGA</label>
              <input type="text" placeholder="e.g. Awka North LGA" className="input-glass w-full" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Issue Description</label>
            <textarea 
              rows={4} 
              placeholder="Describe the issue (e.g. abandoned equipment, poor materials)..." 
              className="input-glass w-full resize-none" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold tracking-wide text-white">Evidence (Geotagged Photo)</label>
            <div className="w-full border-2 border-dashed border-[var(--color-emerald)] rounded-lg p-8 text-center hover:bg-[var(--color-emerald)]/10 transition-colors cursor-pointer">
              <svg className="w-8 h-8 mx-auto mb-2 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm opacity-80">Click to upload or drag & drop</p>
            </div>
          </div>

          <button type="button" className="btn-primary w-full mt-4 py-3 text-lg">Submit Report securely</button>
          <p className="text-xs text-center opacity-50 mt-2">Reports are anchored to the blockchain for immutability.</p>
        </form>
      </div>
    </main>
  );
}
