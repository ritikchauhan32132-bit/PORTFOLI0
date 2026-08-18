/**
 * Server-side authentication and authorization utilities.
 * Uses Supabase SSR authentication — server-only.
 */

import { createClient } from "@/lib/supabase/server";
import { User } from "@supabase/supabase-js";

export const ADMIN_EMAIL = "ritikchauhan32132@gmail.com";

/**
 * Verifies if a user object is the authorized admin account.
 */
export function isAuthorizedAdmin(user: User | null): boolean {
  if (!user || !user.email) return false;
  return user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

/**
 * Server-side helper to fetch current user and verify admin authorization.
 * Returns the User object if authenticated and authorized as admin, otherwise null.
 */
export async function getAuthenticatedAdmin(): Promise<User | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    if (!isAuthorizedAdmin(user)) {
      return null;
    }

    return user;
  } catch {
    return null;
  }
}
