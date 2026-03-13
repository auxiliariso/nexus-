"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div
      style={{ background: "#0a0a0f" }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, #0D7C7C, #12A8A8)" }}
          >
            <span className="text-white font-bold text-3xl">N</span>
          </div>
          <h1 className="text-white text-3xl font-bold tracking-widest">
            NEXUS
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Sistema Operativo Empresarial
          </p>
          <p className="text-gray-600 text-xs mt-1">Forvac & Hydromagic</p>
        </div>

        <div
          className="rounded-2xl p-8"
          style={{ background: "#12121a", border: "1px solid #2a2a3d" }}
        >
          <h2 className="text-white text-xl font-semibold mb-6">
            Iniciar Sesión
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@forvac.com"
                required
                className="w-full rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none transition-all"
                style={{ background: "#1a1a26", border: "1px solid #2a2a3d" }}
                onFocus={(e) => (e.target.style.border = "1px solid #0D7C7C")}
                onBlur={(e) => (e.target.style.border = "1px solid #2a2a3d")}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none transition-all"
                style={{ background: "#1a1a26", border: "1px solid #2a2a3d" }}
                onFocus={(e) => (e.target.style.border = "1px solid #0D7C7C")}
                onBlur={(e) => (e.target.style.border = "1px solid #2a2a3d")}
              />
            </div>

            {error && (
              <div
                className="rounded-lg px-4 py-3"
                style={{
                  background: "rgba(255,107,107,0.1)",
                  border: "1px solid rgba(255,107,107,0.3)",
                }}
              >
                <p className="text-red-400 text-sm">⚠️ {error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full text-white font-semibold py-3 rounded-lg transition-all text-sm tracking-wide"
              style={{
                background: loading ? "#0a5f5f" : "#0D7C7C",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "⏳ Verificando..." : "Entrar a NEXUS →"}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-700 text-xs mt-6">
          NEXUS v1.0 · Acceso restringido al personal autorizado
        </p>
      </div>
    </div>
  );
}