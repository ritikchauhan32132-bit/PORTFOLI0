import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  getContactMessages,
  markMessageRead,
  deleteContactMessage,
} from "@/lib/storage";

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = await createClient();
    const messages = await getContactMessages(supabase);
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("[Admin API] Failed to fetch messages:", error);
    return NextResponse.json(
      { error: "Failed to retrieve messages." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, action } = body;
    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "Missing message id." }, { status: 400 });
    }
    const supabase = await createClient();
    if (action === "markRead") {
      await markMessageRead(id, supabase);
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (error) {
    console.error("[Admin API] PATCH message error:", error);
    return NextResponse.json(
      { error: "Failed to update message." },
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
      return NextResponse.json({ error: "Missing message id." }, { status: 400 });
    }
    const supabase = await createClient();
    await deleteContactMessage(id, supabase);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Admin API] DELETE message error:", error);
    return NextResponse.json(
      { error: "Failed to delete message." },
      { status: 500 }
    );
  }
}
