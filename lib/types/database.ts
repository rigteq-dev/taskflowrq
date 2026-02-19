// ============================================================
// TaskFlow — Database Types
// Auto-derived from docs.sql schema (Version 1.0.0)
// ============================================================

// ─── Enum Types ──────────────────────────────────────────────

export type CompanyStatus = "active" | "inactive";
export type ProfileStatus = "active" | "inactive";
export type ProjectStatus =
    | "not_started"
    | "active"
    | "on_hold"
    | "pending"
    | "completed"
    | "cancelled";
export type TaskStatus =
    | "not_started"
    | "blocked"
    | "in_progress"
    | "in_review"
    | "qa"
    | "completed"
    | "cancelled";
export type TaskPriority = "low" | "medium" | "high";
export type TaskType = "epic" | "story" | "task" | "bug";
export type RoleName = "superadmin" | "admin" | "member";

// ─── Role IDs (seeded in docs.sql) ───────────────────────────

export const ROLE_IDS = {
    superadmin: "a1b2c3d4-0001-4000-8000-000000000001",
    admin: "a1b2c3d4-0002-4000-8000-000000000002",
    member: "a1b2c3d4-0003-4000-8000-000000000003",
} as const;

// ─── Table Row Types ──────────────────────────────────────────

export interface Role {
    id: string;
    role_name: RoleName;
    created_at: string;
}

export interface Company {
    id: string;
    name: string;
    description: string | null;
    owner_email: string;
    status: CompanyStatus;
    created_at: string;
    updated_at: string;
}

export interface Profile {
    id: string; // matches auth.users.id
    company_id: string;
    name: string;
    email: string;
    role_id: string;
    status: ProfileStatus;
    created_at: string;
    updated_at: string;
}

export interface Project {
    id: string;
    company_id: string;
    name: string;
    description: string | null;
    status: ProjectStatus;
    start_date: string | null;
    end_date: string | null;
    created_at: string;
    updated_at: string;
}

export interface Task {
    id: string;
    project_id: string;
    title: string;
    description: string | null;
    assigned_to: string | null;
    assigned_by: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    points: number;
    blocked_by: string | null;
    parent_id: string | null;
    type: TaskType;
    created_at: string;
    updated_at: string;
}

export interface TaskComment {
    id: string;
    task_id: string;
    user_id: string;
    comment: string;
    created_at: string;
    updated_at: string;
}

// ─── Extended / Joined Types ──────────────────────────────────

export interface ProfileWithRole extends Profile {
    roles: Role;
}

export interface ProfileWithCompany extends Profile {
    companies: Company;
    roles: Role;
}

// ─── Auth Session User ────────────────────────────────────────

export interface AuthUser {
    id: string;
    email: string;
    profile: ProfileWithRole | null;
}
