-- ============================================================
-- TaskFlow — Task Management System
-- Database Schema (PostgreSQL / Supabase)
-- Version: 1.0.0
-- Created: 2026-02-17
-- ============================================================
-- Run this file in the Supabase SQL Editor to set up the
-- complete database schema for the Task Management System.
-- ============================================================


-- ============================================================
-- 0. TEARDOWN  (drop everything this script creates)
--    Run first so the script is fully idempotent / re-runnable.
--    Order: policies → triggers → functions → tables → enums
-- ============================================================

-- -------------------------------------------------------
-- 0.0  Delete all Auth Users
--      auth.users is managed by Supabase and cannot be dropped,
--      but all rows can be deleted via the SQL editor with the
--      service_role key.  Deleting here cascades into profiles
--      automatically (profiles.id → auth.users ON DELETE CASCADE).
-- -------------------------------------------------------

DELETE FROM auth.users;

-- -------------------------------------------------------
-- 0.1  Drop RLS Policies
-- -------------------------------------------------------

-- task_comments
DROP POLICY IF EXISTS "Users can view task comments"    ON task_comments;
DROP POLICY IF EXISTS "Users can add comments"          ON task_comments;
DROP POLICY IF EXISTS "Users can update own comments"   ON task_comments;
DROP POLICY IF EXISTS "Users can delete own comments"   ON task_comments;

-- tasks
DROP POLICY IF EXISTS "Users can view company tasks"          ON tasks;
DROP POLICY IF EXISTS "Users can create tasks"                ON tasks;
DROP POLICY IF EXISTS "Assignees and admins can update tasks" ON tasks;
DROP POLICY IF EXISTS "Admins can delete tasks"               ON tasks;

-- projects
DROP POLICY IF EXISTS "Users can view company projects" ON projects;
DROP POLICY IF EXISTS "Admins can create projects"      ON projects;
DROP POLICY IF EXISTS "Admins can update projects"      ON projects;
DROP POLICY IF EXISTS "Admins can delete projects"      ON projects;

-- profiles
DROP POLICY IF EXISTS "Users can view company profiles"    ON profiles;
DROP POLICY IF EXISTS "Users can update own profile"       ON profiles;
DROP POLICY IF EXISTS "Admins can update company profiles" ON profiles;
DROP POLICY IF EXISTS "Admins can insert profiles"         ON profiles;
DROP POLICY IF EXISTS "Admins can delete profiles"         ON profiles;

-- companies
DROP POLICY IF EXISTS "Users can view own company"       ON companies;
DROP POLICY IF EXISTS "Superadmin can view all companies" ON companies;
DROP POLICY IF EXISTS "Superadmin can insert companies"   ON companies;
DROP POLICY IF EXISTS "Superadmin can delete companies"   ON companies;
DROP POLICY IF EXISTS "Admins can update own company"     ON companies;

-- -------------------------------------------------------
-- 0.2  Drop Triggers
-- -------------------------------------------------------

DROP TRIGGER IF EXISTS trg_task_comments_updated_at ON task_comments;
DROP TRIGGER IF EXISTS trg_tasks_updated_at         ON tasks;
DROP TRIGGER IF EXISTS trg_projects_updated_at      ON projects;
DROP TRIGGER IF EXISTS trg_profiles_updated_at      ON profiles;
DROP TRIGGER IF EXISTS trg_companies_updated_at     ON companies;

-- -------------------------------------------------------
-- 0.3  Drop Helper Functions
-- -------------------------------------------------------

DROP FUNCTION IF EXISTS update_updated_at_column();
DROP FUNCTION IF EXISTS get_user_company_id();
DROP FUNCTION IF EXISTS get_user_role();

-- -------------------------------------------------------
-- 0.4  Drop Tables  (CASCADE removes dependent objects)
-- -------------------------------------------------------

DROP TABLE IF EXISTS task_comments CASCADE;
DROP TABLE IF EXISTS tasks         CASCADE;
DROP TABLE IF EXISTS projects      CASCADE;
DROP TABLE IF EXISTS profiles      CASCADE;
DROP TABLE IF EXISTS companies     CASCADE;
DROP TABLE IF EXISTS roles         CASCADE;

-- -------------------------------------------------------
-- 0.5  Drop Custom Enum Types
-- -------------------------------------------------------

DROP TYPE IF EXISTS task_type     CASCADE;
DROP TYPE IF EXISTS task_priority CASCADE;
DROP TYPE IF EXISTS task_status   CASCADE;
DROP TYPE IF EXISTS project_status CASCADE;
DROP TYPE IF EXISTS profile_status CASCADE;
DROP TYPE IF EXISTS company_status CASCADE;

-- ============================================================
-- END OF TEARDOWN
-- ============================================================


-- ============================================================
-- 1. EXTENSIONS
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";


-- ============================================================
-- 2. CUSTOM ENUM TYPES
-- ============================================================

-- Company status
CREATE TYPE company_status AS ENUM ('active', 'inactive');

-- Profile / member status
CREATE TYPE profile_status AS ENUM ('active', 'inactive');

-- Project lifecycle status
CREATE TYPE project_status AS ENUM (
  'not_started',
  'active',
  'on_hold',
  'pending',
  'completed',
  'cancelled'
);

-- Task workflow status
CREATE TYPE task_status AS ENUM (
  'not_started',
  'blocked',
  'in_progress',
  'in_review',
  'qa',
  'completed',
  'cancelled'
);

-- Task priority levels
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high');

-- Task type classification
CREATE TYPE task_type AS ENUM ('epic', 'story', 'task', 'bug');


-- ============================================================
-- 3. TABLES
-- ============================================================

-- ----------------------------
-- 3.1  ROLES
-- ----------------------------
-- Static lookup table for user roles.
-- Seeded with: superadmin, admin, member

CREATE TABLE roles (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  role_name   VARCHAR(50) NOT NULL UNIQUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed default roles
INSERT INTO roles (id, role_name) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 'superadmin'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'admin'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'member');


-- ----------------------------
-- 3.2  COMPANIES
-- ----------------------------
-- Each workspace / organisation in the system.

CREATE TABLE companies (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(255) NOT NULL,
  description   TEXT,
  owner_email   VARCHAR(255) NOT NULL UNIQUE,
  status        company_status NOT NULL DEFAULT 'active',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast owner lookup
CREATE INDEX idx_companies_owner_email ON companies (owner_email);
CREATE INDEX idx_companies_status      ON companies (status);


-- ----------------------------
-- 3.3  PROFILES
-- ----------------------------
-- Extends Supabase auth.users with application-level data.
-- One profile per auth user; belongs to one company.

CREATE TABLE profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  company_id  UUID NOT NULL REFERENCES companies (id) ON DELETE CASCADE,
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  role_id     UUID NOT NULL REFERENCES roles (id) ON DELETE RESTRICT,
  status      profile_status NOT NULL DEFAULT 'active',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_profiles_company_id ON profiles (company_id);
CREATE INDEX idx_profiles_role_id    ON profiles (role_id);
CREATE INDEX idx_profiles_email      ON profiles (email);
CREATE INDEX idx_profiles_status     ON profiles (status);


-- ----------------------------
-- 3.4  PROJECTS
-- ----------------------------
-- A project groups related tasks under one company.

CREATE TABLE projects (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_id  UUID NOT NULL REFERENCES companies (id) ON DELETE CASCADE,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  status      project_status NOT NULL DEFAULT 'not_started',
  start_date  DATE,
  end_date    DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Ensure end_date is not before start_date
  CONSTRAINT chk_project_dates CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date)
);

-- Indexes
CREATE INDEX idx_projects_company_id ON projects (company_id);
CREATE INDEX idx_projects_status     ON projects (status);


-- ----------------------------
-- 3.5  TASKS
-- ----------------------------
-- Individual work items within a project.
-- Supports hierarchy (parent_id) and blocking (blocked_by).

CREATE TABLE tasks (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id   UUID NOT NULL REFERENCES projects (id) ON DELETE CASCADE,
  title        VARCHAR(500) NOT NULL,
  description  TEXT,
  assigned_to  UUID REFERENCES profiles (id) ON DELETE SET NULL,
  assigned_by  UUID REFERENCES profiles (id) ON DELETE SET NULL,
  status       task_status NOT NULL DEFAULT 'not_started',
  priority     task_priority NOT NULL DEFAULT 'medium',
  points       INTEGER DEFAULT 0 CHECK (points >= 0),
  blocked_by   UUID REFERENCES tasks (id) ON DELETE SET NULL,
  parent_id    UUID REFERENCES tasks (id) ON DELETE SET NULL,
  type         task_type NOT NULL DEFAULT 'task',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_tasks_project_id  ON tasks (project_id);
CREATE INDEX idx_tasks_assigned_to ON tasks (assigned_to);
CREATE INDEX idx_tasks_assigned_by ON tasks (assigned_by);
CREATE INDEX idx_tasks_status      ON tasks (status);
CREATE INDEX idx_tasks_priority    ON tasks (priority);
CREATE INDEX idx_tasks_type        ON tasks (type);
CREATE INDEX idx_tasks_parent_id   ON tasks (parent_id);
CREATE INDEX idx_tasks_blocked_by  ON tasks (blocked_by);


-- ----------------------------
-- 3.6  TASK COMMENTS
-- ----------------------------
-- Threaded comments on a task.

CREATE TABLE task_comments (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  task_id     UUID NOT NULL REFERENCES tasks (id) ON DELETE CASCADE,
  user_id     UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,
  comment     TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_task_comments_task_id ON task_comments (task_id);
CREATE INDEX idx_task_comments_user_id ON task_comments (user_id);


-- ============================================================
-- 4. AUTO-UPDATE updated_at TRIGGER
-- ============================================================
-- Generic trigger function to set updated_at on every UPDATE.

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to every table with an updated_at column
CREATE TRIGGER trg_companies_updated_at
  BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_tasks_updated_at
  BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_task_comments_updated_at
  BEFORE UPDATE ON task_comments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


-- ============================================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ============================================================
-- Enable RLS on all tables.  Policies ensure users can only
-- access data belonging to their own company.

-- 5.1  Enable RLS
ALTER TABLE companies     ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects      ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks         ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_comments ENABLE ROW LEVEL SECURITY;

-- -------------------------------------------------------
-- Helper: get the company_id of the currently logged-in user
-- -------------------------------------------------------
CREATE OR REPLACE FUNCTION get_user_company_id()
RETURNS UUID AS $$
  SELECT company_id FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Helper: get the role_name of the currently logged-in user
CREATE OR REPLACE FUNCTION get_user_role()
RETURNS TEXT AS $$
  SELECT r.role_name
  FROM profiles p
  JOIN roles r ON r.id = p.role_id
  WHERE p.id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- -------------------------------------------------------
-- 5.2  COMPANIES policies
-- -------------------------------------------------------
-- Superadmin can view ALL companies across the system
CREATE POLICY "Superadmin can view all companies"
  ON companies FOR SELECT
  USING (get_user_role() = 'superadmin');

-- Regular users can view their own company
CREATE POLICY "Users can view own company"
  ON companies FOR SELECT
  USING (
    get_user_role() <> 'superadmin'
    AND id = get_user_company_id()
  );

-- Superadmin can insert (create) new companies
CREATE POLICY "Superadmin can insert companies"
  ON companies FOR INSERT
  WITH CHECK (get_user_role() = 'superadmin');

-- Superadmin can delete companies
CREATE POLICY "Superadmin can delete companies"
  ON companies FOR DELETE
  USING (get_user_role() = 'superadmin');

-- Only superadmin / admin can update company details
CREATE POLICY "Admins can update own company"
  ON companies FOR UPDATE
  USING (
    id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- -------------------------------------------------------
-- 5.3  PROFILES policies
-- -------------------------------------------------------
-- Users can view all profiles in their company
CREATE POLICY "Users can view company profiles"
  ON profiles FOR SELECT
  USING (company_id = get_user_company_id());

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (id = auth.uid());

-- Admins can insert new profiles (invite members)
-- Superadmin can insert into ANY company; admin only their own
CREATE POLICY "Admins can insert profiles"
  ON profiles FOR INSERT
  WITH CHECK (
    get_user_role() = 'superadmin'
    OR (
      company_id = get_user_company_id()
      AND get_user_role() = 'admin'
    )
  );

-- Admins can delete profiles (remove members)
CREATE POLICY "Admins can delete profiles"
  ON profiles FOR DELETE
  USING (
    company_id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- Admins can update any profile in their company
CREATE POLICY "Admins can update company profiles"
  ON profiles FOR UPDATE
  USING (
    company_id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (id = auth.uid());

-- -------------------------------------------------------
-- 5.4  PROJECTS policies
-- -------------------------------------------------------
-- All company members can view projects
CREATE POLICY "Users can view company projects"
  ON projects FOR SELECT
  USING (company_id = get_user_company_id());

-- Admins can create projects
CREATE POLICY "Admins can create projects"
  ON projects FOR INSERT
  WITH CHECK (
    company_id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- Admins can update projects
CREATE POLICY "Admins can update projects"
  ON projects FOR UPDATE
  USING (
    company_id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- Admins can delete projects
CREATE POLICY "Admins can delete projects"
  ON projects FOR DELETE
  USING (
    company_id = get_user_company_id()
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- -------------------------------------------------------
-- 5.5  TASKS policies
-- -------------------------------------------------------
-- Company members can view all tasks in their company's projects
CREATE POLICY "Users can view company tasks"
  ON tasks FOR SELECT
  USING (
    project_id IN (
      SELECT id FROM projects WHERE company_id = get_user_company_id()
    )
  );

-- Company members can create tasks
CREATE POLICY "Users can create tasks"
  ON tasks FOR INSERT
  WITH CHECK (
    project_id IN (
      SELECT id FROM projects WHERE company_id = get_user_company_id()
    )
  );

-- Task assignee or admins can update tasks
CREATE POLICY "Assignees and admins can update tasks"
  ON tasks FOR UPDATE
  USING (
    project_id IN (
      SELECT id FROM projects WHERE company_id = get_user_company_id()
    )
    AND (
      assigned_to = auth.uid()
      OR assigned_by = auth.uid()
      OR get_user_role() IN ('superadmin', 'admin')
    )
  );

-- Admins can delete tasks
CREATE POLICY "Admins can delete tasks"
  ON tasks FOR DELETE
  USING (
    project_id IN (
      SELECT id FROM projects WHERE company_id = get_user_company_id()
    )
    AND get_user_role() IN ('superadmin', 'admin')
  );

-- -------------------------------------------------------
-- 5.6  TASK COMMENTS policies
-- -------------------------------------------------------
-- Company members can view comments on their company's tasks
CREATE POLICY "Users can view task comments"
  ON task_comments FOR SELECT
  USING (
    task_id IN (
      SELECT t.id FROM tasks t
      JOIN projects p ON p.id = t.project_id
      WHERE p.company_id = get_user_company_id()
    )
  );

-- Company members can add comments
CREATE POLICY "Users can add comments"
  ON task_comments FOR INSERT
  WITH CHECK (
    user_id = auth.uid()
    AND task_id IN (
      SELECT t.id FROM tasks t
      JOIN projects p ON p.id = t.project_id
      WHERE p.company_id = get_user_company_id()
    )
  );

-- Users can update their own comments
CREATE POLICY "Users can update own comments"
  ON task_comments FOR UPDATE
  USING (user_id = auth.uid());

-- Users can delete their own comments; admins can delete any
CREATE POLICY "Users can delete own comments"
  ON task_comments FOR DELETE
  USING (
    user_id = auth.uid()
    OR get_user_role() IN ('superadmin', 'admin')
  );

-- ============================================================
-- 7. SCHEMA DOCUMENTATION
-- ============================================================
--
-- ┌──────────────┐      ┌──────────────┐
-- │   companies  │◄────┐│    roles     │
-- └──────┬───────┘     ││└──────────────┘
--        │             ││
--        │  ┌──────────┴┤
--        ├──┤  profiles  │
--        │  └──┬─────┬──┘
--        │     │     │
--   ┌────┴──┐  │     │
--   │projects│  │     │
--   └──┬─────┘  │     │
--      │        │     │
--   ┌──┴────┐   │     │
--   │ tasks  │───┘     │
--   └──┬────┘          │
--      │               │
--  ┌───┴───────────┐   │
--  │ task_comments  │───┘
--  └───────────────┘
--
-- Key Relationships:
-- • profiles.id        → auth.users.id  (1:1)
-- • profiles.company_id → companies.id   (N:1)
-- • profiles.role_id    → roles.id       (N:1)
-- • projects.company_id → companies.id   (N:1)
-- • tasks.project_id    → projects.id    (N:1)
-- • tasks.assigned_to   → profiles.id    (N:1)
-- • tasks.assigned_by   → profiles.id    (N:1)
-- • tasks.blocked_by    → tasks.id       (self-ref, nullable)
-- • tasks.parent_id     → tasks.id       (self-ref, nullable)
-- • task_comments.task_id → tasks.id     (N:1)
-- • task_comments.user_id → profiles.id  (N:1)
--
-- ============================================================
-- END OF SCHEMA
-- ============================================================
