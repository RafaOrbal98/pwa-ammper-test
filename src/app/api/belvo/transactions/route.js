import { NextResponse } from "next/server";
import { belvoFetch } from "../../../../services/belvo.server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const account = searchParams.get("account");
    const link = searchParams.get("link");
    const date_from = searchParams.get("date_from");
    const date_to = searchParams.get("date_to");

    if (!account) return NextResponse.json({ error: "Missing account" }, { status: 400 });
    if (!link) return NextResponse.json({ error: "Missing link" }, { status: 400 });

    const qs = new URLSearchParams();
    qs.set("account", account);
    qs.set("link", link);
    if (date_from) qs.set("date_from", date_from);
    if (date_to) qs.set("date_to", date_to);

    const r = await belvoFetch(`/api/transactions/?${qs.toString()}`);
    return NextResponse.json(r.data, { status: r.status });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
