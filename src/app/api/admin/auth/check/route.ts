import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";

/**
 * GET /api/admin/auth/check
 * Verifies if a valid admin session exists via Supabase SSR.
 * Returns 200 if authenticated and authorized as admin, 401 if not.
 */
export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }
  return NextResponse.json({ authenticated: true, email: admin.email });
}
