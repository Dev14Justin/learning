// app/api/auth/login/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password } = body;

  // Démo : authentification factice
  if (email === "test@ia.com" && password === "password") {
    const res = NextResponse.json({ ok: true, user: { email } });
    // set cookie (simple token demo)
    res.cookies.set({
      name: "auth_token",
      value: "demo-token-123",
      httpOnly: true,
      path: "/",
      // maxAge: 60 * 60 * 24
    });
    return res;
  }

  return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
}
