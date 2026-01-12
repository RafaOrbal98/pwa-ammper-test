"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

export default function BankDetailPage({ }) {
  const params = useParams();
  const bankId = params.bankId;

  const linkId = process.env.NEXT_PUBLIC_DEMO_LINK_ID;

  const dateFrom = "2018-01-01";
  const dateTo = "2026-01-12";

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState("");
  const [transactions, setTransactions] = useState([]);

 
  useEffect(() => {
    const loadAccounts = async () => {
      setLoading(true);
      setError("");

      try {
        if (!linkId) throw new Error("Falta NEXT_PUBLIC_DEMO_LINK_ID en .env.local");

        const accRes = await fetch(`/api/belvo/accounts?link=${encodeURIComponent(linkId)}`);
        const accData = await accRes.json();

        const accs = accData?.results || [];
        if (!accs.length) throw new Error("No hay cuentas para este link.");

        setAccounts(accs);
        setSelectedAccountId(accs[0].id);
      } catch (e) {
        setError(e.message || "Error cargando cuentas");
      } finally {
        setLoading(false);
      }
    };

    loadAccounts();
  }, [linkId, bankId]);

 
  useEffect(() => {
    const loadTransactions = async () => {
      if (!selectedAccountId) return;

      setLoading(true);
      setError("");

      try {
        const txRes = await fetch(
          `/api/belvo/transactions?link=${encodeURIComponent(linkId)}&account=${encodeURIComponent(
            selectedAccountId
          )}&date_from=${dateFrom}&date_to=${dateTo}`
        );

        const txData = await txRes.json();
        setTransactions(txData?.results || []);
      } catch (e) {
        setError(e.message || "Error cargando transacciones");
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [selectedAccountId, linkId]);

  
  const { ingresos, egresos, balance } = useMemo(() => {
    let ing = 0;
    let egr = 0;

    for (const t of transactions) {
      const amount = Number(t.amount ?? 0);
      const type = (t.type || "").toString().toUpperCase();

      if (type === "INFLOW") ing += amount;
      else if (type === "OUTFLOW") egr += amount;
    }

    return { ingresos: ing, egresos: egr, balance: ing - egr };
  }, [transactions]);

  return (
    <main className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Banco seleccionado: {bankId}</h1>
          <p className="text-sm text-gray-600">Link demo: {linkId || "—"}</p>
        </div>
        <a className="underline" href="/dashboard">← Volver</a>
      </div>

      {error ? (
        <div className="border rounded-xl p-4">
          <p className="text-red-600 font-medium">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      ) : (
        <>
          {/* Selector de cuenta */}
          <section className="border rounded-xl p-4 space-y-2">
            <h2 className="text-lg font-semibold">Cuenta</h2>
            <select
              className="border rounded-lg p-2 w-full"
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
            >
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.category} — {a.currency}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500">
              Cambia la cuenta para ver sus transacciones y el KPI.
            </p>
          </section>

          {/* KPI */}
          <section className="border rounded-xl p-4">
            <h2 className="text-lg font-semibold mb-3">KPI</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="border rounded-lg p-3 bg-green-50">
                <p className="text-sm text-green-700">Ingresos</p>
                <p className="text-xl font-semibold text-green-800">{ingresos.toFixed(2)}</p>
              </div>
              <div className="border rounded-lg p-3 bg-red-50">
                <p className="text-sm text-red-700">Egresos</p>
                <p className="text-xl font-semibold text-red-800">{egresos.toFixed(2)}</p>
              </div>
              <div className="border rounded-lg p-3 bg-blue-50">
                <p className="text-sm text-blue-700">Balance (In − Out)</p>
                <p className="text-xl font-semibold text-blue-800">{balance.toFixed(2)}</p>
              </div>
            </div>
          </section>

          {/* Movimientos */}
          <section className="border rounded-xl p-4">
            <h2 className="text-lg font-semibold mb-3">Movimientos</h2>
            <p className="text-sm text-gray-600 mb-3">
              {transactions.length} transacciones ({dateFrom} → {dateTo})
            </p>

            <div className="space-y-2">
              {transactions.slice(0, 50).map((t) => (
                <div key={t.id} className="border rounded-lg p-3 flex justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {t.description || t.merchant?.name || "Movimiento"}
                    </p>
                    <p className="text-xs text-gray-600">
                      {t.type} • {t.value_date || t.accounting_date || ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{Number(t.amount ?? 0).toFixed(2)}</p>
                    <p className="text-xs text-gray-600">{t.currency || ""}</p>
                  </div>
                </div>
              ))}
            </div>

            {transactions.length > 50 && (
              <p className="text-sm text-gray-600 mt-3">Mostrando primeras 50 por performance.</p>
            )}
          </section>
        </>
      )}

      {loading && <p className="text-sm text-gray-600">Cargando…</p>}
    </main>
  );
}
