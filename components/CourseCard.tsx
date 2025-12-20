// components/CourseCard.tsx
"use client";
import Link from "next/link";


export default function CourseCard({ course }: { course: any }) {
  return (
    <article className="card">
      <h3 className="text-xl font-semibold">{course.title}</h3>
      <p className="text-sm text-gray-600 mt-2">{course.short}</p>
      <div className="mt-4 flex justify-between items-center">
        <div className="text-sm text-gray-700">{course.level}</div>
        <Link href={`/courses/${course.slug}`} className="text-blue-600">Voir</Link>
      </div>
    </article>
  );
}
