import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json({ error: "Datos Incorrectos" }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true });

  // Cookie simple (demo)
  res.cookies.set("auth", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 6, // 6h
  });

  return res;
}
