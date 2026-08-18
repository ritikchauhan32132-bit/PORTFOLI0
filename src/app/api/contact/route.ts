import { NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/storage";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, message)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address format." },
        { status: 400 }
      );
    }

    const result = await saveContactMessage({ name, email, message });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to save message." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message received successfully.",
      id: result.id,
    });
  } catch (error: unknown) {
    console.error("API contact error:", error);
    return NextResponse.json(
      { error: "Internal server error processing contact submission." },
      { status: 500 }
    );
  }
}
