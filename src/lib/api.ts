import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  return { session };
}
export function apiError(error: unknown, message = "Request failed") {
  console.error(error);
  return NextResponse.json({ error: message }, { status: 500 });
}
