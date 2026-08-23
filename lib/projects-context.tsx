"use client";

import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { supabase } from "./supabase";
import {
  Project,
  IncidentReport,
  portfolio as initialPortfolio,
  incidentReports as initialReports,
  Region,
} from "./projects"; // we import types from projects.ts

export interface ProjectsContextType {
  projects: Project[];
  portfolio: typeof initialPortfolio;
  incidentReports: IncidentReport[];
  loading: boolean;
  addProject: (p: any) => Promise<void>;
  submitMilestone: (projectId: string, title: string) => Promise<void>;
  auditMilestone: (projectId: string, milestoneId: string, status: "Verified" | "Flagged") => Promise<void>;
  refresh: () => Promise<void>;
}

const ProjectsContext = createContext<ProjectsContextType | null>(null);

export function ProjectsProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  // We'll keep incident reports local for now to limit scope, or we could migrate them later
  const [incidentReports] = useState<IncidentReport[]>(initialReports);

  const fetchProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("projects").select("*").order("start_date", { ascending: false });
    if (error) {
      console.error("Error fetching projects:", error);
      setLoading(false);
      return;
    }
    
    // Map snake_case from DB to camelCase for the frontend
    const mapped: Project[] = data.map((d: any) => ({
      id: d.id,
      title: d.title,
      scope: d.scope,
      mda: d.mda,
      contractor: d.contractor,
      location: d.location,
      state: d.state,
      region: d.region as Region,
      lengthKm: Number(d.length_km),
      contractSum: Number(d.contract_sum),
      disbursed: Number(d.disbursed),
      startDate: d.start_date,
      targetDate: d.target_date,
      status: d.status as any,
      progress: Number(d.progress),
      transparencyIndex: Number(d.transparency_index),
      openReports: Number(d.open_reports),
      coords: d.coords,
      fundingSource: d.funding_source,
      milestones: d.milestones || [],
      ledger: d.ledger || [],
      aiInsights: d.ai_insights || [],
    }));
    
    setProjects(mapped);
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();

    // Subscribe to realtime changes!
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'projects' },
        (payload) => {
          console.log('Realtime change received!', payload);
          fetchProjects(); // refetch on any change to keep it simple and perfectly in sync
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const portfolio = useMemo(() => {
    const active = projects.filter((p) => p.status !== "Completed").length;
    const completed = projects.filter((p) => p.status === "Completed").length;
    const flagged = projects.filter((p) => p.status === "Flagged").length;
    return {
      total: projects.length,
      active,
      completed,
      flagged,
      get contractValue() {
        return projects.reduce((s, p) => s + p.contractSum, 0);
      },
      get disbursed() {
        return projects.reduce((s, p) => s + p.disbursed, 0);
      },
      get lengthKm() {
        return projects.reduce((s, p) => s + p.lengthKm, 0);
      },
      get avgProgress() {
        if (projects.length === 0) return 0;
        return Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);
      },
      get avgTransparency() {
        if (projects.length === 0) return 0;
        return Math.round(projects.reduce((s, p) => s + p.transparencyIndex, 0) / projects.length);
      },
      get openReports() {
        return incidentReports.filter((r) => r.status !== "Resolved").length;
      },
      get criticalInsights() {
        return projects.flatMap((p) => p.aiInsights).filter((i) => i.severity === "critical").length;
      },
      get disbursedValue() {
        return projects.reduce((s, p) => s + p.disbursed, 0);
      }
    };
  }, [projects, incidentReports]);

  const addProject = async (project: Omit<Project, "id" | "progress" | "status" | "transparencyIndex" | "openReports" | "milestones" | "ledger" | "aiInsights" | "disbursed">) => {
    const newId = `proj-${Date.now()}`;
    const { error } = await supabase.from("projects").insert({
      id: newId,
      title: project.title,
      scope: project.scope,
      mda: project.mda,
      contractor: project.contractor,
      location: project.location,
      state: project.state,
      region: project.region,
      length_km: project.lengthKm,
      contract_sum: project.contractSum,
      disbursed: project.contractSum * 0.15,
      start_date: project.startDate,
      target_date: project.targetDate,
      status: "Planned",
      progress: 0,
      transparency_index: 50,
      open_reports: 0,
      coords: project.coords,
      funding_source: project.fundingSource,
      milestones: [],
      ledger: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString().split("T")[0],
          description: "Initial 15% Mobilisation Advance",
          type: "Mobilisation",
          amount: project.contractSum * 0.15,
          txHash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
        },
      ],
      ai_insights: [],
    });
    
    if (error) console.error("Error adding project:", error);
    else fetchProjects(); // Refresh the list
  };

  const submitMilestone = async (projectId: string, title: string) => {
    // 1. Fetch current project to get its milestones
    const { data: project, error: fetchErr } = await supabase
      .from("projects")
      .select("milestones, contract_sum")
      .eq("id", projectId)
      .single();

    if (fetchErr || !project) {
      console.error("Error fetching project for milestone submission:", fetchErr);
      return;
    }

    // 2. Append new milestone
    const newMilestone = {
      id: `m-${Date.now()}`,
      title,
      weight: 10,
      status: "Pending Verification",
      amount: 0,
    };

    const updatedMilestones = [...(project.milestones || []), newMilestone];

    // 3. Update Supabase
    const { error: updateErr } = await supabase
      .from("projects")
      .update({ milestones: updatedMilestones })
      .eq("id", projectId);

    if (updateErr) {
      console.error("Error updating milestones:", updateErr);
      return;
    }

    // 4. Refresh local state
    fetchProjects();
  };

  const auditMilestone = async (projectId: string, milestoneId: string, status: "Verified" | "Flagged") => {
    // 1. Fetch current project to get its milestones and progress
    const { data: project, error: fetchErr } = await supabase
      .from("projects")
      .select("milestones, progress")
      .eq("id", projectId)
      .single();

    if (fetchErr || !project) {
      console.error("Error fetching project for audit:", fetchErr);
      return;
    }

    // 2. Update milestone status and calculate new progress
    let newProgress = Number(project.progress) || 0;
    
    const updatedMilestones = (project.milestones || []).map((m: any) => {
      if (m.id === milestoneId) {
        // If it's being newly verified, add its weight (default to 10 if not specified)
        if (status === "Verified" && m.status !== "Verified") {
          newProgress = Math.min(100, newProgress + (m.weight || 10));
        }
        // If it was verified and is now flagged, subtract its weight
        else if (status === "Flagged" && m.status === "Verified") {
          newProgress = Math.max(0, newProgress - (m.weight || 10));
        }
        
        return { ...m, status, verifiedOn: status === "Verified" ? new Date().toISOString() : undefined };
      }
      return m;
    });

    // 3. Update Supabase with milestones and the newly calculated progress
    const { error: updateErr } = await supabase
      .from("projects")
      .update({ 
        milestones: updatedMilestones,
        progress: newProgress
      })
      .eq("id", projectId);

    if (updateErr) {
      console.error("Error updating milestone status:", updateErr);
      return;
    }

    // 4. Refresh local state
    fetchProjects();
  };

  return (
    <ProjectsContext.Provider value={{ projects, portfolio, incidentReports, loading, addProject, submitMilestone, auditMilestone, refresh: fetchProjects }}>
      {children}
    </ProjectsContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectsContext);
  if (!ctx) throw new Error("useProjects must be used within ProjectsProvider");
  return ctx;
}
