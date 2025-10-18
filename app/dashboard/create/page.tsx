// app/dashboard/create/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateCourse() {
  const [title, setTitle] = useState("");
  const [short, setShort] = useState("");
  const [slug, setSlug] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, short, slug }),
    });
    if (res.ok) router.push("/courses");
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Créer une formation</h2>
      <form onSubmit={submit} className="mt-4 grid gap-3 max-w-md">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Titre" className="p-2 border rounded" />
        <input value={short} onChange={(e)=>setShort(e.target.value)} placeholder="Description courte" className="p-2 border rounded" />
        <input value={slug} onChange={(e)=>setSlug(e.target.value)} placeholder="slug (ex: cours-ia)" className="p-2 border rounded" />
        <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">Créer</button>
      </form>
    </div>
  );
}
