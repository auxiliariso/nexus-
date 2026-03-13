import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

const areaLabels: Record<string, string> = {
  ADMIN: "Administración",
  ISO: "Área ISO",
  DESIGN: "Área Diseño",
  MARKETING: "Área Marketing",
  SALES_FORVAC: "Ventas Forvac",
  SALES_HYDROMAGIC: "Ventas Hydromagic",
  BILLING: "Facturación",
  RRHH: "Recursos Humanos",
  PRODUCTION: "Producción",
  QUALITY: "Calidad",
};

const areaColors: Record<string, string> = {
  ADMIN: "#0D7C7C",
  ISO: "#6c63ff",
  DESIGN: "#D4A017",
  MARKETING: "#00d4aa",
  SALES_FORVAC: "#0D7C7C",
  SALES_HYDROMAGIC: "#12A8A8",
  BILLING: "#22C55E",
  RRHH: "#6c63ff",
  PRODUCTION: "#8b5cf6",
  QUALITY: "#ff6b6b",
};

const roleLabels: Record<string, string> = {
  SUPER_ADMIN: "Super Administrador",
  AREA_ADMIN: "Administrador de Área",
  EDITOR: "Editor",
  VIEWER: "Visualizador",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/login");

  const color = areaColors[session.user.area] ?? "#6c63ff";
  const initial = session.user.name?.charAt(0).toUpperCase() ?? "U";

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "#0a0a0f" }}
    >
      <div className="w-full max-w-lg space-y-4">
        <div
          className="rounded-2xl p-8"
          style={{
            background: "#12121a",
            border: `1px solid ${color}`,
            boxShadow: `0 0 40px ${color}18`,
          }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
              style={{
                background: `linear-gradient(135deg, ${color}, ${color}99)`,
              }}
            >
              {initial}
            </div>
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">
                Sesión activa en NEXUS
              </p>
              <h1 className="text-white text-xl font-bold">
                {session.user.name}
              </h1>
            </div>
          </div>

          <div
            className="rounded-xl p-4 space-y-3 mb-5"
            style={{ background: "#1a1a26", border: "1px solid #2a2a3d" }}
          >
            <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold">
              Información de sesión
            </p>
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Email</span>
              <span className="text-white text-sm font-medium">
                {session.user.email}
              </span>
            </div>
            <div style={{ height: 1, background: "#2a2a3d" }} />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Rol</span>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background: `${color}18`,
                  color: color,
                  border: `1px solid ${color}35`,
                }}
              >
                {roleLabels[session.user.role] ?? session.user.role}
              </span>
            </div>
            <div style={{ height: 1, background: "#2a2a3d" }} />
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Área</span>
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "#D4A01718",
                  color: "#D4A017",
                  border: "1px solid #D4A01735",
                }}
              >
                {areaLabels[session.user.area] ?? session.user.area}
              </span>
            </div>
          </div>

          <div
            className="rounded-xl p-3 flex items-center gap-3"
            style={{
              background: "rgba(0,212,170,0.07)",
              border: "1px solid rgba(0,212,170,0.2)",
            }}
          >
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: "#00d4aa" }}
            />
            <p className="text-sm font-medium" style={{ color: "#00d4aa" }}>
              ✅ Login · Base de datos · JWT — Todo funcionando
            </p>
          </div>
        </div>

        <div
          className="rounded-xl p-4 text-center"
          style={{ background: "#12121a", border: "1px solid #2a2a3d" }}
        >
          <p className="text-gray-600 text-xs">
            🚀 Siguiente: sidebar de NEXUS + Lista Maestra ISO
          </p>
        </div>
      </div>
    </div>
  );
}