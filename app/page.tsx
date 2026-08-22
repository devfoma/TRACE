import Link from "next/link";
import PublicNav from "@/components/PublicNav";
import PublicFooter from "@/components/PublicFooter";
import { fetchProjects, computePortfolio, formatNaira } from "@/lib/projects";
export const dynamic = "force-dynamic";

export default async function LandingPage() {
  const projects = await fetchProjects();
  const portfolio = computePortfolio(projects);
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--color-background)]">
      {/* Abstract Topographical Background overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'url("/globe.svg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <PublicNav bordered={false} />

      {/* Hero Section */}
      <section className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 pt-20 pb-32 md:flex-row">
        <div className="flex-1 space-y-8">
          <h1 className="font-heading text-5xl leading-tight font-bold md:text-7xl">
            Transparent Road <br />
            <span className="text-[var(--color-primary)]">Accountability &</span> <br />
            Construction Ecosystem
          </h1>
          <p className="max-w-xl font-sans text-lg opacity-90 md:text-xl">
            A holistic digital ecosystem enhancing transparency, efficiency, and
            public participation in tracking government infrastructure projects
            across Nigeria.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/projects" className="btn-primary text-lg">
              Explore Projects
            </Link>
            <Link href="/report" className="btn-secondary text-lg">
              Report an Issue
            </Link>
          </div>

          <dl className="grid max-w-xl grid-cols-3 gap-4 pt-6">
            {[
              { label: "Corridor tracked", value: `${portfolio.lengthKm.toLocaleString()} km` },
              { label: "Contract value", value: formatNaira(portfolio.contractValue) },
              { label: "Avg. transparency", value: `${portfolio.avgTransparency}/100` },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel p-4">
                <dt className="text-[10px] tracking-widest uppercase opacity-70">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-heading text-xl font-bold text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Floating Glassmorphic Stats */}
        <div className="relative flex w-full flex-1 flex-col gap-6 md:block md:h-[500px]">
          <div
            className="glass-panel w-full p-8 md:absolute md:top-10 md:right-10 md:w-72 md:animate-pulse"
            style={{ animationDuration: "4s" }}
          >
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[var(--color-primary)]">
              Tracked Projects
            </h3>
            <p className="mt-2 font-heading text-5xl font-bold">{portfolio.total}</p>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--color-emerald)]">
              <div
                className="h-full rounded-full bg-[var(--color-primary)]"
                style={{ width: `${portfolio.avgProgress}%` }}
              />
            </div>
            <p className="mt-2 text-xs opacity-70">
              {portfolio.avgProgress}% average physical progress
            </p>
          </div>

          <div className="glass-panel w-full p-8 md:absolute md:bottom-20 md:left-10 md:w-80">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[var(--color-primary)]">
              Funds Disbursed
            </h3>
            <p className="mt-2 font-heading text-4xl font-bold">
              {formatNaira(portfolio.disbursed)}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs">
              Verified securely via Blockchain
            </div>
          </div>

          <div className="glass-panel glass-panel-active w-full p-6 md:absolute md:right-16 md:bottom-2 md:w-64">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-[#ffb4ab]">
              Integrity Flags
            </h3>
            <p className="mt-2 font-heading text-3xl font-bold">
              {portfolio.criticalInsights}
            </p>
            <p className="mt-1 text-xs opacity-70">
              critical findings awaiting auditor review
            </p>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
