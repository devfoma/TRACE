import Link from "next/link";
import Image from "next/image";

// Mock data for projects
const mockProjects = [
  { id: 1, title: "Nzam Road Construction", location: "Anambra West LGA", status: "In Progress", progress: 65 },
  { id: 2, title: "Amansea-Ebenebe Road", location: "Awka North LGA", status: "Planned", progress: 0 },
  { id: 3, title: "Lagos-Ibadan Expressway", location: "South West", status: "In Progress", progress: 82 },
];

export default function PublicProjectsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      {/* Navigation Bar */}
      <nav className="relative z-10 w-full p-6 flex justify-between items-center max-w-7xl mx-auto border-b border-[var(--color-emerald)]">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Image src="/Logo.png" alt="TRACE Logo" width={32} height={32} className="object-contain" />
          </Link>
          <span className="text-xl font-bold font-heading text-[var(--color-primary)]">TRACE</span>
        </div>
        <div className="flex gap-6 items-center font-sans text-sm">
          <Link href="/projects" className="text-[var(--color-primary)] border-b border-[var(--color-primary)] pb-1">Projects</Link>
          <Link href="/report" className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors">Report Issue</Link>
          <Link href="/login" className="btn-secondary ml-4">Stakeholder Login</Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8 h-[calc(100vh-100px)]">
        
        {/* Sidebar - Project List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 overflow-y-auto pr-2">
          <h1 className="text-3xl font-heading font-semibold text-white mb-2">Ongoing Projects</h1>
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="input-glass w-full mb-4"
          />
          
          {mockProjects.map(project => (
            <div key={project.id} className="glass-panel p-5 cursor-pointer hover:border-[var(--color-primary-container)] transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-heading font-semibold text-lg">{project.title}</h3>
                <span className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wider ${project.status === 'In Progress' ? 'bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)]' : 'bg-gray-700 text-white'}`}>
                  {project.status}
                </span>
              </div>
              <p className="text-sm opacity-80 mb-4">{project.location}</p>
              
              <div className="w-full h-1.5 bg-[var(--color-emerald)] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[var(--color-primary)] rounded-full" 
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <p className="text-xs text-right mt-1 opacity-70">{project.progress}% Complete</p>
            </div>
          ))}
        </div>

        {/* Map View */}
        <div className="w-full lg:w-2/3 glass-panel relative overflow-hidden flex items-center justify-center">
          {/* Placeholder for actual Leaflet/Map component */}
          <div className="absolute inset-0 bg-[#022019] opacity-80 z-0" />
          <div className="relative z-10 text-center">
            <svg className="w-16 h-16 mx-auto mb-4 text-[var(--color-primary)] opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className="font-heading text-xl">Interactive GIS Map Area</p>
            <p className="text-sm opacity-70 font-sans mt-2">Geospatial tracking of projects loads here.</p>
          </div>
        </div>

      </div>
    </main>
  );
}
