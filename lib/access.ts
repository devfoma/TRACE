/**
 * Single source of truth for who may open which dashboard route.
 *
 * Used by proxy.ts (server-side enforcement) and by the sidebar in
 * app/(dashboard)/layout.tsx (so we never render a link that will bounce).
 * Keep the two in step by importing from here rather than re-listing roles.
 */

export type Role = "contractor" | "mda" | "auditor" | "legislator" | "citizen";

export const ROLES: Role[] = [
  "contractor",
  "mda",
  "auditor",
  "legislator",
  "citizen",
];

export function isRole(value: string | undefined): value is Role {
  return !!value && (ROLES as string[]).includes(value);
}

/**
 * Route prefix → roles allowed to open it.
 *
 * MDA is the supervising ministry, so it has read access to every portal.
 * Everyone else is scoped to their own. Shared analytics routes
 * (/dashboard, /projects, /reports, /financials) are open to all signed-in
 * roles; each page filters what it shows by role.
 */
export const routeAccess: { prefix: string; roles: Role[] }[] = [
  { prefix: "/dashboard/contractor", roles: ["contractor", "mda"] },
  { prefix: "/dashboard/auditor", roles: ["auditor", "mda"] },
  { prefix: "/dashboard/legislator", roles: ["legislator", "mda"] },
  { prefix: "/dashboard/mda", roles: ["mda"] },
  { prefix: "/dashboard/citizen", roles: ["citizen", "mda"] },
  { prefix: "/dashboard/command-center", roles: ["mda", "auditor"] },
  { prefix: "/dashboard/reports", roles: ["mda", "auditor", "legislator"] },
  { prefix: "/dashboard/financials", roles: ["contractor", "mda", "auditor", "legislator"] },
  { prefix: "/dashboard/projects", roles: ["contractor", "mda", "auditor", "legislator"] },
  { prefix: "/dashboard", roles: ["contractor", "mda", "auditor", "legislator", "citizen"] },
];

/** Where each role lands after login, and where it is sent when bounced. */
export const roleHomes: Record<Role, string> = {
  contractor: "/dashboard/contractor",
  mda: "/dashboard/mda",
  auditor: "/dashboard/auditor",
  legislator: "/dashboard/legislator",
  citizen: "/dashboard/citizen",
};

/** Longest matching prefix wins, so /dashboard/mda beats /dashboard. */
export function canAccess(pathname: string, role: Role): boolean {
  const rule = routeAccess
    .filter((r) => pathname === r.prefix || pathname.startsWith(`${r.prefix}/`))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];

  return rule ? rule.roles.includes(role) : true;
}
