const BELVO_API_URL = process.env.BELVO_BASE_URL || "https://sandbox.belvo.com";

export async function belvoFetch(path) {
  const secretId = process.env.BELVO_SECRET_ID;
  const secretPassword = process.env.BELVO_SECRET_PASSWORD;

  if (!secretId || !secretPassword) {
    throw new Error("Faltan BELVO_SECRET_ID o BELVO_SECRET_PASSWORD en .env.local");
  }

  const auth = Buffer.from(`${secretId}:${secretPassword}`).toString("base64");

  const res = await fetch(`${BELVO_API_URL}${path}`, {
    method: "GET",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}
