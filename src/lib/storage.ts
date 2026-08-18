import {
  INITIAL_PROJECTS,
  INITIAL_CERTIFICATES,
  Project,
  Certificate,
  ContactMessage,
} from "@/data/portfolioData";
import { supabase, isSupabaseConfigured } from "@/data/supabaseClient";
import { SupabaseClient } from "@supabase/supabase-js";

// In-memory fallback for server-side execution when Supabase is not configured
const memoryStore = {
  messages: [] as ContactMessage[],
  projects: [...INITIAL_PROJECTS] as Project[],
  certificates: [...INITIAL_CERTIFICATES] as Certificate[],
};

// --- Contact Messages ---

export async function saveContactMessage(
  data: { name: string; email: string; message: string },
  client?: SupabaseClient
): Promise<{ success: boolean; id?: string; error?: string }> {
  const dbClient = client || supabase;
  const newMessage: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    name: data.name.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
    createdAt: new Date().toISOString(),
    isRead: false,
  };

  if (isSupabaseConfigured && dbClient) {
    try {
      const { data: inserted, error } = await dbClient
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
        console.error("Supabase message insert error:", error.message);
        return { success: false, error: "Failed to submit message." };
      } else if (inserted) {
        return { success: true, id: inserted.id };
      }
    } catch (err) {
      console.error("Supabase message connection error:", err);
      return { success: false, error: "Failed to submit message." };
    }
  }

  // Fallback in-memory storage for unconfigured state
  memoryStore.messages.unshift(newMessage);
  return { success: true, id: newMessage.id };
}

export async function getContactMessages(client?: SupabaseClient): Promise<ContactMessage[]> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { data, error } = await dbClient
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data.map((item: { id: string; name: string; email: string; message: string; created_at: string; is_read?: boolean }) => ({
          id: item.id,
          name: item.name,
          email: item.email,
          message: item.message,
          createdAt: item.created_at,
          isRead: item.is_read || false,
        }));
      }
    } catch (err) {
      console.error("Supabase fetch messages error:", err);
    }
  }

  return memoryStore.messages;
}

export async function markMessageRead(id: string, client?: SupabaseClient): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      await dbClient
        .from("contact_messages")
        .update({ is_read: true })
        .eq("id", id);
    } catch (err) {
      console.error("Supabase mark message read error:", err);
    }
  }

  memoryStore.messages = memoryStore.messages.map((m) =>
    m.id === id ? { ...m, isRead: true } : m
  );
  return true;
}

export async function deleteContactMessage(id: string, client?: SupabaseClient): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      await dbClient.from("contact_messages").delete().eq("id", id);
    } catch (err) {
      console.error("Supabase delete message error:", err);
    }
  }

  memoryStore.messages = memoryStore.messages.filter((m) => m.id !== id);
  return true;
}

// --- Projects ---

export async function getProjectsList(client?: SupabaseClient): Promise<Project[]> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { data, error } = await dbClient
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item: { id: string; title: string; tagline?: string; description: string; category: Project["category"]; tags?: string[]; github_url?: string; live_url?: string; image?: string; featured?: boolean; highlights?: string[]; metrics?: string }) => ({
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
      console.error("Supabase fetch projects error:", err);
    }
  }

  return memoryStore.projects;
}

export async function saveProjectItem(project: Project, client?: SupabaseClient): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { error } = await dbClient.from("projects").upsert([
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
      if (error) {
        console.error("Supabase upsert project error:", error.message);
      }
    } catch (err) {
      console.error("Supabase upsert project exception:", err);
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

export async function deleteProjectItem(id: string, client?: SupabaseClient): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { error } = await dbClient.from("projects").delete().eq("id", id);
      if (error) {
        console.error("Supabase delete project error:", error.message);
      }
    } catch (err) {
      console.error("Supabase delete project exception:", err);
    }
  }

  memoryStore.projects = memoryStore.projects.filter((p) => p.id !== id);
  return true;
}

// --- Certificates ---

export async function getCertificatesList(client?: SupabaseClient): Promise<Certificate[]> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { data, error } = await dbClient
        .from("certificates")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((item: { id: string; title: string; organization: string; issue_date?: string; credential_url?: string; image?: string; skills?: string[] }) => ({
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
      console.error("Supabase fetch certs error:", err);
    }
  }

  return memoryStore.certificates;
}

export async function saveCertificateItem(
  cert: Certificate,
  client?: SupabaseClient
): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { error } = await dbClient.from("certificates").upsert([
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
      if (error) {
        console.error("Supabase upsert cert error:", error.message);
      }
    } catch (err) {
      console.error("Supabase upsert cert exception:", err);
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

export async function deleteCertificateItem(id: string, client?: SupabaseClient): Promise<boolean> {
  const dbClient = client || supabase;
  if (isSupabaseConfigured && dbClient) {
    try {
      const { error } = await dbClient.from("certificates").delete().eq("id", id);
      if (error) {
        console.error("Supabase delete cert error:", error.message);
      }
    } catch (err) {
      console.error("Supabase delete cert exception:", err);
    }
  }

  memoryStore.certificates = memoryStore.certificates.filter(
    (c) => c.id !== id
  );
  return true;
}
