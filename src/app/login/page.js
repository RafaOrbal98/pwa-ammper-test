"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("demo_user_email");
    const savedPass = localStorage.getItem("demo_user_password");

    if (!savedEmail || !savedPass) {
      return setMsg("Primero regístrate (no hay usuario guardado).");
    }

    if (email !== savedEmail || password !== savedPass) {
      return setMsg("Credenciales incorrectas (demo).");
    }

    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!r.ok) return setMsg("Error iniciando sesión.");

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-gray p-8 rounded-xl shadow-xl w-full max-w-md">
        <form onSubmit={onSubmit} className="w-full max-w-sm border rounded-xl p-6 space-y-4">
          <div className="flex flex-col items-center mb-6">
            <Image
              src="/icon-192.png"
              alt="Belvo PWA"
              width={72}
              height={72}
              priority
            />
            <h1 className="text-2xl font-semibold mt-4">
              Bienvenido
            </h1>
        </div>
          <h1 className="text-xl font-semibold">Login</h1>

          <input
            className="w-full border rounded-lg p-2"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full border rounded-lg p-2"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-black text-white rounded-lg p-2">
            Entrar
          </button>

          {msg && <p className="text-sm">{msg}</p>}

          <p className="text-sm">
            ¿No tienes cuenta?{" "}
            <a className="underline" href="/register">
              Crear cuenta
            </a>
          </p>
        </form>
      </div>
    </main>
  );
}
