// app/dashboard/page.tsx
import { cookies } from "next/headers";

export default function DashboardHome() {
  const cookieStore = cookies();
  const token = cookieStore.get("auth_token")?.value;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Bienvenue sur ton Dashboard</h1>
      <p className="mt-3 text-gray-600">Accède à tes cours, ton profil et crée une nouvelle formation.</p>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="card">Mes cours inscrits</div>
        <div className="card">Progression</div>
        <div className="card">Dernières activités</div>
      </div>
    </div>
  );
}
