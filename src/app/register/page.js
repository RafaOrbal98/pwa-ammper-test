"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return setMsg("Completa email y password");

    // demo storage
    localStorage.setItem("demo_user_email", email);
    localStorage.setItem("demo_user_password", password);

    setMsg("Registro listo. Ahora inicia sesión.");
    setTimeout(() => router.push("/login"), 700);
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
                      Crear Cuenta
                    </h1>
                </div>
          <h1 className="text-xl font-semibold">Sign Up</h1>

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
            Crear cuenta
          </button>

          {msg && <p className="text-sm">{msg}</p>}

          <p className="text-sm">
            ¿Ya tienes cuenta?{" "}
            <a className="underline" href="/login">
              Iniciar sesión
            </a>
          </p>
        </form>
      </div>
    </main>
  );
}
