import { NextResponse } from "next/server";
import { belvoFetch } from "../../../../services/belvo.server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const link = searchParams.get("link");

    if (!link) {
      return NextResponse.json({ error: "Missing link" }, { status: 400 });
    }

    const r = await belvoFetch(`/api/accounts/?link=${encodeURIComponent(link)}`);
    return NextResponse.json(r.data, { status: r.status });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
