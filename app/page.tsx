// app/page.tsx
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

export default function Home() {
  return (
    <div className="grid gap-8 ">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl font-bold">Apprends l'IA et le Web, étape par étape</h1>
          <p className="mt-4 text-gray-700">Cours pratiques, projets réels, et accompagnement. Conçu pour débutants.</p>
          <div className="mt-6 flex gap-4">
            <Link href="/courses" className="px-5 py-3 rounded-md bg-blue-500 text-white">Découvrir les formations</Link>
            <Link href="/signup" className="px-5 py-3 rounded-md border">Commencer</Link>
          </div>
        </div>
        <div className="flex justify-center">
          <Image src="/logo.png" width={320} height={320} alt="IA Break" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Formations populaires</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {/* On va fetcher depuis /api/courses côté serveur */}
          {/* Pour simplicité on montrera 3 cartes statiques ici */}
          <div className="card">Intro à Next.js — Débutant</div>
          <div className="card">IA pour débutants — Projet</div>
          <div className="card">Python & ML — Projet guidé</div>
        </div>
      </section>
    </div>
  );
}
