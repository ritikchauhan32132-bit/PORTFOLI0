"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  ShieldCheck,
  Mail,
  FolderGit2,
  Award,
  Trash2,
  CheckCircle,
  Plus,
  Edit2,
  LogOut,
  Home,
  Database,
  X,
} from "lucide-react";
import {
  Project,
  Certificate,
  ContactMessage,
} from "@/data/portfolioData";
import { isSupabaseConfigured } from "@/data/supabaseClient";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "messages" | "projects" | "certificates">("overview");

  // Data states
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states for adding/editing project
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    title: "",
    tagline: "",
    description: "",
    category: "data-science",
    tags: ["Python", "Data Science"],
    githubUrl: "https://github.com/ritikchauhan32132-bit",
    image: "/images/projects/data_analysis.svg",
    highlights: [],
  });

  // Form state for adding certificate
  const [isAddingCert, setIsAddingCert] = useState(false);
  const [certForm, setCertForm] = useState<Partial<Certificate>>({
    title: "",
    organization: "",
    issueDate: "2024",
    skills: ["Python", "Data Science"],
    image: "/images/certificates/cert_python.svg",
  });

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [msgsRes, projsRes, certsRes] = await Promise.all([
        fetch("/api/admin/messages"),
        fetch("/api/admin/projects"),
        fetch("/api/admin/certificates"),
      ]);

      if (msgsRes.ok) {
        const data = await msgsRes.json();
        setMessages(data.messages || []);
      }
      if (projsRes.ok) {
        const data = await projsRes.json();
        setProjects(data.projects || []);
      }
      if (certsRes.ok) {
        const data = await certsRes.json();
        setCertificates(data.certificates || []);
      }
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Auth verification on mount
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth/check");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            loadAllData();
            return;
          }
        }
      } catch {
        // Auth check failed
      }
      setIsAuthenticated(false);
      router.push("/admin/login");
    }

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Ignore logout fetch error
    }
    router.push("/admin/login");
    router.refresh();
  };

  // Message handlers
  const handleMarkRead = async (id: string) => {
    try {
      const res = await fetch("/api/admin/messages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "markRead" }),
      });
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
        );
      }
    } catch (err) {
      console.error("Error marking message read:", err);
    }
  };

  const handleDeleteMsg = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return;
    try {
      const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
      }
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  };

  // Project handlers
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) {
      alert("Please provide at least a project title and description.");
      return;
    }

    const projToSave: Project = {
      id: editingProject ? editingProject.id : `proj-${Date.now()}`,
      title: projectForm.title || "",
      tagline: projectForm.tagline || "",
      description: projectForm.description || "",
      category: (projectForm.category as Project["category"]) || "data-science",
      tags: Array.isArray(projectForm.tags)
        ? projectForm.tags
        : String(projectForm.tags).split(",").map((s) => s.trim()),
      githubUrl: projectForm.githubUrl || "https://github.com/ritikchauhan32132-bit",
      liveUrl: projectForm.liveUrl || "",
      image: projectForm.image || "/images/projects/data_analysis.svg",
      featured: projectForm.featured || false,
      highlights: projectForm.highlights || [
        "Implemented clean data structures and algorithmic efficiency",
        "Built responsive UI with interactive visualization",
      ],
      metrics: projectForm.metrics || "",
    };

    try {
      const res = await fetch("/api/admin/projects", {
        method: editingProject ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projToSave),
      });

      if (res.ok) {
        setIsAddingProject(false);
        setEditingProject(null);
        loadAllData();
      } else {
        alert("Failed to save project.");
      }
    } catch (err) {
      console.error("Error saving project:", err);
    }
  };

  const handleDeleteProj = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  // Certificate handlers
  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certForm.title || !certForm.organization) {
      alert("Please provide at least a certificate title and organization.");
      return;
    }

    const certToSave: Certificate = {
      id: `cert-${Date.now()}`,
      title: certForm.title || "",
      organization: certForm.organization || "",
      issueDate: certForm.issueDate || "2024",
      credentialUrl: certForm.credentialUrl || "",
      image: certForm.image || "/images/certificates/cert_python.svg",
      skills: Array.isArray(certForm.skills)
        ? certForm.skills
        : String(certForm.skills).split(",").map((s) => s.trim()),
    };

    try {
      const res = await fetch("/api/admin/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certToSave),
      });

      if (res.ok) {
        setIsAddingCert(false);
        loadAllData();
      } else {
        alert("Failed to save certificate.");
      }
    } catch (err) {
      console.error("Error saving certificate:", err);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    try {
      const res = await fetch(`/api/admin/certificates?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setCertificates((prev) => prev.filter((c) => c.id !== id));
      }
    } catch (err) {
      console.error("Error deleting certificate:", err);
    }
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center text-slate-400 font-mono text-sm">
        Authenticating session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const unreadMessagesCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800 px-4 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">
              Ritik Kumar Portfolio Admin
            </h1>
            <p className="text-[11px] font-mono text-slate-400">
              System Management Portal
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-medium transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeTab === "overview"
                ? "bg-sky-500 text-white font-semibold shadow-lg shadow-sky-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Overview &amp; Stats
          </button>

          <button
            onClick={() => setActiveTab("messages")}
            className={`relative px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeTab === "messages"
                ? "bg-sky-500 text-white font-semibold shadow-lg shadow-sky-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            <span>Messages Inbox</span>
            {unreadMessagesCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                {unreadMessagesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeTab === "projects"
                ? "bg-sky-500 text-white font-semibold shadow-lg shadow-sky-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Projects ({projects.length})
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeTab === "certificates"
                ? "bg-sky-500 text-white font-semibold shadow-lg shadow-sky-500/20"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Certificates ({certificates.length})
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Total Messages</span>
                  <Mail className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-3xl font-bold text-white">{messages.length}</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {unreadMessagesCount} unread
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Showcased Projects</span>
                  <FolderGit2 className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-3xl font-bold text-white">{projects.length}</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Active in portfolio
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Certificates</span>
                  <Award className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-3xl font-bold text-white">{certificates.length}</div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Verified credentials
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Database Layer</span>
                  <Database className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-base font-bold text-white flex items-center gap-1.5 mt-1">
                  <span className={`w-2.5 h-2.5 rounded-full ${isSupabaseConfigured ? "bg-emerald-400 animate-ping" : "bg-amber-400"}`} />
                  <span>{isSupabaseConfigured ? "Supabase Cloud" : "Local Storage DB"}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {isSupabaseConfigured ? "Connected & Synchronized" : "Instant standalone mode"}
                </div>
              </div>
            </div>

            {/* Recent Messages Quick View */}
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Recent Inquiries</h3>
                <button
                  onClick={() => setActiveTab("messages")}
                  className="text-xs font-semibold text-sky-400 hover:underline"
                >
                  View All ({messages.length}) →
                </button>
              </div>

              {messages.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  No contact messages received yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-800">
                  {messages.slice(0, 3).map((msg) => (
                    <div key={msg.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">{msg.name}</span>
                          <span className="text-xs font-mono text-slate-400">({msg.email})</span>
                          {!msg.isRead && (
                            <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold">
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 truncate max-w-lg mt-0.5">
                          {msg.message}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500 flex-shrink-0">
                        {new Date(msg.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MESSAGES */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Contact Messages</h2>
              <span className="text-xs font-mono text-slate-400">
                Total: {messages.length} | Unread: {unreadMessagesCount}
              </span>
            </div>

            {messages.length === 0 ? (
              <div className="text-center py-16 rounded-3xl bg-slate-900/40 border border-slate-800">
                <Mail className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <p className="text-slate-400 text-sm">No messages in inbox.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      msg.isRead
                        ? "bg-slate-900/50 border-slate-800"
                        : "bg-slate-900/90 border-sky-500/40 shadow-lg shadow-sky-500/5"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-white text-base">{msg.name}</h4>
                          {!msg.isRead && (
                            <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold">
                              UNREAD
                            </span>
                          )}
                        </div>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs font-mono text-sky-400 hover:underline"
                        >
                          {msg.email}
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-500">
                          {new Date(msg.createdAt).toLocaleString()}
                        </span>
                        {!msg.isRead && (
                          <button
                            onClick={() => handleMarkRead(msg.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs flex items-center gap-1"
                            title="Mark as Read"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-[11px] hidden sm:inline">Mark Read</span>
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMsg(msg.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 leading-relaxed whitespace-pre-wrap">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Project Showcase</h2>
              <button
                onClick={() => {
                  setEditingProject(null);
                  setProjectForm({
                    title: "",
                    tagline: "",
                    description: "",
                    category: "data-science",
                    tags: ["Python", "Data Science"],
                    githubUrl: "https://github.com/ritikchauhan32132-bit",
                    image: "/images/projects/data_analysis.svg",
                    highlights: [],
                  });
                  setIsAddingProject(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold shadow-md shadow-sky-500/20 transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            </div>

            {/* Project List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-sky-400">
                          {proj.category}
                        </span>
                        <h4 className="font-bold text-white text-base">{proj.title}</h4>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setEditingProject(proj);
                            setProjectForm(proj);
                            setIsAddingProject(true);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                          title="Edit Project"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProj(proj.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {proj.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-800">
                    {proj.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Add / Edit Project Modal Form */}
            {isAddingProject && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
                <div className="w-full max-w-xl p-6 rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <h3 className="text-base font-bold text-white">
                      {editingProject ? "Edit Project" : "Add New Project"}
                    </h3>
                    <button
                      onClick={() => setIsAddingProject(false)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={projectForm.title}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Tagline / Summary
                      </label>
                      <input
                        type="text"
                        value={projectForm.tagline}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, tagline: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Category
                      </label>
                      <select
                        value={projectForm.category}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, category: e.target.value as Project["category"] })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      >
                        <option value="data-science">Data Science &amp; ML</option>
                        <option value="web-dev">Web Development</option>
                        <option value="database">Database / SQL</option>
                        <option value="ai-ml">AI &amp; Algorithms</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={projectForm.description}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, description: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Technologies (Comma separated)
                      </label>
                      <input
                        type="text"
                        value={
                          Array.isArray(projectForm.tags)
                            ? projectForm.tags.join(", ")
                            : projectForm.tags
                        }
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            tags: e.target.value.split(",").map((s) => s.trim()),
                          })
                        }
                        placeholder="Python, Pandas, Scikit-Learn"
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        GitHub URL
                      </label>
                      <input
                        type="url"
                        value={projectForm.githubUrl}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, githubUrl: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setIsAddingProject(false)}
                        className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold cursor-pointer"
                      >
                        Save Project
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CERTIFICATES */}
        {activeTab === "certificates" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Certificates</h2>
              <button
                onClick={() => {
                  setCertForm({
                    title: "",
                    organization: "",
                    issueDate: "2024",
                    skills: ["Python", "Data Science"],
                    image: "/images/certificates/cert_python.svg",
                  });
                  setIsAddingCert(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold shadow-md shadow-sky-500/20 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certificate</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certificates.map((c) => (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-white text-sm">{c.title}</h4>
                      <button
                        onClick={() => handleDeleteCert(c.id)}
                        className="p-1 text-slate-400 hover:text-red-400"
                        title="Delete Certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-sky-400">{c.organization}</p>
                    <p className="text-[11px] font-mono text-slate-500">{c.issueDate}</p>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-800">
                    {c.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Add Certificate Modal */}
            {isAddingCert && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
                <div className="w-full max-w-md p-6 rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <h3 className="text-base font-bold text-white">Add Certificate</h3>
                    <button
                      onClick={() => setIsAddingCert(false)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveCert} className="space-y-3 text-xs">
                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Certificate Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={certForm.title}
                        onChange={(e) =>
                          setCertForm({ ...certForm, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Issuing Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={certForm.organization}
                        onChange={(e) =>
                          setCertForm({ ...certForm, organization: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Issue Date / Year
                      </label>
                      <input
                        type="text"
                        value={certForm.issueDate}
                        onChange={(e) =>
                          setCertForm({ ...certForm, issueDate: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-mono mb-1">
                        Skills Covered (Comma separated)
                      </label>
                      <input
                        type="text"
                        value={
                          Array.isArray(certForm.skills)
                            ? certForm.skills.join(", ")
                            : certForm.skills
                        }
                        onChange={(e) =>
                          setCertForm({
                            ...certForm,
                            skills: e.target.value.split(",").map((s) => s.trim()),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => setIsAddingCert(false)}
                        className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold cursor-pointer"
                      >
                        Save Certificate
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
