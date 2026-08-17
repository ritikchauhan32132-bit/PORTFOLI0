import {
  INITIAL_PROJECTS,
  INITIAL_CERTIFICATES,
  Project,
  Certificate,
  ContactMessage,
} from "@/data/portfolioData";
import { supabase, isSupabaseConfigured } from "@/data/supabaseClient";

const MESSAGES_KEY = "ritik_portfolio_messages";
const PROJECTS_KEY = "ritik_portfolio_projects";
const CERTS_KEY = "ritik_portfolio_certificates";

// In-memory fallback for server-side execution
const memoryStore = {
  messages: [] as ContactMessage[],
  projects: [...INITIAL_PROJECTS] as Project[],
  certificates: [...INITIAL_CERTIFICATES] as Certificate[],
};

// --- Contact Messages ---

export async function saveContactMessage(data: {
  name: string;
  email: string;
  message: string;
}): Promise<{ success: boolean; id?: string; error?: string }> {
  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: data.name.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
    createdAt: new Date().toISOString(),
    isRead: false,
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: inserted, error } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: newMessage.name,
            email: newMessage.email,
            message: newMessage.message,
            is_read: false,
          },
        ])
        .select()
        .single();

      if (error) {
        console.warn("Supabase insert error, saving to local fallback:", error);
      } else if (inserted) {
        return { success: true, id: inserted.id };
      }
    } catch (err) {
      console.warn("Supabase connection exception:", err);
    }
  }

  // Fallback storage
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      const list: ContactMessage[] = raw ? JSON.parse(raw) : [];
      list.unshift(newMessage);
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Local storage error:", e);
    }
  } else {
    memoryStore.messages.unshift(newMessage);
  }

  return { success: true, id: newMessage.id };
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data.map((item: any) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          message: item.message,
          createdAt: item.created_at,
          isRead: item.is_read || false,
        }));
      }
    } catch (err) {
      console.warn("Supabase fetch error, using local fallback:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.error("Error reading messages from localStorage:", e);
    }
  }

  return memoryStore.messages;
}

export async function markMessageRead(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from("contact_messages")
        .update({ is_read: true })
        .eq("id", id);
    } catch (err) {
      console.warn("Supabase update error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      if (raw) {
        const list: ContactMessage[] = JSON.parse(raw);
        const updated = list.map((m) =>
          m.id === id ? { ...m, isRead: true } : m
        );
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(updated));
      }
    } catch (e) {
      console.error("Error updating message in localStorage:", e);
    }
  }

  memoryStore.messages = memoryStore.messages.map((m) =>
    m.id === id ? { ...m, isRead: true } : m
  );
  return true;
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("contact_messages").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase delete error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      if (raw) {
        const list: ContactMessage[] = JSON.parse(raw);
        const filtered = list.filter((m) => m.id !== id);
        localStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered));
      }
    } catch (e) {
      console.error("Error deleting message from localStorage:", e);
    }
  }

  memoryStore.messages = memoryStore.messages.filter((m) => m.id !== id);
  return true;
}

// --- Projects ---

export async function getProjectsList(): Promise<Project[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id,
          title: item.title,
          tagline: item.tagline || "",
          description: item.description,
          category: item.category,
          tags: item.tags || [],
          githubUrl: item.github_url || "",
          liveUrl: item.live_url || "",
          image: item.image || "/images/projects/data_analysis.svg",
          featured: item.featured || false,
          highlights: item.highlights || [],
          metrics: item.metrics || "",
        }));
      }
    } catch (err) {
      console.warn("Supabase fetch projects error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
    } catch (e) {
      console.error("Error accessing localStorage for projects:", e);
    }
  }

  return memoryStore.projects;
}

export async function saveProjectItem(project: Project): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("projects").upsert([
        {
          id: project.id,
          title: project.title,
          tagline: project.tagline,
          description: project.description,
          category: project.category,
          tags: project.tags,
          github_url: project.githubUrl,
          live_url: project.liveUrl,
          image: project.image,
          featured: project.featured,
          highlights: project.highlights,
          metrics: project.metrics,
        },
      ]);
    } catch (err) {
      console.warn("Supabase upsert project error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      const list: Project[] = raw ? JSON.parse(raw) : [...INITIAL_PROJECTS];
      const index = list.findIndex((p) => p.id === project.id);
      if (index >= 0) {
        list[index] = project;
      } else {
        list.unshift(project);
      }
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Error saving project to localStorage:", e);
    }
  }

  const idx = memoryStore.projects.findIndex((p) => p.id === project.id);
  if (idx >= 0) {
    memoryStore.projects[idx] = project;
  } else {
    memoryStore.projects.unshift(project);
  }
  return true;
}

export async function deleteProjectItem(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("projects").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase delete project error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(PROJECTS_KEY);
      if (raw) {
        const list: Project[] = JSON.parse(raw);
        const filtered = list.filter((p) => p.id !== id);
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(filtered));
      }
    } catch (e) {
      console.error("Error deleting project from localStorage:", e);
    }
  }

  memoryStore.projects = memoryStore.projects.filter((p) => p.id !== id);
  return true;
}

// --- Certificates ---

export async function getCertificatesList(): Promise<Certificate[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("certificates")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item: any) => ({
          id: item.id,
          title: item.title,
          organization: item.organization,
          issueDate: item.issue_date || "",
          credentialUrl: item.credential_url || "",
          image: item.image || "/images/certificates/cert_python.svg",
          skills: item.skills || [],
        }));
      }
    } catch (err) {
      console.warn("Supabase fetch certs error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(CERTS_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
      localStorage.setItem(CERTS_KEY, JSON.stringify(INITIAL_CERTIFICATES));
    } catch (e) {
      console.error("Error reading certificates from localStorage:", e);
    }
  }

  return memoryStore.certificates;
}

export async function saveCertificateItem(
  cert: Certificate
): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("certificates").upsert([
        {
          id: cert.id,
          title: cert.title,
          organization: cert.organization,
          issue_date: cert.issueDate,
          credential_url: cert.credentialUrl,
          image: cert.image,
          skills: cert.skills,
        },
      ]);
    } catch (err) {
      console.warn("Supabase upsert cert error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(CERTS_KEY);
      const list: Certificate[] = raw
        ? JSON.parse(raw)
        : [...INITIAL_CERTIFICATES];
      const index = list.findIndex((c) => c.id === cert.id);
      if (index >= 0) {
        list[index] = cert;
      } else {
        list.unshift(cert);
      }
      localStorage.setItem(CERTS_KEY, JSON.stringify(list));
    } catch (e) {
      console.error("Error saving certificate to localStorage:", e);
    }
  }

  const idx = memoryStore.certificates.findIndex((c) => c.id === cert.id);
  if (idx >= 0) {
    memoryStore.certificates[idx] = cert;
  } else {
    memoryStore.certificates.unshift(cert);
  }
  return true;
}

export async function deleteCertificateItem(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("certificates").delete().eq("id", id);
    } catch (err) {
      console.warn("Supabase delete cert error:", err);
    }
  }

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(CERTS_KEY);
      if (raw) {
        const list: Certificate[] = JSON.parse(raw);
        const filtered = list.filter((c) => c.id !== id);
        localStorage.setItem(CERTS_KEY, JSON.stringify(filtered));
      }
    } catch (e) {
      console.error("Error deleting certificate from localStorage:", e);
    }
  }

  memoryStore.certificates = memoryStore.certificates.filter(
    (c) => c.id !== id
  );
  return true;
}
