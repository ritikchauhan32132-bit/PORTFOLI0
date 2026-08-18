import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  getCertificatesList,
  saveCertificateItem,
  deleteCertificateItem,
} from "@/lib/storage";
import { Certificate } from "@/data/portfolioData";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = await createClient();
    const certificates = await getCertificatesList(supabase);
    return NextResponse.json({ certificates });
  } catch (error) {
    console.error("[Admin API] GET certificates error:", error);
    return NextResponse.json(
      { error: "Failed to fetch certificates." },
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
    const cert = sanitizeCertificate(body);
    if (!cert.title || !cert.organization) {
      return NextResponse.json(
        { error: "Title and organization are required." },
        { status: 400 }
      );
    }
    const supabase = await createClient();
    await saveCertificateItem(cert, supabase);
    return NextResponse.json({ success: true, cert });
  } catch (error) {
    console.error("[Admin API] POST certificate error:", error);
    return NextResponse.json(
      { error: "Failed to save certificate." },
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
      return NextResponse.json(
        { error: "Missing certificate id." },
        { status: 400 }
      );
    }
    const cert = sanitizeCertificate(body);
    const supabase = await createClient();
    await saveCertificateItem(cert, supabase);
    return NextResponse.json({ success: true, cert });
  } catch (error) {
    console.error("[Admin API] PUT certificate error:", error);
    return NextResponse.json(
      { error: "Failed to update certificate." },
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
      return NextResponse.json(
        { error: "Missing certificate id." },
        { status: 400 }
      );
    }
    const supabase = await createClient();
    await deleteCertificateItem(id, supabase);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin API] DELETE certificate error:", error);
    return NextResponse.json(
      { error: "Failed to delete certificate." },
      { status: 500 }
    );
  }
}

function sanitizeCertificate(body: Record<string, unknown>): Certificate {
  const skills = Array.isArray(body.skills)
    ? (body.skills as string[]).map((s) => String(s).trim()).filter(Boolean)
    : typeof body.skills === "string"
    ? (body.skills as string).split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  return {
    id: String(body.id || `cert-${Date.now()}`),
    title: String(body.title || "").trim().substring(0, 200),
    organization: String(body.organization || "").trim().substring(0, 200),
    issueDate: String(body.issueDate || "").trim().substring(0, 50),
    credentialUrl: String(body.credentialUrl || "").trim().substring(0, 500),
    image: String(body.image || "/images/certificates/cert_python.svg"),
    skills,
  };
}
