"use client";
import { useState, useRef, useEffect } from "react";
import { useSession } from "@/lib/session";
import { supabase } from "@/lib/supabase";
import { useProjects } from "@/lib/projects-context";

export default function ContractorPortal() {
  const { user } = useSession();
  const { projects, submitMilestone } = useProjects();
  
  // Show all active projects for demo purposes (mock user has organisation 'Registered Contractor')
  const myProjects = projects;
  
  const [selectedProject, setSelectedProject] = useState("");
  
  // Set default selection when projects load
  useEffect(() => {
    if (myProjects.length > 0 && !selectedProject) {
      setSelectedProject(myProjects[0].id);
    }
  }, [myProjects, selectedProject]);
  const [milestone, setMilestone] = useState("Foundation Preparation");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => e.preventDefault();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      setSuccess(false);
      setError(null);
    } else {
      setError("Please drop a valid image file");
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setSuccess(false);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) {
      setError("Please select a project first.");
      return;
    }
    if (!selectedFile || !user) return;

    if (!window.confirm("Are you sure you want to submit this milestone for verification?")) {
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(false);

    try {
      const fileExt = selectedFile.name.split('.').pop();
      const sanitizedMilestone = milestone.replace(/\s+/g, '_').toLowerCase();
      const filePath = `${user.email}/${sanitizedMilestone}/proof_${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("milestone_proofs")
        .upload(filePath, selectedFile, { upsert: true });

      if (uploadError) throw uploadError;

      await submitMilestone(selectedProject, milestone);

      setSuccess(true);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Upload failed. Verify 'milestone_proofs' bucket exists.");
    } finally {
      setUploading(false);
    }
  };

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
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold tracking-wide text-white">Select Project</label>
                <select 
                  className="input-glass w-full"
                  value={selectedProject}
                  onChange={e => setSelectedProject(e.target.value)}
                  required
                >
                  <option value="" disabled className="bg-[#0b1006]">Select a project...</option>
                  {myProjects.map(p => (
                    <option key={p.id} value={p.id} className="bg-[#0b1006]">
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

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
                <div 
                  className="w-full border-2 border-dashed border-[var(--color-emerald)] rounded-lg p-10 text-center hover:bg-[var(--color-emerald)]/10 transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                    onClick={(e) => e.stopPropagation()}
                  />
                  {selectedFile ? (
                    <div className="text-[var(--color-primary)]">
                      <p className="font-semibold">{selectedFile.name}</p>
                      <p className="text-xs mt-1 opacity-70">Click or drag to replace</p>
                    </div>
                  ) : (
                    <>
                      <svg className="w-8 h-8 mx-auto mb-2 text-[var(--color-primary)] opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      <p className="text-sm opacity-80">Click or drag and drop images here</p>
                      <p className="text-xs opacity-50 mt-1">Requires embedded EXIF GPS data</p>
                    </>
                  )}
                </div>
              </div>

              {error && <p className="text-sm text-[#ffb4ab]">{error}</p>}
              {success && <p className="text-sm text-[var(--color-primary)]">Proof submitted successfully!</p>}

              <button 
                type="submit" 
                disabled={!selectedFile || uploading}
                className="btn-primary w-full py-3 disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Submit for Verification"}
              </button>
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
