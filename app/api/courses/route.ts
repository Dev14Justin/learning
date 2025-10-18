// app/api/courses/route.ts
import { NextResponse } from "next/server";

// données en mémoire pour la démo
const COURSES = [
  { id: 1, slug: "nextjs-debutant", title: "Next.js pour débutants", short: "Apprends Next.js étape par étape", level: "Débutant" },
  { id: 2, slug: "ia-fondamentaux", title: "IA — Fondamentaux", short: "Bases du Machine Learning", level: "Intermédiaire" },
  { id: 3, slug: "python-projets", title: "Python par projets", short: "Construis des projets utiles", level: "Débutant" },
];

export async function GET() {
  return NextResponse.json(COURSES);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newCourse = { id: Date.now(), slug: body.slug || `course-${Date.now()}`, ...body };
  COURSES.push(newCourse);
  return NextResponse.json(newCourse);
}
