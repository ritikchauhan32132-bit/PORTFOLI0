import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  getProjectsList,
  saveProjectItem,
  deleteProjectItem,
} from "@/lib/storage";
import { Project } from "@/data/portfolioData";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = await createClient();
    const projects = await getProjectsList(supabase);
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("[Admin API] GET projects error:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const project = sanitizeProject(body);
    if (!project.title || !project.description) {
      return NextResponse.json(
        { error: "Title and description are required." },
        { status: 400 }
      );
    }
    const supabase = await createClient();
    await saveProjectItem(project, supabase);
    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error("[Admin API] POST project error:", error);
    return NextResponse.json(
      { error: "Failed to save project." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "Missing project id." }, { status: 400 });
    }
    const project = sanitizeProject(body);
    const supabase = await createClient();
    await saveProjectItem(project, supabase);
    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error("[Admin API] PUT project error:", error);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing project id." }, { status: 400 });
    }
    const supabase = await createClient();
    await deleteProjectItem(id, supabase);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin API] DELETE project error:", error);
    return NextResponse.json(
      { error: "Failed to delete project." },
      { status: 500 }
    );
  }
}

function sanitizeProject(body: Record<string, unknown>): Project {
  const tags = Array.isArray(body.tags)
    ? (body.tags as string[]).map((t) => String(t).trim()).filter(Boolean)
    : typeof body.tags === "string"
    ? (body.tags as string).split(",").map((t) => t.trim()).filter(Boolean)
    : [];

  const highlights = Array.isArray(body.highlights)
    ? (body.highlights as string[]).map((h) => String(h).trim()).filter(Boolean)
    : [];

  return {
    id: String(body.id || `proj-${Date.now()}`),
    title: String(body.title || "").trim().substring(0, 200),
    tagline: String(body.tagline || "").trim().substring(0, 300),
    description: String(body.description || "").trim().substring(0, 2000),
    category: (["data-science", "web-dev", "database", "ai-ml"].includes(
      body.category as string
    )
      ? body.category
      : "data-science") as Project["category"],
    tags,
    githubUrl: String(body.githubUrl || "").trim().substring(0, 500),
    liveUrl: String(body.liveUrl || "").trim().substring(0, 500),
    image: String(body.image || "/images/projects/data_analysis.svg"),
    featured: Boolean(body.featured),
    highlights,
    metrics: String(body.metrics || "").trim().substring(0, 300),
  };
}
