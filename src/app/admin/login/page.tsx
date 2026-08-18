"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

// ... existing icons ...
function LockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function HomeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
function ArrowRightIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
function AlertIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}
function EyeIcon({ show }: { show: boolean }) {
  return show ? (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("from") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Invalid email or password.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (authError || !data.user) {
        if (process.env.NODE_ENV !== "production") {
          console.error("[Supabase Auth Debug]", {
            message: authError?.message || "No user returned from Supabase Auth.",
            status: authError?.status,
            name: authError?.name,
          });
        }
        setError("Invalid email or password.");
        setPassword("");
        setLoading(false);
        return;
      }

      // Refresh and redirect to admin dashboard
      router.push(redirectTo);
      router.refresh();
    } catch (err: unknown) {
      if (process.env.NODE_ENV !== "production") {
        console.error(
          "[Supabase Exception Debug]",
          err instanceof Error ? err.message : "Unexpected exception during auth"
        );
      }
      setError("Invalid email or password.");
      setPassword("");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-slate-100 flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "#030712" }}
    >
      {/* Ambient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(14,165,233,0.15) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Back to portfolio link */}
      <div className="absolute top-6 left-6 z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all"
          style={{
            background: "rgba(15,23,42,0.8)",
            borderColor: "rgba(51,65,85,0.8)",
            color: "#94a3b8",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f8fafc")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <HomeIcon />
          <span>Portfolio</span>
        </Link>
      </div>

      {/* Login card */}
      <div
        className="relative w-full max-w-sm rounded-3xl p-8 space-y-7"
        style={{
          background: "rgba(15,23,42,0.85)",
          border: "1px solid rgba(51,65,85,0.6)",
          backdropFilter: "blur(24px)",
          boxShadow:
            "0 0 0 1px rgba(148,163,184,0.04), 0 32px 80px rgba(0,0,0,0.6), 0 0 80px rgba(14,165,233,0.06)",
        }}
      >
        {/* Header */}
        <div className="text-center space-y-3">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mx-auto"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              padding: "1.5px",
            }}
          >
            <div
              className="w-full h-full rounded-[14px] flex items-center justify-center"
              style={{ background: "#0f172a" }}
            >
              <span className="text-sky-400">
                <LockIcon />
              </span>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Admin Access
            </h1>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "#64748b" }}>
              Sign in with your administrator account credentials.
            </p>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div
            className="flex items-start gap-2.5 p-3 rounded-xl text-xs"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#f87171",
            }}
            role="alert"
          >
            <AlertIcon />
            <span className="leading-relaxed">{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              placeholder="admin@example.com"
              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 transition-all outline-none"
              style={{
                background: "rgba(2,6,23,0.8)",
                border: "1px solid rgba(51,65,85,0.7)",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "rgba(14,165,233,0.6)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "rgba(51,65,85,0.7)")
              }
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider"
              style={{ color: "#94a3b8" }}
            >
              Admin Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                placeholder="Enter your password"
                className="w-full px-4 py-3 pr-10 rounded-xl text-sm text-white placeholder-slate-600 transition-all outline-none"
                style={{
                  background: "rgba(2,6,23,0.8)",
                  border: "1px solid rgba(51,65,85,0.7)",
                }}
                onFocus={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(14,165,233,0.6)")
                }
                onBlur={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(51,65,85,0.7)")
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded transition-colors"
                style={{ color: "#475569" }}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <EyeIcon show={showPassword} />
              </button>
            </div>
          </div>

          <button
            id="admin-login-btn"
            type="submit"
            disabled={loading || !email.trim() || !password}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white transition-all"
            style={{
              background: loading
                ? "rgba(51,65,85,0.5)"
                : "linear-gradient(135deg, #0ea5e9, #6366f1)",
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: loading ? "none" : "0 8px 24px rgba(14,165,233,0.25)",
              opacity: !email.trim() || !password ? 0.6 : 1,
            }}
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <span>Authenticating…</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRightIcon />
              </>
            )}
          </button>
        </form>

        {/* Security note */}
        <p
          className="text-center text-[10px] leading-relaxed"
          style={{ color: "#334155" }}
        >
          🔒 Authenticated securely via Supabase Auth.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#030712] flex items-center justify-center text-slate-400 font-mono text-sm">
          Loading login portal...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}

