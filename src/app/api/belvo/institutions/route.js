import { NextResponse } from "next/server";
import { belvoFetch } from "../../../../services/belvo.server";

export async function GET() {
  try {
    const r = await belvoFetch("/api/institutions/");
    return NextResponse.json(r.data, { status: r.status });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
