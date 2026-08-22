"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PublicNav from "@/components/PublicNav";
import { formatNaira, formatDate } from "@/lib/projects";
import { useProjects } from "@/lib/projects-context";
import { useSession } from "@/lib/session";

interface Poll {
  id: string;
  question: string;
  projectId: string;
  options: { label: string; votes: number }[];
}

const initialPolls: Poll[] = [
  {
    id: "poll-1",
    question: "Which Ogun-axis works should be prioritised in the next quarter?",
    projectId: "lcch-section-2",
    options: [
      { label: "Bridge substructures", votes: 1840 },
      { label: "Access roads to communities", votes: 3120 },
      { label: "Drainage & flood control", votes: 2695 },
    ],
  },
  {
    id: "poll-2",
    question: "How should retention on completed sections be released?",
    projectId: "lcch-section-1",
    options: [
      { label: "After 12-month defects period", votes: 4410 },
      { label: "On independent re-inspection", votes: 5180 },
      { label: "Immediately on handover", votes: 690 },
    ],
  },
  {
    id: "poll-3",
    question: "What should the Abuja–Lokoja team fix first?",
    projectId: "abuja-lokoja-rehab",
    options: [
      { label: "Ch.9 failed section", votes: 2960 },
      { label: "Ch.31 failed section", votes: 2140 },
      { label: "Drainage before the rains", votes: 3705 },
    ],
  },
];

const consultations = [
  {
    title: "Right-of-way compensation review — Imeko-Afon corridor",
    project: "sokoto-badagry-3",
    closes: "2026-08-29",
    body: "The Ministry is reopening the valuation roll after reports of unpaid claimants. Affected households can submit evidence of occupancy.",
  },
  {
    title: "Traffic management plan — Kara axis",
    project: "lagos-ibadan-expressway",
    closes: "2026-08-21",
    body: "Comment on the proposed night-only closure schedule for the remaining interchange works.",
  },
  {
    title: "Environmental management plan — Onitsha bypass",
    project: "second-niger-bridge-bypass",
    closes: "2026-09-11",
    body: "Draft sediment-control measures for embankment runoff are open for public comment.",
  },
];
export const dynamic = "force-dynamic";

export default function CitizenEngagementPage() {
  const { projects, incidentReports, portfolio } = useProjects();
  const { user } = useSession();
  const [polls, setPolls] = useState(initialPolls);
  const [voted, setVoted] = useState<Record<string, number>>({});

  const vote = (pollId: string, optionIndex: number) => {
    if (voted[pollId] !== undefined) return;
    setPolls((prev) =>
      prev.map((p) =>
        p.id === pollId
          ? {
              ...p,
              options: p.options.map((o, i) =>
                i === optionIndex ? { ...o, votes: o.votes + 1 } : o,
              ),
            }
          : p,
      ),
    );
    setVoted((v) => ({ ...v, [pollId]: optionIndex }));
  };

  const feed = useMemo(
    () => incidentReports.slice().sort((a, b) => (a.submittedOn < b.submittedOn ? 1 : -1)).slice(0, 8),
    [],
  );

  const resolvedRate = Math.round(
    (incidentReports.filter((r) => r.status === "Resolved").length /
      incidentReports.length) *
      100,
  );

  return (
    <main className="min-h-screen bg-[var(--color-background)]">
      <PublicNav />

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-12">
        <header className="max-w-3xl">
          <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
            Public participation
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold text-white md:text-5xl">
            Citizen Engagement Hub
          </h1>
          <p className="mt-4 text-lg opacity-85">
            {user
              ? `Welcome back, ${user.name.split(" ")[0]}. Weigh in on live consultations, track what your neighbours reported, and see what changed as a result.`
              : "Weigh in on live consultations, track what your neighbours reported, and see what changed as a result."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/report" className="btn-primary">
              Report an issue
            </Link>
            <Link href="/projects" className="btn-secondary">
              Browse projects
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Reports filed", value: incidentReports.length },
            { label: "Resolution rate", value: `${resolvedRate}%` },
            { label: "Projects open to comment", value: consultations.length },
            { label: "Spending under watch", value: formatNaira(portfolio.disbursed) },
          ].map((s) => (
            <div key={s.label} className="glass-panel p-6">
              <p className="text-[10px] tracking-widest uppercase opacity-60">
                {s.label}
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-[var(--color-primary)]">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Polls */}
          <section className="space-y-6 lg:col-span-2">
            <h2 className="font-heading text-2xl font-semibold text-white">
              Have your say
            </h2>

            {polls.map((poll) => {
              const total = poll.options.reduce((s, o) => s + o.votes, 0);
              const chosen = voted[poll.id];
              const project = projects.find((p) => p.id === poll.projectId);
              return (
                <div key={poll.id} className="glass-panel p-6">
                  <p className="text-[10px] tracking-widest uppercase text-[var(--color-primary)]">
                    {project?.title}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">
                    {poll.question}
                  </h3>

                  <div className="mt-5 space-y-3">
                    {poll.options.map((o, i) => {
                      const pct = total ? Math.round((o.votes / total) * 100) : 0;
                      const isChoice = chosen === i;
                      return (
                        <button
                          key={o.label}
                          onClick={() => vote(poll.id, i)}
                          disabled={chosen !== undefined}
                          className={`relative block w-full overflow-hidden rounded-lg border p-3 text-left transition-colors ${
                            isChoice
                              ? "border-[var(--color-primary)]"
                              : "border-white/10 hover:border-[var(--color-primary)]/40"
                          } ${chosen !== undefined ? "cursor-default" : "cursor-pointer"}`}
                        >
                          {chosen !== undefined && (
                            <span
                              className="absolute inset-y-0 left-0 bg-[var(--color-primary)]/15"
                              style={{ width: `${pct}%` }}
                            />
                          )}
                          <span className="relative flex items-center justify-between gap-3 text-sm">
                            <span className={isChoice ? "text-[var(--color-primary)]" : "text-white"}>
                              {o.label}
                            </span>
                            {chosen !== undefined && (
                              <span className="shrink-0 opacity-70">
                                {pct}% · {o.votes.toLocaleString()}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-xs opacity-50">
                    {chosen !== undefined
                      ? `Vote recorded · ${total.toLocaleString()} responses`
                      : `${total.toLocaleString()} responses so far`}
                  </p>
                </div>
              );
            })}
          </section>

          {/* Consultations + feed */}
          <div className="space-y-6">
            <section className="glass-panel glass-panel-active p-6">
              <h2 className="font-heading text-lg font-semibold text-white">
                Open Consultations
              </h2>
              <ul className="mt-4 space-y-4">
                {consultations.map((c) => (
                  <li key={c.title} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-sm font-semibold text-white">{c.title}</p>
                    <p className="mt-1 text-xs opacity-70">{c.body}</p>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <Link
                        href={`/projects/${c.project}`}
                        className="text-[var(--color-primary)] hover:underline"
                      >
                        View project
                      </Link>
                      <span className="opacity-50">Closes {formatDate(c.closes)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-panel p-6">
              <h2 className="font-heading text-lg font-semibold text-white">
                Community Feed
              </h2>
              <p className="mt-1 text-xs opacity-60">
                Latest reports from citizens and field officers.
              </p>
              <ul className="mt-4 space-y-4">
                {feed.map((r) => (
                  <li key={r.id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm text-white">{r.title}</p>
                      <span className="shrink-0 text-[10px] opacity-50">
                        {formatDate(r.submittedOn)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs opacity-60">
                      {r.location} · {r.status}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
