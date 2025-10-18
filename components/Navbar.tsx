// components/Navbar.tsx
import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";

export default function Navbar() {
  const cookieStore = cookies();
  const token = cookieStore.get("auth_token")?.value ?? null;

  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
      <div className="main-container flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          <Image src="/logo.png" width={40} height={40} alt="Logo" />
          <Link href="/" className="header-brand text-lg">IA Break</Link>
          <nav className="hidden md:flex gap-4 ml-6">
            <Link href="/courses">Formations</Link>
            <Link href="/about">À propos</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {!token ? (
            <>
              <Link href="/signup" className="px-4 py-2 rounded-md border">S'inscrire</Link>
              <Link href="/login" className="px-4 py-2 rounded-md bg-blue-500 text-white">Se connecter</Link>
            </>
          ) : (
            <Link href="/dashboard" className="px-4 py-2 rounded-md bg-yellow-400">Mon dashboard</Link>
          )}
        </div>
      </div>
    </header>
  );
}
