// app/login/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      // redirige vers dashboard
      router.push("/dashboard");
    } else {
      setErr(data.error || "Erreur");
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold">Connexion</h1>
      <form onSubmit={submit} className="mt-4 grid gap-3">
        <input value={email} onChange={(e) => setEmail(e.target.value)} name="email" placeholder="Email" className="p-2 border rounded" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" name="password" placeholder="Mot de passe" className="p-2 border rounded" />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Se connecter</button>
        {err && <div className="text-red-600">{err}</div>}
      </form>
    </div>
  );
}
