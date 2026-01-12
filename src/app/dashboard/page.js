"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [banks, setBanks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const run = async () => {
      setErr("");
      setLoading(true);
      try {
        const r = await fetch("/api/belvo/institutions");
        const data = await r.json();
        setBanks(data?.results || []);
      } catch (e) {
        setErr("No se pudo cargar institutions");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };
  const topBanks = (banks || []).slice(0, 3);

  return (
    <main className="p-6 space-y-4">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Bancos (Belvo)</h1>

        <button
          onClick={handleLogout}
          className="
            inline-flex items-center gap-2
            rounded-lg border border-red-200
            px-3 py-1.5
            text-sm font-medium text-red-600
            hover:bg-red-50
            transition
          "
        >
          Cerrar sesión
        </button>
      </header>
      {loading && <p>Cargando…</p>}
      {err && <p className="text-red-600">{err}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topBanks.map((b) => {
          const bankSlug = b.name; // gringotts_br_retail
          const title = b.display_name || b.name; // nombre limpio 

          return (
            <div
              key={b.id}
              className="bg-black text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-white/70">Banco</p>
                  <h2 className="text-lg font-semibold truncate">{title}</h2>
                  <p className="text-xs text-white/50 mt-1 truncate">{bankSlug}</p>
                </div>

                {/* icono banco blanco */}
                <div className="shrink-0">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M3 10h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path
                      d="M5 10v9m4-9v9m6-9v9m4-9v9"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path d="M4 19h16" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path
                      d="M12 3 3 8h18L12 3Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="mt-5">
                <Link
                  href={`/dashboard/${bankSlug}`}
                  className="inline-flex items-center justify-center w-full bg-white text-black font-medium rounded-xl px-4 py-2 hover:bg-white/90 transition"
                >
                  Ver movimientos
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
