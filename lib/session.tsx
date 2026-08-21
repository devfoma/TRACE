"use client";

/**
 * TRACE — client session layer.
 *
 * User data is dynamic: whatever is entered at login drives the display name,
 * initials, organisation and role-based navigation across the whole app.
 * Persisted in a cookie so it survives refresh and is readable by proxy/edge
 * logic later. Construction data (lib/projects.ts) stays mocked.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { roleHomes, routeAccess, type Role } from "./access";

export { roleHomes };
export type { Role };

export interface TraceUser {
  name: string;
  email: string;
  role: Role;
  organisation: string;
  signedInAt: string;
  avatar?: string;
}

export const roleLabels: Record<Role, string> = {
  contractor: "Contractor",
  mda: "MDA / Government Official",
  auditor: "Auditor",
  legislator: "Legislator",
  citizen: "Citizen",
};

export const roleOrganisations: Record<Role, string> = {
  contractor: "Registered Contractor",
  mda: "Federal Ministry of Works",
  auditor: "Office of the Auditor-General",
  legislator: "National Assembly",
  citizen: "Public",
};

export interface NavItem {
  href: string;
  label: string;
  roles: Role[];
}

/**
 * Nav definitions read their permissions from routeAccess so the sidebar can
 * never render a link that proxy.ts would bounce.
 */
function rolesFor(prefix: string): Role[] {
  return routeAccess.find((r) => r.prefix === prefix)?.roles ?? [];
}

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Overview", roles: rolesFor("/dashboard") },
  { href: "/dashboard/projects", label: "Projects Map", roles: rolesFor("/dashboard/projects") },
  { href: "/dashboard/reports", label: "Incident Reports", roles: rolesFor("/dashboard/reports") },
  { href: "/dashboard/financials", label: "Financial Ledgers", roles: rolesFor("/dashboard/financials") },
];

export const portalItems: NavItem[] = [
  { href: "/dashboard/contractor", label: "Contractor Portal", roles: rolesFor("/dashboard/contractor") },
  { href: "/dashboard/mda", label: "MDA Analytics Portal", roles: rolesFor("/dashboard/mda") },
  { href: "/dashboard/auditor", label: "Integrity Assurance", roles: rolesFor("/dashboard/auditor") },
  { href: "/dashboard/legislator", label: "Oversight Desk", roles: rolesFor("/dashboard/legislator") },
  { href: "/dashboard/citizen", label: "Citizen Dashboard", roles: rolesFor("/dashboard/citizen") },
  { href: "/dashboard/command-center", label: "Geospatial Command Center", roles: rolesFor("/dashboard/command-center") },
];

const COOKIE = "trace_session";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 8}; samesite=lax`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0`;
}

/** "Adaeze Okonkwo" → "AO"; "demo@trace.gov.ng" → "DE" */
export function initialsOf(user: TraceUser | null): string {
  if (!user) return "??";
  const source = user.name?.trim() || user.email;
  const parts = source.replace(/@.*/, "").split(/[\s._-]+/).filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Derives a readable name from an email when none was supplied. */
export function nameFromEmail(email: string): string {
  return email
    .replace(/@.*/, "")
    .split(/[._-]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(" ");
}

interface SessionValue {
  user: TraceUser | null;
  ready: boolean;
  initials: string;
  roleLabel: string;
  avatar: string | null;
  setAvatar: (data: string | null) => void;
  signIn: (input: { email: string; role: Role; name?: string }) => TraceUser;
  signOut: () => void;
  can: (roles: Role[]) => boolean;
}

const SessionContext = createContext<SessionValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<TraceUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = readCookie(COOKIE);
    if (raw) {
      try {
        setUser(JSON.parse(raw) as TraceUser);
      } catch {
        clearCookie(COOKIE);
      }
    }
    setReady(true);
  }, []);

  const signIn = useCallback(
    ({ email, role, name }: { email: string; role: Role; name?: string }) => {
      const next: TraceUser = {
        email,
        role,
        name: name?.trim() || nameFromEmail(email),
        organisation: roleOrganisations[role],
        signedInAt: new Date().toISOString(),
      };
      writeCookie(COOKIE, JSON.stringify(next));
      // legacy cookie kept for any middleware/proxy checks
      writeCookie("trace_role", role);
      setUser(next);
      return next;
    },
    [],
  );

  const signOut = useCallback(() => {
    clearCookie(COOKIE);
    clearCookie("trace_role");
    setUser(null);
  }, []);

  const setAvatar = useCallback((data: string | null) => {
    setUser((prev) => {
      if (!prev) return null;
      const next = { ...prev, avatar: data || undefined };
      writeCookie(COOKIE, JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo<SessionValue>(
    () => ({
      user,
      ready,
      initials: initialsOf(user),
      roleLabel: user ? roleLabels[user.role] : "Guest",
      avatar: user?.avatar || null,
      setAvatar,
      signIn,
      signOut,
      can: (roles: Role[]) => (user ? roles.includes(user.role) : false),
    }),
    [user, ready, setAvatar, signIn, signOut],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside <SessionProvider>");
  return ctx;
}
