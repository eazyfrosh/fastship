import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getFirebaseFirestore } from "@/lib/firebase-admin";
import { rateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(2000),
});

export async function POST(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const key = `contact:${forwarded ?? "unknown"}`;
  if (!rateLimit(key, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  }

  const parsed = contactSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the form and complete all required fields." }, { status: 400 });
  }

  const firestore = getFirebaseFirestore();
  if (!firestore) {
    return NextResponse.json({ error: "The contact service is still being configured. Please use email or phone support." }, { status: 503 });
  }

  try {
    const reference = await firestore.collection("contact_requests").add({
      ...parsed.data,
      email: parsed.data.email.toLowerCase(),
      status: "new",
      source: "fastship-website",
      createdAt: FieldValue.serverTimestamp(),
    });
    return NextResponse.json({ ok: true, reference: reference.id.slice(0, 8).toUpperCase() }, { status: 201 });
  } catch (error) {
    console.error("Firebase contact submission failed", error);
    return NextResponse.json({ error: "Your request could not be sent right now. Please try again shortly." }, { status: 500 });
  }
}
