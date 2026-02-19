/**
 * ============================================================
 * TaskFlow — Database Seed Script
 * ============================================================
 * Creates 1 user per role:
 *   • superadmin  →  superadmin@taskflow.dev  / SuperAdmin@123
 *   • admin       →  admin@taskflow.dev       / Admin@1234
 *   • member      →  member@taskflow.dev      / Member@123
 *
 * All three users belong to the same demo company:
 *   "TaskFlow Demo Company"
 *
 * Usage:
 *   1. Add SUPABASE_SERVICE_ROLE_KEY to your .env.local
 *      (Supabase Dashboard → Project Settings → API → service_role)
 *   2. Run:  npx ts-node --project tsconfig.json scripts/seed.ts
 *      OR:   npx tsx scripts/seed.ts
 * ============================================================
 */

import * as dotenv from "dotenv";
import path from "path";

// Load .env.local before anything else
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

import { createClient } from "@supabase/supabase-js";

// ─── Config ───────────────────────────────────────────────────

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.error(
        "\n❌  Missing environment variables.\n" +
        "    Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY\n" +
        "    are set in your .env.local file.\n" +
        "    Find the service_role key at:\n" +
        "    Supabase Dashboard → Project Settings → API → service_role\n"
    );
    process.exit(1);
}

// Admin client — bypasses RLS
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
});

// ─── Seed Data ────────────────────────────────────────────────

/** Fixed role IDs matching the INSERT in docs.sql */
const ROLE_IDS = {
    superadmin: "a1b2c3d4-0001-4000-8000-000000000001",
    admin: "a1b2c3d4-0002-4000-8000-000000000002",
    member: "a1b2c3d4-0003-4000-8000-000000000003",
} as const;

/** Demo company — one workspace shared by all seed users */
const DEMO_COMPANY = {
    id: "c0000000-0000-4000-8000-000000000001",
    name: "TaskFlow Demo Company",
    description:
        "A demo workspace to showcase TaskFlow's role-based access control.",
    owner_email: "superadmin@taskflow.dev",
    status: "active" as const,
};

/** One seed user per role */
const SEED_USERS = [
    {
        email: "superadmin@taskflow.dev",
        password: "SuperAdmin@123",
        name: "Super Admin",
        role_id: ROLE_IDS.superadmin,
        role_label: "superadmin",
    },
    {
        email: "admin@taskflow.dev",
        password: "Admin@1234",
        name: "Admin User",
        role_id: ROLE_IDS.admin,
        role_label: "admin",
    },
    {
        email: "member@taskflow.dev",
        password: "Member@123",
        name: "Member User",
        role_id: ROLE_IDS.member,
        role_label: "member",
    },
];

// ─── Helpers ──────────────────────────────────────────────────

function log(msg: string) {
    console.log(`  ${msg}`);
}

function ok(msg: string) {
    console.log(`  ✅  ${msg}`);
}

function warn(msg: string) {
    console.log(`  ⚠️   ${msg}`);
}

function fail(msg: string, err?: unknown) {
    console.error(`  ❌  ${msg}`);
    if (err) console.error("     ", err);
}

// ─── Step 1: Verify roles exist ───────────────────────────────

async function verifyRoles(): Promise<boolean> {
    console.log("\n📋  Step 1 — Verifying roles table...");

    const { data, error } = await supabase
        .from("roles")
        .select("id, role_name")
        .in("id", Object.values(ROLE_IDS));

    if (error) {
        fail("Could not query roles table.", error);
        fail(
            "Make sure you have run docs.sql in the Supabase SQL Editor first."
        );
        return false;
    }

    if (!data || data.length < 3) {
        fail(
            `Expected 3 roles (superadmin, admin, member) but found ${data?.length ?? 0}.`
        );
        fail("Run docs.sql in the Supabase SQL Editor to seed the roles.");
        return false;
    }

    data.forEach((r) => ok(`Role found: ${r.role_name} (${r.id})`));
    return true;
}

// ─── Step 2: Upsert demo company ─────────────────────────────

async function upsertCompany(): Promise<boolean> {
    console.log("\n🏢  Step 2 — Upserting demo company...");

    const { error } = await supabase
        .from("companies")
        .upsert(DEMO_COMPANY, { onConflict: "id" });

    if (error) {
        // Conflict on owner_email means it already exists — that's fine
        if (error.code === "23505") {
            warn(`Company already exists (${DEMO_COMPANY.name}) — skipping.`);
            return true;
        }
        fail("Failed to upsert company.", error);
        return false;
    }

    ok(`Company ready: "${DEMO_COMPANY.name}" (${DEMO_COMPANY.id})`);
    return true;
}

// ─── Step 3: Create auth users + profiles ────────────────────

async function seedUsers(): Promise<boolean> {
    console.log("\n👤  Step 3 — Creating auth users and profiles...");

    let allOk = true;

    for (const user of SEED_USERS) {
        log(`Processing [${user.role_label}] ${user.email}...`);

        // ── 3a. Create or retrieve the auth user ──────────────────
        let userId: string;

        const { data: created, error: createErr } =
            await supabase.auth.admin.createUser({
                email: user.email,
                password: user.password,
                email_confirm: true, // skip email verification for seed users
                user_metadata: {
                    name: user.name,
                    role: user.role_label,
                },
            });

        if (createErr) {
            if (
                createErr.message?.toLowerCase().includes("already registered") ||
                createErr.message?.toLowerCase().includes("already been registered") ||
                createErr.message?.toLowerCase().includes("duplicate")
            ) {
                // User already exists — look up their ID
                warn(`Auth user already exists for ${user.email} — fetching ID...`);

                const { data: list, error: listErr } =
                    await supabase.auth.admin.listUsers();

                if (listErr || !list) {
                    fail(`Could not list users to find existing ${user.email}.`, listErr);
                    allOk = false;
                    continue;
                }

                const existing = list.users.find((u) => u.email === user.email);
                if (!existing) {
                    fail(`Could not find existing auth user for ${user.email}.`);
                    allOk = false;
                    continue;
                }

                userId = existing.id;
                ok(`Found existing auth user: ${user.email} (${userId})`);
            } else {
                fail(`Failed to create auth user for ${user.email}.`, createErr);
                allOk = false;
                continue;
            }
        } else {
            userId = created.user.id;
            ok(`Created auth user: ${user.email} (${userId})`);
        }

        // ── 3b. Upsert the profile row ────────────────────────────
        const { error: profileErr } = await supabase.from("profiles").upsert(
            {
                id: userId,
                company_id: DEMO_COMPANY.id,
                name: user.name,
                email: user.email,
                role_id: user.role_id,
                status: "active",
            },
            { onConflict: "id" }
        );

        if (profileErr) {
            fail(`Failed to upsert profile for ${user.email}.`, profileErr);
            allOk = false;
            continue;
        }

        ok(`Profile ready: ${user.name} → role: ${user.role_label}`);
    }

    return allOk;
}

// ─── Step 4: Seed a demo project ─────────────────────────────

async function seedDemoProject(): Promise<boolean> {
    console.log("\n📁  Step 4 — Seeding demo project...");

    const DEMO_PROJECT = {
        id: "b0000000-0000-4000-8000-000000000001",
        company_id: DEMO_COMPANY.id,
        name: "TaskFlow Onboarding",
        description:
            "A sample project to help your team get started with TaskFlow.",
        status: "active" as const,
        start_date: new Date().toISOString().split("T")[0],
        end_date: null,
    };

    const { error } = await supabase
        .from("projects")
        .upsert(DEMO_PROJECT, { onConflict: "id" });

    if (error) {
        fail("Failed to upsert demo project.", error);
        return false;
    }

    ok(`Demo project ready: "${DEMO_PROJECT.name}"`);
    return true;
}

// ─── Main ─────────────────────────────────────────────────────

async function main() {
    console.log("═══════════════════════════════════════════════════");
    console.log("  TaskFlow — Database Seed Script");
    console.log("═══════════════════════════════════════════════════");
    console.log(`  Supabase URL: ${SUPABASE_URL}`);

    const steps = [
        verifyRoles,
        upsertCompany,
        seedUsers,
        seedDemoProject,
    ];

    for (const step of steps) {
        const success = await step();
        if (!success) {
            console.error(
                "\n❌  Seed aborted due to errors above. Fix them and re-run.\n"
            );
            process.exit(1);
        }
    }

    console.log("\n═══════════════════════════════════════════════════");
    console.log("  ✅  Seed completed successfully!");
    console.log("═══════════════════════════════════════════════════");
    console.log("\n  Login credentials:");
    console.log("  ┌─────────────┬────────────────────────────────┬──────────────────┐");
    console.log("  │ Role        │ Email                          │ Password         │");
    console.log("  ├─────────────┼────────────────────────────────┼──────────────────┤");
    console.log("  │ superadmin  │ superadmin@taskflow.dev        │ SuperAdmin@123   │");
    console.log("  │ admin       │ admin@taskflow.dev             │ Admin@1234       │");
    console.log("  │ member      │ member@taskflow.dev            │ Member@123       │");
    console.log("  └─────────────┴────────────────────────────────┴──────────────────┘\n");
}

main().catch((err) => {
    console.error("\n❌  Unexpected error:", err);
    process.exit(1);
});
