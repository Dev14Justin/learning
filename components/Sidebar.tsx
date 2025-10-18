// components/Sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  return (
    <nav className="card flex flex-col gap-3 p-6">
      <div className="font-semibold">Dashboard</div>
      <Link href="/dashboard" className={path === "/dashboard" ? "font-bold" : ""}>Accueil</Link>
      <Link href="/dashboard/profile" className={path?.startsWith("/dashboard/profile") ? "font-bold" : ""}>Mon profil</Link>
      <Link href="/dashboard/create" className={path?.startsWith("/dashboard/create") ? "font-bold" : ""}>Créer une formation</Link>
      <form action={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        // redirect côté client possible via JS (on est dans un client component)
        window.location.href = "/";
      }}>
        <button type="submit" className="mt-4 px-3 py-2 rounded bg-red-100">Se déconnecter</button>
      </form>
    </nav>
  );
}
