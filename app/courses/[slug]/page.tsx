// app/courses/[slug]/page.tsx
import { notFound } from "next/navigation";

async function getCourse(slug: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/courses`, { cache: "no-store" });
  const courses = await res.json();
  return courses.find((c: any) => c.slug === slug);
}

export default async function CourseDetail({ params }: { params: { slug: string } }) {
  const course = await getCourse(params.slug);
  if (!course) return notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold">{course.title}</h1>
      <p className="mt-3 text-gray-700">{course.short}</p>
      <div className="mt-6 card">
        <h3 className="font-semibold">Programme</h3>
        <ul className="mt-2 list-disc list-inside text-sm text-gray-700">
          <li>Module 1 — Introduction</li>
          <li>Module 2 — Pratique</li>
          <li>Projet final</li>
        </ul>
      </div>
    </div>
  );
}
